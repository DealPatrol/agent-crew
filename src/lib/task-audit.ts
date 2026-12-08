export const SAVINGS_SHARE = 0.7;
export const DEFAULT_HOURLY_VALUE = 45;
export const MAX_HOURS_PER_TASK = 80;
export const MAX_HOURLY_VALUE = 500;

export type AuditRow = {
  name: string;
  hours: number;
};

export type AuditSummary = {
  rows: AuditRow[];
  weeklyHours: number;
  weeklySaved: number;
  annualHours: number;
  monthlyValue: number;
  annualValue: number;
  tier: "starter" | "growth" | "full" | null;
};

export function parseHours(value: string): number {
  const trimmed = value.trim();
  if (!trimmed) return 0;
  const amount = Number(trimmed);
  if (!Number.isFinite(amount) || amount < 0) return 0;
  return Math.min(amount, MAX_HOURS_PER_TASK);
}

export function parseHourlyValue(value: string): number {
  const amount = Number(value);
  if (!Number.isFinite(amount) || amount < 0) return 0;
  return Math.min(amount, MAX_HOURLY_VALUE);
}

export function summarizeAudit(
  tasks: { name: string; hours: number }[],
  hourlyValue: number,
): AuditSummary {
  const hourly = parseHourlyValue(String(hourlyValue));
  const rows = tasks
    .map((task) => ({
      name: task.name.trim(),
      hours: Math.min(Math.max(task.hours, 0), MAX_HOURS_PER_TASK),
    }))
    .filter((task) => task.name.length > 0 && task.hours > 0);

  const weeklyHours = rows.reduce((sum, task) => sum + task.hours, 0);
  const weeklySaved = weeklyHours * SAVINGS_SHARE;
  const annualHours = weeklySaved * 52;
  const annualValue = annualHours * hourly;
  const monthlyValue = annualValue / 12;
  const count = rows.length;
  const tier =
    count === 0 ? null : count <= 2 ? "starter" : count <= 4 ? "growth" : "full";

  return {
    rows,
    weeklyHours,
    weeklySaved,
    annualHours,
    monthlyValue,
    annualValue,
    tier,
  };
}

export const sampleWeek: { name: string; hours: string }[] = [
  { name: "Inbox triage and reply drafts", hours: "5" },
  { name: "Lead follow-up", hours: "4" },
  { name: "CRM updates", hours: "3" },
  { name: "Invoice reminders", hours: "2" },
  { name: "Review requests", hours: "1" },
  { name: "Data entry and weekly report", hours: "3" },
];

export function formatHours(value: number): string {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 1,
  }).format(value);
}

export function formatDollars(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}
