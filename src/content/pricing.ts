export const plans = [
  {
    id: "starter",
    name: "Office Team",
    price: 500,
    setupFee: 1000,
    agents: 3,
    featured: true,
    blurb: "The 3-agent office team: quotes, invoices, and the 7 AM brief.",
    includes: [
      "Quote Follow-Up, Invoice Chasing, and 7 AM Owner Brief",
      "Setup on the tools you already use",
      "Human approval gate on templates and sends",
      "A 1-page monthly ROI report",
      "Month to month, cancel anytime",
    ],
  },
  {
    id: "growth",
    name: "Office Team Plus",
    price: 1000,
    setupFee: 2000,
    agents: 5,
    featured: false,
    blurb: "The office team, plus inbox and CRM so the morning stays quiet.",
    includes: [
      "The 3-agent office team",
      "Inbox Coordinator and CRM Steward",
      "Setup on the tools you already use",
      "Human approval gate on templates and sends",
      "A 1-page monthly ROI report",
      "Month to month, cancel anytime",
    ],
  },
  {
    id: "full",
    name: "Full Crew",
    price: 1500,
    setupFee: 3000,
    agents: 7,
    featured: false,
    blurb: "The office team plus the rest of the back office, and one custom workflow.",
    includes: [
      "Office team plus inbox, CRM, reviews, and research",
      "One custom workflow, scoped in writing",
      "Setup on the tools you already use",
      "Human approval gate on templates and sends",
      "A 1-page monthly ROI report",
      "Month to month, cancel anytime",
    ],
  },
] as const;

export type Plan = (typeof plans)[number];
export type PlanId = Plan["id"];

export function getPlan(id: string | undefined | null): Plan | undefined {
  if (!id) return undefined;
  return plans.find((plan) => plan.id === id);
}

export function formatMonthly(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatSetup(amount: number): string {
  return formatMonthly(amount);
}

export function formatPlanPrice(plan: Plan): string {
  return `${formatSetup(plan.setupFee)} setup + ${formatMonthly(plan.price)}/mo`;
}
