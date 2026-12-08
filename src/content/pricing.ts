export const plans = [
  {
    id: "starter",
    name: "Starter Crew",
    price: 497,
    agents: 2,
    featured: false,
    blurb: "Two agents on the two jobs that eat the week.",
    includes: [
      "Any 2 crew roles",
      "Setup on the tools you already use",
      "Drafts wait until a person approves a send",
      "A weekly written report",
      "Month to month, cancel anytime",
    ],
  },
  {
    id: "growth",
    name: "Growth Crew",
    price: 997,
    agents: 4,
    featured: true,
    blurb: "Four agents, handing work to each other.",
    includes: [
      "Any 4 crew roles",
      "Follow-up, CRM, and inbox sharing one queue",
      "Setup on the tools you already use",
      "Drafts wait until a person approves a send",
      "A weekly written report",
      "Month to month, cancel anytime",
    ],
  },
  {
    id: "full",
    name: "Full Crew",
    price: 1497,
    agents: 6,
    featured: false,
    blurb: "All six roles, plus one custom workflow.",
    includes: [
      "All 6 crew roles",
      "One custom workflow scoped on the call",
      "Setup on the tools you already use",
      "Drafts wait until a person approves a send",
      "A weekly written report",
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
