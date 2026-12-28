"use client";

import { useMemo, useState } from "react";

import {
  formatDollars,
  INVOICE_RECOVERY_SHARE,
  parseDollars,
  QUOTE_CLOSE_SHARE,
  sampleRecovery,
  summarizeRecovery,
} from "@/lib/recovery";

export function RecoveryCalculator({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [unpaid, setUnpaid] = useState("");
  const [quotes, setQuotes] = useState("");

  const summary = useMemo(
    () => summarizeRecovery(parseDollars(unpaid), parseDollars(quotes)),
    [unpaid, quotes],
  );

  const hasNumbers = summary.unpaidInvoices > 0 || summary.openQuotes > 0;
  const intake = new URLSearchParams();
  intake.set("source", "recovery");
  intake.set("plan", "starter");
  const tasks = [
    summary.unpaidInvoices > 0
      ? `Chase ${formatDollars(summary.unpaidInvoices)} in unpaid invoices`
      : "Chase unpaid invoices every 7 days",
    summary.openQuotes > 0
      ? `Follow up on ${formatDollars(summary.openQuotes)} in open quotes`
      : "Follow up on open quotes after 2 days",
    "Send a 7 AM owner brief",
  ];
  tasks.forEach((task, index) => {
    intake.set(`task${index + 1}`, task);
  });

  return (
    <div
      className={
        compact
          ? "grid items-start gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.9fr)]"
          : "grid items-start gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)]"
      }
    >
      <div className="rounded-3xl border border-line bg-card p-5 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-serif text-2xl">Your numbers</h2>
          <button
            type="button"
            className="text-sm font-semibold text-forest underline decoration-forest/30 underline-offset-4"
            onClick={() => {
              setUnpaid(sampleRecovery.unpaidInvoices);
              setQuotes(sampleRecovery.openQuotes);
            }}
          >
            Use sample numbers
          </button>
        </div>
        <p className="mt-2 text-sm leading-6 text-muted">
          Enter what is sitting unpaid and what is still out as a quote. The
          estimate uses {Math.round(INVOICE_RECOVERY_SHARE * 100)}% of unpaid
          invoices and {Math.round(QUOTE_CLOSE_SHARE * 100)}% of open quotes as
          cash that might come in this month if follow-up actually happens.
        </p>

        <label className="mt-6 block text-sm font-medium">
          Unpaid invoices
          <span className="mt-3 flex items-center gap-2">
            <span className="text-muted">$</span>
            <input
              inputMode="decimal"
              value={unpaid}
              onChange={(event) => setUnpaid(event.target.value)}
              placeholder="12000"
              className="w-full rounded-xl border border-line bg-paper px-3 py-2 text-base"
              aria-label="Unpaid invoices in dollars"
            />
          </span>
        </label>

        <label className="mt-5 block text-sm font-medium">
          Open quotes
          <span className="mt-3 flex items-center gap-2">
            <span className="text-muted">$</span>
            <input
              inputMode="decimal"
              value={quotes}
              onChange={(event) => setQuotes(event.target.value)}
              placeholder="18000"
              className="w-full rounded-xl border border-line bg-paper px-3 py-2 text-base"
              aria-label="Open quotes in dollars"
            />
          </span>
        </label>
      </div>

      <aside className="rounded-3xl bg-canopy p-6 text-paper lg:sticky lg:top-24">
        <p className="text-xs font-semibold tracking-[0.16em] text-brass-soft uppercase">
          Planning estimate
        </p>
        <p className="mt-4 font-serif text-5xl tracking-tight">
          {formatDollars(summary.monthlyCash)}
        </p>
        <p className="mt-2 text-sm text-paper/75">
          estimated monthly cash collected, if the assumption holds
        </p>

        <dl className="mt-6 space-y-3 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-paper/75">From unpaid invoices</dt>
            <dd>{formatDollars(summary.invoiceRecovery)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-paper/75">From open quotes</dt>
            <dd>{formatDollars(summary.quoteRecovery)}</dd>
          </div>
        </dl>

        <p className="mt-6 text-sm leading-6 text-paper/80">
          This is an estimate, not a promise. It assumes weekly invoice
          reminders and a 2-day quote follow-up, with a person still approving
          anything that sends. Your books will tell the real number.
        </p>

        <a
          href={hasNumbers ? `/intake?${intake.toString()}` : "/intake?plan=starter"}
          className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-brass-soft px-5 text-sm font-semibold text-ink"
        >
          {hasNumbers ? "Turn these numbers into a crew plan" : "Get the office team"}
        </a>
      </aside>
    </div>
  );
}
