"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FormInput } from "@/components/ui/form-input";
import { safeNextPath } from "@/lib/safe-next";
import { toast } from "sonner";

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  // Same-origin paths only — a raw `next` value would be an open redirect.
  const next = useMemo(() => safeNextPath(params.get("next")), [params]);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || "We couldn't sign you in. Please try again.");
      toast.success("You're signed in.");
      router.replace(next);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "We couldn't sign you in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="glass-card mx-auto w-full max-w-md p-6 sm:p-8" aria-label="Sign-in form">
      <h1 className="font-display text-2xl font-bold">Sign in</h1>
      <p className="mt-1 text-sm text-muted">Pick up where you left off — every booking and payment in one place.</p>

      <div className="mt-6 space-y-4">
        <FormInput
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
        />
        <FormInput
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button type="submit" className="w-full btn-premium-hover" disabled={loading}>
          {loading ? "Signing you in…" : "Sign in"}
        </Button>
      </div>

      <p className="mt-6 text-sm text-muted">
        First time here?{" "}
        <Link href={`/register?next=${encodeURIComponent(next)}`} className="font-semibold text-primary">
          Create your account
        </Link>
      </p>
    </form>
  );
}
