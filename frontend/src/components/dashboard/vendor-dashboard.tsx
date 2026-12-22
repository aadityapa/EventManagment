"use client";

import { Calendar, Clock, IndianRupee, User, Wallet } from "lucide-react";
import { GlassPanel } from "@/brand/primitives/glass-panel";
import { BrandButton } from "@/brand/primitives/brand-button";

/**
 * The vendor workspace starts empty: no sample bookings, earnings, ratings or
 * reviews. Real figures appear only once assignments exist on the account.
 */
export function VendorDashboard() {
  return (
    <div className="dashboard-shell v5-grain min-h-[100dvh] px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="v5-kicker mb-2">Vendor Area</p>
            <h1 className="v5-title font-[family-name:var(--font-playfair)]">Vendor Workspace</h1>
            <p className="v5-body mt-1 text-[var(--text-muted)]">Your assignments, payouts and profile.</p>
          </div>
          <BrandButton href="/dashboard/vendor?tab=profile" variant="outline" className="gap-2">
            <User className="h-4 w-4" />
            Update Profile
          </BrandButton>
        </header>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Assigned bookings", value: "—", icon: Calendar },
            { label: "Events ahead", value: "—", icon: Clock },
            { label: "Payouts settled", value: "—", icon: Wallet },
            { label: "Payout value", value: "—", icon: IndianRupee },
          ].map((stat) => (
            <GlassPanel key={stat.label} glow className="p-5">
              <stat.icon className="h-5 w-5 text-[var(--v5-gold-metallic)]" />
              <p className="mt-2 text-sm text-[var(--text-muted)]">{stat.label}</p>
              <p className="font-[family-name:var(--font-playfair)] text-2xl font-semibold text-[var(--text-primary)]">
                {stat.value}
              </p>
            </GlassPanel>
          ))}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <section>
            <h2 className="v5-title mb-4 text-xl font-[family-name:var(--font-cormorant)]">Assigned Bookings</h2>
            <div className="space-y-3">
              <GlassPanel variant="liquid" className="p-4">
                <p className="text-sm text-[var(--text-muted)]">
                  Nothing assigned yet. Bookings appear here once an event director confirms you for
                  an event.
                </p>
              </GlassPanel>
            </div>
          </section>

          <section>
            <h2 className="v5-title mb-4 text-xl font-[family-name:var(--font-cormorant)]">Payout History</h2>
            <div className="space-y-3">
              <GlassPanel variant="commission" className="p-4">
                <p className="text-sm text-[var(--text-muted)]">
                  No payouts recorded so far. Each settlement will be listed here with its date and
                  amount.
                </p>
              </GlassPanel>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
