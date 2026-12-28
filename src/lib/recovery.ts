/**
 * Planning estimate for unpaid invoices and open quotes.
 * Rates are conservative assumptions, not a promise of cash collected.
 */
export const INVOICE_RECOVERY_SHARE = 0.2;
export const QUOTE_CLOSE_SHARE = 0.1;
export const MAX_DOLLARS = 10_000_000;

export type RecoverySummary = {
  unpaidInvoices: number;
  openQuotes: number;
  invoiceRecovery: number;
  quoteRecovery: number;
  monthlyCash: number;
};

export function parseDollars(value: string): number {
  const trimmed = value.replace(/[$,\s]/g, "");
  if (!trimmed) return 0;
  const amount = Number(trimmed);
  if (!Number.isFinite(amount) || amount < 0) return 0;
  return Math.min(amount, MAX_DOLLARS);
}

export function summarizeRecovery(
  unpaidInvoices: number,
  openQuotes: number,
): RecoverySummary {
  const invoices = Math.min(Math.max(unpaidInvoices, 0), MAX_DOLLARS);
  const quotes = Math.min(Math.max(openQuotes, 0), MAX_DOLLARS);
  const invoiceRecovery = invoices * INVOICE_RECOVERY_SHARE;
  const quoteRecovery = quotes * QUOTE_CLOSE_SHARE;
  return {
    unpaidInvoices: invoices,
    openQuotes: quotes,
    invoiceRecovery,
    quoteRecovery,
    monthlyCash: invoiceRecovery + quoteRecovery,
  };
}

export const sampleRecovery = {
  unpaidInvoices: "12000",
  openQuotes: "18000",
} as const;

export function formatDollars(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}
