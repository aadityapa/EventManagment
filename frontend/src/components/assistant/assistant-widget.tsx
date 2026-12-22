"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, Send, Sparkles, X } from "lucide-react";
import { BRAND_REPLY_HOURS_SHORT } from "@/brand/data/reply-hours";
import { cn, getWhatsAppUrl } from "@/lib/utils";

/**
 * The site chat — a floating assistant on every public page (bottom-left;
 * the Call/WhatsApp buttons keep bottom-right). It talks to /api/assistant,
 * where the OpenAI key lives; nothing secret ships to the browser.
 *
 * Honesty rules carried into the UI: the header and greeting say "AI
 * assistant" (it never passes as a person), and every failure hands the
 * visitor to WhatsApp with their question carried over — no dead ends.
 */

type ChatMessage = { role: "user" | "assistant"; content: string };

const GREETING =
  "Namaste! I'm Nexyyra's AI assistant. Ask me about services, prices or how we plan your event — and I'll hand you to a human planner whenever you like.";

const SUGGESTIONS = [
  "What do your collections cost?",
  "How does the planning process work?",
  "Do you plan destination weddings?",
  "Which cities do you cover?",
];

const MAX_INPUT_CHARS = 600;
/** Only the recent turns go to the server; it trims further on its side. */
const HISTORY_SENT = 12;

function whatsappHandoffUrl(question: string) {
  const text = question.trim()
    ? `Hello Nexyyra Events, I was asking your website assistant: "${question.trim()}"`
    : "Hello Nexyyra Events, I have a question about planning an event.";
  return getWhatsAppUrl(text);
}

function TypingDots() {
  return (
    <span className="inline-flex items-center gap-1" aria-label="The assistant is typing">
      {[0, 150, 300].map((delay) => (
        <span
          key={delay}
          className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--glitz-gold)]"
          style={{ animationDelay: `${delay}ms` }}
        />
      ))}
    </span>
  );
}

export function AssistantWidget() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastQuestion, setLastQuestion] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, sending, error]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (pathname.startsWith("/dashboard") || pathname.startsWith("/admin")) return null;

  const send = async (text: string) => {
    const question = text.trim();
    if (!question || sending) return;
    const history = [...messages, { role: "user" as const, content: question }];
    setMessages(history);
    setInput("");
    setError(null);
    setLastQuestion(question);
    setSending(true);
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-HISTORY_SENT), page: pathname }),
      });
      const data: unknown = await res.json().catch(() => null);
      const reply = (data as { ok?: boolean; reply?: string; error?: string }) ?? {};
      if (res.ok && reply.ok && typeof reply.reply === "string") {
        setMessages([...history, { role: "assistant", content: reply.reply }]);
      } else {
        setError(
          typeof reply.error === "string" && reply.error
            ? reply.error
            : "The assistant couldn't answer just now. Ask us on WhatsApp instead."
        );
      }
    } catch {
      setError("You seem to be offline. Ask us on WhatsApp instead — a planner replies the same day.");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Chat with Nexyyra's AI assistant"
          className="fixed bottom-4 left-4 z-[9990] flex h-12 w-12 items-center justify-center rounded-full bg-[var(--glitz-gold)] text-[#0A0A0A] shadow-lg transition-transform hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--glitz-gold)] md:bottom-6 md:left-6 md:h-14 md:w-14"
        >
          <Sparkles className="h-5 w-5 md:h-6 md:w-6" aria-hidden="true" />
        </button>
      )}

      {open && (
        <section
          role="dialog"
          aria-label="Nexyyra AI assistant chat"
          className="fixed bottom-4 left-4 right-4 z-[9991] flex max-h-[75vh] flex-col overflow-hidden rounded-2xl border border-[var(--glitz-border)] bg-[var(--glitz-surface)] shadow-2xl backdrop-blur-xl md:bottom-6 md:left-6 md:right-auto md:h-[560px] md:w-[380px]"
        >
          <header className="flex items-center gap-3 border-b border-[var(--glitz-border)] px-4 py-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--glitz-gold)]/15 text-[var(--glitz-gold)]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-primary">Nexyyra Assistant</p>
              <p className="truncate text-xs text-muted">AI assistant · {BRAND_REPLY_HOURS_SHORT}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="flex h-8 w-8 items-center justify-center rounded-full text-muted transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--glitz-gold)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
            <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-[var(--glitz-border)] bg-[var(--glitz-glass)] px-3.5 py-2.5 text-sm text-primary">
              {GREETING}
            </div>

            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => void send(s)}
                    className="rounded-full border border-[var(--glitz-border)] px-3 py-1.5 text-xs text-muted transition-colors hover:border-[var(--glitz-gold)] hover:text-[var(--glitz-gold)]"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {messages.map((m, i) => (
              <div
                key={`${i}-${m.role}`}
                className={cn(
                  "max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2.5 text-sm",
                  m.role === "user"
                    ? "ml-auto rounded-tr-sm border border-[var(--glitz-gold)]/30 bg-[var(--glitz-gold)]/10 text-primary"
                    : "rounded-tl-sm border border-[var(--glitz-border)] bg-[var(--glitz-glass)] text-primary"
                )}
              >
                {m.content}
              </div>
            ))}

            {sending && (
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-[var(--glitz-border)] bg-[var(--glitz-glass)] px-3.5 py-3">
                <TypingDots />
              </div>
            )}

            {error && (
              <div className="max-w-[85%] space-y-2 rounded-2xl rounded-tl-sm border border-[var(--glitz-border)] bg-[var(--glitz-glass)] px-3.5 py-2.5 text-sm text-primary">
                <p>{error}</p>
                <a
                  href={whatsappHandoffUrl(lastQuestion)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--glitz-gold)] hover:underline"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" /> Continue on WhatsApp
                </a>
              </div>
            )}

            <div ref={endRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void send(input);
            }}
            className="border-t border-[var(--glitz-border)] px-3 py-3"
          >
            <div className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={MAX_INPUT_CHARS}
                placeholder="Ask about your event…"
                aria-label="Your message"
                className="h-11 min-w-0 flex-1 rounded-full border border-[var(--glitz-border)] bg-transparent px-4 text-sm text-primary placeholder:text-muted focus:border-[var(--glitz-gold)] focus:outline-none"
              />
              <button
                type="submit"
                disabled={sending || !input.trim()}
                aria-label="Send message"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--glitz-gold)] text-[#0A0A0A] transition-transform hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-2 text-center text-[11px] text-muted">
              AI answers can be imperfect — a planner confirms every detail.
            </p>
          </form>
        </section>
      )}
    </>
  );
}
