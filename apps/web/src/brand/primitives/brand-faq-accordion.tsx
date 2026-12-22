"use client";

import { useEffect, useId, useLayoutEffect, useReducer, useState } from "react";
import { flushSync } from "react-dom";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { analytics } from "@/lib/analytics";
import type { GlitzFaq } from "@/brand/data/faq";

type BrandFaqAccordionProps = {
  items: GlitzFaq[];
  /** Analytics location slug, e.g. "home_faq" */
  location?: string;
  className?: string;
};

/** Longer than the 0.2s `accordion-up` keyframe — only used if animationend never fires. */
const CLOSE_FALLBACK_MS = 400;

/**
 * FAQ accordion.
 *
 * Every answer is rendered on the server (Radix `forceMount`) so the text is
 * part of the HTML; closed panels carry the `hidden` attribute exactly like
 * Radix's own unmounted state, and a closing panel stays visible until its
 * `accordion-up` animation ends — so it looks and behaves as before.
 * Trigger / panel ids are namespaced with `useId`, so several accordions on
 * one page (one per FAQ category) never repeat an id.
 */
export function BrandFaqAccordion({ items, location, className }: BrandFaqAccordionProps) {
  const baseId = useId();
  const [value, setValue] = useState("");
  const [closing, setClosing] = useState<string | null>(null);
  // Radix measures the panel height in a layout effect after the state change,
  // but (with forceMount) nothing re-renders afterwards to publish it as
  // --radix-accordion-content-height. Child layout effects run before this
  // parent one, so a synchronous re-render here applies the fresh measurement
  // before the first frame of the open/close animation is painted.
  const [, refreshHeights] = useReducer((n: number) => n + 1, 0);

  useLayoutEffect(() => {
    refreshHeights();
  }, [value]);

  useEffect(() => {
    if (!closing) return;
    const timer = window.setTimeout(() => setClosing(null), CLOSE_FALLBACK_MS);
    return () => window.clearTimeout(timer);
  }, [closing]);

  const handleValueChange = (next: string) => {
    setClosing(value && value !== next ? value : null);
    setValue(next);
    if (!next || !location) return;
    const index = Number(next.replace("item-", ""));
    const item = items[index];
    if (item) {
      analytics.featureClick(`faq_${item.question.slice(0, 40)}`, location);
    }
  };

  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      value={value}
      className={cn("w-full space-y-3", className)}
      onValueChange={handleValueChange}
    >
      {items.map((faq, i) => {
        const itemValue = `item-${i}`;
        const panelId = `${baseId}-faq-panel-${i}`;
        const triggerId = `${baseId}-faq-trigger-${i}`;
        const isOpen = value === itemValue;
        const isClosing = closing === itemValue;
        return (
        <AccordionPrimitive.Item
          key={faq.question}
          value={itemValue}
          className="group overflow-hidden rounded-xl border border-[var(--glitz-border)] bg-[var(--glitz-card)] transition-all duration-300 data-[state=open]:border-[var(--glitz-gold)]/50 data-[state=open]:shadow-[var(--shadow-glow-gold-sm)]"
        >
          <AccordionPrimitive.Header className="flex">
            <AccordionPrimitive.Trigger
              id={triggerId}
              aria-controls={panelId}
              className={cn(
                "flex flex-1 items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-primary transition-colors sm:px-6 sm:py-5 sm:text-base",
                "hover:text-[var(--glitz-gold)]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--glitz-gold)]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--glitz-bg)]",
                "data-[state=open]:text-[var(--glitz-gold)]",
                "[&[data-state=open]>svg]:rotate-180 [&[data-state=open]>svg]:text-[var(--glitz-gold)]"
              )}
            >
              {faq.question}
              <ChevronDown
                className="h-4 w-4 shrink-0 text-muted transition-transform duration-300"
                aria-hidden="true"
              />
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content
            forceMount
            hidden={!isOpen && !isClosing}
            id={panelId}
            role="region"
            aria-labelledby={triggerId}
            onAnimationEnd={(event) => {
              if (event.target !== event.currentTarget) return;
              if (closing === itemValue && value !== itemValue) {
                // Same as Radix Presence: hide in the same frame the exit animation ends.
                flushSync(() => setClosing(null));
              }
            }}
            className="overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
          >
            <div className="border-t border-[var(--glitz-gold)]/15 px-5 pb-5 pt-4 leading-relaxed text-muted sm:px-6 sm:pb-6">
              {faq.answer}
            </div>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      );
      })}
    </AccordionPrimitive.Root>
  );
}
