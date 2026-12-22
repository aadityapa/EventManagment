import { cookies } from "next/headers";
import { NextResponse } from "next/server";

/**
 * Session helpers shared by the route handlers and `src/proxy.ts`.
 *
 * The session is the Express API's JWT (HS256, signed with NEXTAUTH_SECRET by
 * server/src/middleware/auth.ts) stored in an httpOnly cookie. It is verified
 * here with Web Crypto (no extra dependency), so the proxy and the admin
 * routes can check identity, expiry and role without a network hop.
 */

export const AUTH_COOKIE = "glitz_token";

export type SessionRole = "CLIENT" | "VENDOR" | "ADMIN" | "STAFF";
export type Session = { id: string; email: string; role: SessionRole };

const ROLES: ReadonlySet<string> = new Set(["CLIENT", "VENDOR", "ADMIN", "STAFF"]);

export function isProduction(): boolean {
  return process.env.NODE_ENV === "production";
}

/** The HS256 key, or null when NEXTAUTH_SECRET is unset or too short to be safe. */
export function getSessionSecret(): Uint8Array<ArrayBuffer> | null {
  const secret = process.env.NEXTAUTH_SECRET?.trim();
  if (!secret || secret.length < 32) return null;
  return new TextEncoder().encode(secret);
}

/* ---- HS256 JWT verification (RFC 7515 / 7519) -------------------------- */

function base64UrlToBytes(input: string): Uint8Array<ArrayBuffer> | null {
  if (!/^[A-Za-z0-9_-]*$/.test(input)) return null;
  // Restore padding: length % 4 of 2 → "==", 3 → "=", 1 is never valid base64.
  const padded = input.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((input.length + 3) % 4);
  try {
    const binary = atob(padded);
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) out[i] = binary.charCodeAt(i);
    return out;
  } catch {
    return null;
  }
}

function decodeJsonSegment(segment: string): Record<string, unknown> | null {
  const bytes = base64UrlToBytes(segment);
  if (!bytes) return null;
  try {
    const value: unknown = JSON.parse(new TextDecoder().decode(bytes));
    return typeof value === "object" && value !== null && !Array.isArray(value)
      ? (value as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

/** Small allowance for clock drift between the API host and this one. */
const CLOCK_TOLERANCE_S = 30;

/** Verify signature + expiry and return the claims we rely on, or null. */
export async function verifySessionToken(token: string | undefined | null): Promise<Session | null> {
  if (!token) return null;
  const key = getSessionSecret();
  if (!key) return null;

  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [headerPart, payloadPart, signaturePart] = parts;

  const header = decodeJsonSegment(headerPart);
  // Only HS256 is accepted ("none" and asymmetric algorithms are refused), and
  // a token that demands extensions we do not implement is refused too.
  if (!header || header.alg !== "HS256" || header.crit !== undefined) return null;

  const signature = base64UrlToBytes(signaturePart);
  if (!signature) return null;

  try {
    const cryptoKey = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);
    // subtle.verify compares in constant time.
    const valid = await crypto.subtle.verify(
      "HMAC",
      cryptoKey,
      signature,
      new TextEncoder().encode(`${headerPart}.${payloadPart}`),
    );
    if (!valid) return null;
  } catch {
    return null;
  }

  const payload = decodeJsonSegment(payloadPart);
  if (!payload) return null;

  const now = Math.floor(Date.now() / 1000);
  // The API always sets exp (7 days); a token without one is not a session we issued.
  if (typeof payload.exp !== "number" || payload.exp + CLOCK_TOLERANCE_S <= now) return null;
  if (payload.nbf !== undefined && (typeof payload.nbf !== "number" || payload.nbf - CLOCK_TOLERANCE_S > now)) {
    return null;
  }

  const { id, email, role } = payload;
  if (typeof id !== "string" || typeof email !== "string" || typeof role !== "string" || !ROLES.has(role)) {
    return null;
  }
  return { id, email, role: role as SessionRole };
}

export async function getAuthToken(): Promise<string | null> {
  const jar = await cookies();
  const token = jar.get(AUTH_COOKIE)?.value;
  return token && token.trim() ? token.trim() : null;
}

/** The verified session for the current request, or null. */
export async function getSession(): Promise<Session | null> {
  return verifySessionToken(await getAuthToken());
}

export function authCookieOptions() {
  return {
    httpOnly: true,
    secure: isProduction(),
    sameSite: "lax" as const,
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  };
}

/** Same attributes as the set call, otherwise some browsers keep the old cookie. */
export function clearAuthCookieOptions() {
  return { ...authCookieOptions(), maxAge: 0 };
}

/* ---- CSRF: same-origin check for POSTs ---------------------------------- */

function allowedHosts(request: Request): Set<string> {
  const hosts = new Set<string>();
  const forwarded = request.headers.get("x-forwarded-host");
  const host = request.headers.get("host");
  if (forwarded) hosts.add(forwarded.split(",")[0].trim().toLowerCase());
  if (host) hosts.add(host.toLowerCase());
  try {
    hosts.add(new URL(request.url).host.toLowerCase());
  } catch {
    /* request.url is always absolute in route handlers */
  }
  const appUrl = process.env.NEXT_PUBLIC_APP_URL;
  if (appUrl) {
    try {
      hosts.add(new URL(appUrl).host.toLowerCase());
    } catch {
      /* ignore a malformed env value */
    }
  }
  return hosts;
}

/**
 * Reject a request whose Origin (or, failing that, Referer) is not this site.
 * `SameSite=Lax` already blocks cross-site cookie sends for most POSTs; this is
 * the belt to that brace, and it also stops cross-site JSON posts that carry no
 * cookie from reaching the upstream API or the lead inbox through our routes.
 *
 * Returns a 403 response to send, or null when the request may proceed.
 */
export function rejectCrossSite(request: Request): NextResponse | null {
  const forbidden = () => NextResponse.json({ error: "Cross-site request rejected" }, { status: 403 });

  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite === "cross-site") return forbidden();

  const source = request.headers.get("origin") ?? request.headers.get("referer");
  // Browsers always send Origin on fetch/XHR POSTs; a missing header means a
  // non-browser client, which must talk to the API directly instead.
  if (!source || source === "null") return forbidden();

  let sourceHost: string;
  try {
    sourceHost = new URL(source).host.toLowerCase();
  } catch {
    return forbidden();
  }
  return allowedHosts(request).has(sourceHost) ? null : forbidden();
}
