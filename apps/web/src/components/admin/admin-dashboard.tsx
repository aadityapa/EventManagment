"use client";

import { Users, Calendar, TrendingUp, IndianRupee, Inbox } from "lucide-react";

/**
 * Admin overview. The site has no bookings database wired to this page yet,
 * so every figure shows an honest empty state instead of sample numbers.
 * Leads arrive through /api/inquiry (webhook / email inbox), not here.
 */
const STATS = [
  { label: "Revenue this year", icon: IndianRupee },
  { label: "Confirmed events", icon: Calendar },
  { label: "Leads this month", icon: Users },
  { label: "Enquiry to booking", icon: TrendingUp },
] as const;

function EmptyRow({ colSpan, text }: { colSpan: number; text: string }) {
  return (
    <tr>
      <td colSpan={colSpan} className="p-8 text-center text-muted">
        <Inbox className="mx-auto mb-2 h-6 w-6 text-primary/60" aria-hidden="true" />
        {text}
      </td>
    </tr>
  );
}

export function AdminDashboard() {
  return (
    <div className="container mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="font-display text-2xl font-bold md:text-3xl">Admin overview</h1>
      <p className="text-muted">Bookings, leads and revenue at a glance</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.label} className="glass-card p-5">
            <div className="flex items-center justify-between">
              <stat.icon className="h-5 w-5 text-primary" aria-hidden="true" />
              <span className="text-xs font-medium text-muted">No data</span>
            </div>
            <p className="mt-2 text-sm text-muted">{stat.label}</p>
            <p className="font-display text-2xl font-bold">—</p>
          </div>
        ))}
      </div>

      <div className="mt-8 glass-card p-6">
        <h2 className="mb-4 font-display text-xl font-semibold">Revenue by month</h2>
        <div className="flex h-64 min-h-[256px] w-full flex-col items-center justify-center rounded-xl border border-dashed border-border text-center text-sm text-muted">
          <Inbox className="mb-2 h-6 w-6 text-primary/60" aria-hidden="true" />
          Revenue appears here once bookings are recorded.
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="glass-card overflow-hidden">
          <h2 className="border-b border-border p-4 font-display text-lg font-semibold">
            Latest bookings
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-muted">
                  <th className="p-4 font-medium">Ref.</th>
                  <th className="p-4 font-medium">Client</th>
                  <th className="p-4 font-medium">Value</th>
                  <th className="p-4 font-medium">Stage</th>
                </tr>
              </thead>
              <tbody>
                <EmptyRow colSpan={4} text="No bookings recorded yet." />
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass-card overflow-hidden">
          <h2 className="border-b border-border p-4 font-display text-lg font-semibold">
            Latest leads
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-muted">
                  <th className="p-4 font-medium">Ref.</th>
                  <th className="p-4 font-medium">Name</th>
                  <th className="p-4 font-medium">Event</th>
                  <th className="p-4 font-medium">Received</th>
                </tr>
              </thead>
              <tbody>
                <EmptyRow colSpan={4} text="Website leads go to the lead inbox, not this table." />
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
