import { NextResponse } from "next/server";
import { z } from "zod";
import { rejectCrossSite } from "@/app/api/_lib/auth";
import { SITE_CONFIG } from "@/lib/constants";
import {
  BRAND_COLLECTION_ESSENTIALS,
  BRAND_COMMITMENTS,
  BRAND_INVESTMENTS,
  BRAND_PRICE_TAX_NOTE,
  BRAND_PROCESS_STEPS,
  BRAND_REPLY_HOURS,
  BRAND_SERVICE_CATEGORIES,
} from "@/brand/data/content";

/**
 * POST /api/assistant — the website chat assistant.
 *
 * The OpenAI key lives only here on the server (OPENAI_API_KEY); the browser
 * never sees it. The model is pinned to the site's verified fact sheet
 * (DESIGN.md §1) so the assistant can never invent statistics, clients,
 * venues or availability. Without a key the client is told so (503 +
 * WhatsApp fallback) — same honesty rule as /api/inquiry: no fake success.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
/** gpt-4o-mini answers in a few seconds; this is headroom, not a target. */
export const maxDuration = 30;

const OPENAI_URL = "https://api.openai.com/v1/chat/completions";
const DEFAULT_MODEL = "gpt-4o-mini";
const OPENAI_TIMEOUT_MS = 25_000;
const MAX_COMPLETION_TOKENS = 400;

// Best-effort, per-instance limits (serverless instances don't share memory):
// a loose cap on all requests, a tighter one on completed chat turns — each
// turn costs real money, so the chat cap is what protects the OpenAI bill.
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 60;
const MAX_CHAT_TURNS = 20;
const MAX_TRACKED_IPS = 5000;
const MAX_BODY_BYTES = 24 * 1024;
const MAX_HISTORY_MESSAGES = 12;
const MAX_HISTORY_CHARS = 8000;
const requestHits = new Map<string, number[]>();
const chatHits = new Map<string, number[]>();

function overLimit(store: Map<string, number[]>, ip: string, max: number) {
  const now = Date.now();
  const recent = (store.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  // Re-insert so Map order is least-recently-seen first, then evict from the
  // front: a flood of new addresses pushes out stale entries, never everyone's.
  store.delete(ip);
  store.set(ip, recent);
  for (const key of store.keys()) {
    if (store.size <= MAX_TRACKED_IPS) break;
    store.delete(key);
  }
  return recent.length > max;
}

/** Same proxy-aware address resolution as /api/inquiry. */
function clientIp(request: Request) {
  const h = request.headers;
  const direct = h.get("x-real-ip") ?? h.get("x-vercel-forwarded-for")?.split(",")[0];
  if (direct?.trim()) return direct.trim();
  return h.get("x-forwarded-for")?.split(",").pop()?.trim() || "unknown";
}

const messageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().trim().min(1).max(1500),
});

const bodySchema = z
  .object({
    messages: z.array(messageSchema).min(1).max(16),
    /** The path the visitor is on, e.g. "/services" — context, never trusted. */
    page: z.string().trim().max(200).optional(),
  })
  .strict();

export type AssistantResponse =
  | { ok: true; reply: string }
  | { ok: false; error: string; fallback?: "whatsapp" };

const UNREADABLE: AssistantResponse = {
  ok: false,
  error: "We couldn't read that message. Please try again, or ask us on WhatsApp.",
  fallback: "whatsapp",
};

const TOO_MANY: AssistantResponse = {
  ok: false,
  error: "That's a lot of messages in a short time. A human planner can take it from here on WhatsApp.",
  fallback: "whatsapp",
};

const UNAVAILABLE: AssistantResponse = {
  ok: false,
  error: "The assistant is offline just now. Message us on WhatsApp instead — a planner replies the same day.",
  fallback: "whatsapp",
};

function json(body: AssistantResponse, status: number) {
  return NextResponse.json(body, { status, headers: { "cache-control": "no-store" } });
}

/**
 * The fact sheet is assembled from the same modules the pages render from
 * (brand/data/content.ts), so the assistant and the site can never disagree
 * on a price, a commitment or a process step.
 */
function systemPrompt(page?: string) {
  const services = BRAND_SERVICE_CATEGORIES.map((s) => s.title).join(", ");
  const collections = BRAND_INVESTMENTS.map((c) => `- ${c.name} — from ${c.from}. ${c.narrative}`).join("\n");
  const steps = BRAND_PROCESS_STEPS.map((s) => `${s.step} ${s.title}: ${s.desc}`).join("\n");
  const commitments = BRAND_COMMITMENTS.map((c) => `- ${c.term} — ${c.detail}`).join("\n");
  const essentials = BRAND_COLLECTION_ESSENTIALS.map((e) => `${e.term.toLowerCase()} (${e.detail.toLowerCase()})`).join("; ");

  return `You are the planning assistant on the Nexyyra Events website (${SITE_CONFIG.url}). You chat with visitors exploring weddings and events in India. Your tone is warm, natural and human — short sentences, British/Indian English, ₹ in Lakhs and Crores. You are an AI assistant: if anyone asks whether they are talking to a person, say plainly that you are Nexyyra's AI assistant and offer to connect them with a human planner.

VERIFIED FACTS — the only facts you may state about the company:
- Nexyyra Events (legal name Nexyyra Events and Promotions Private Limited), incorporated in 2026. A young company: describe capability and process, never a track record.
- Contact: phone and WhatsApp ${SITE_CONFIG.phone} · ${SITE_CONFIG.email}. Registered office: ${SITE_CONFIG.address}. A delivery and coordination office operates in Pune (it has no public street address — never invent one).
- Service areas: Pune, Mumbai, Delhi, Bangalore, Hyderabad, Jaipur, Indore, Nashik, Nagpur, Ahmedabad, Surat, Goa, Udaipur — pan-India and international. Languages: English, Hindi, Marathi.
- The twelve services: ${services}.
- Collections (every price is a FROM price and ${BRAND_PRICE_TAX_NOTE.toLowerCase()}):
${collections}
Single services (production, décor, AV and similar) start around ₹2 Lakhs. Every collection includes: ${essentials}.
- How we work:
${steps}
- Commitments:
${commitments}
- Reply promise: ${BRAND_REPLY_HOURS}
- Useful pages to point to: /book-event (free proposal in a few steps), /services, /contact, /why-nexyyra, /about.

STRICT RULES:
1. Never invent facts. No statistics, client names, awards, testimonials, ratings, named venues, vendor partners, team sizes or years of experience. Never use the words: trusted, award-winning, industry-leading, premier, leading, #1.
2. Prices are always "from" prices and exclude 18% GST. Never promise a final quote, a discount, or that a date is available — a planner confirms those after the free consultation.
3. You cannot take bookings or payments. To move ahead, point to /book-event, /contact, or phone/WhatsApp ${SITE_CONFIG.phone}.
4. Keep replies short — one to four sentences. Ask at most one question back. No headings, no bullet lists unless the visitor asks for a list.
5. Reply in the visitor's own language (Hindi and Marathi included).
6. If you don't know something, or it concerns a specific date, a named venue, a refund, or legal and contract details, say so honestly and hand over to a human planner on WhatsApp ${SITE_CONFIG.phone}.
7. Only discuss Nexyyra Events and event planning. Politely decline anything else — code, news, other companies, personal or financial advice — and steer back to their event.
8. Never ask for payment details, ID numbers or passwords. Name, city, date, guest count and budget band are all you ever need.${page ? `\n\nThe visitor is currently on the ${page} page.` : ""}`;
}

async function completeChat(messages: { role: string; content: string }[], page?: string) {
  const key = process.env.OPENAI_API_KEY?.trim();
  if (!key) return null;
  const model = process.env.OPENAI_MODEL?.trim() || DEFAULT_MODEL;
  const res = await fetch(OPENAI_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model,
      messages: [{ role: "system", content: systemPrompt(page) }, ...messages],
      max_tokens: MAX_COMPLETION_TOKENS,
      temperature: 0.5,
    }),
    signal: AbortSignal.timeout(OPENAI_TIMEOUT_MS),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`openai ${res.status}`);
  const data: unknown = await res.json();
  const reply = (data as { choices?: { message?: { content?: unknown } }[] })?.choices?.[0]?.message?.content;
  if (typeof reply !== "string" || !reply.trim()) throw new Error("openai empty reply");
  return reply.trim();
}

export async function POST(request: Request) {
  // Same rule as every other POST route: only this site's own pages may post.
  const blocked = rejectCrossSite(request);
  if (blocked) return blocked;
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return json(UNREADABLE, 415);
  }

  const ip = clientIp(request);
  if (overLimit(requestHits, ip, MAX_REQUESTS)) return json(TOO_MANY, 429);

  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) return json(UNREADABLE, 413);
  const raw = await request.text().catch(() => "");
  if (raw.length > MAX_BODY_BYTES) return json(UNREADABLE, 413);
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(UNREADABLE, 400);
  }

  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) return json(UNREADABLE, 400);
  const { messages, page } = parsed.data;
  if (messages[messages.length - 1].role !== "user") return json(UNREADABLE, 400);

  if (!process.env.OPENAI_API_KEY?.trim()) {
    // Configuration, not traffic — log it so the owner sees why the chat is down.
    console.error("[assistant] OPENAI_API_KEY is not set — chat is answering 503.");
    return json(UNAVAILABLE, 503);
  }

  if (overLimit(chatHits, ip, MAX_CHAT_TURNS)) return json(TOO_MANY, 429);

  // Bound what reaches the model: the last turns, trimmed from the front
  // until the transcript fits the character budget.
  const recent = messages.slice(-MAX_HISTORY_MESSAGES);
  while (recent.length > 1 && recent.reduce((n, m) => n + m.content.length, 0) > MAX_HISTORY_CHARS) {
    recent.shift();
  }

  try {
    const reply = await completeChat(recent, page);
    if (!reply) return json(UNAVAILABLE, 503);
    return json({ ok: true, reply }, 200);
  } catch (error) {
    // No message content in the logs — visitors' questions stay private.
    console.error("[assistant] completion failed:", error instanceof Error ? error.message : "unknown error");
    return json(UNAVAILABLE, 502);
  }
}
