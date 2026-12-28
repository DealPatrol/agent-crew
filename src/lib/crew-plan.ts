import { agents } from "@/content/agents";
import { formatMonthly, formatSetup, getPlan, plans, type Plan } from "@/content/pricing";

/**
 * Turns the tasks a visitor typed into a written crew plan: which role takes
 * each task, which tier fits, and what happens next. Runs in the browser right
 * after the intake is sent, and on the server for the emails, so the visitor
 * and the operator read the same plan. Prices come from content/pricing.ts.
 */

type AgentSlug = (typeof agents)[number]["slug"];

const keywords: Record<AgentSlug, string[]> = {
  "quote-follow-up": ["quote", "estimate", "proposal", "follow up", "follow-up", "2 day", "two day"],
  "invoice-chasing": ["invoice", "unpaid", "overdue", "past due", "chase", "reminder", "receivable", "7 day"],
  "owner-brief": ["brief", "7 am", "7am", "morning", "daily summary", "owner brief"],
  inbox: ["inbox", "email", "e-mail", "mail", "reply", "replies", "triage", "outlook", "gmail", "sort"],
  "follow-up": ["lead", "follow", "missed call", "prospect", "callback", "inquir", "booking", "appointment", "web form"],
  crm: ["crm", "pipeline", "hubspot", "salesforce", "record", "log ", "logging", "notes", "stage", "jobber", "servicetitan", "housecall", "clio", "matter", "contact"],
  collections: ["payment", "collect", "billing", "aging", "quickbooks", "xero"],
  reviews: ["review", "rating", "testimonial", "reputation", "google business", "yelp", "feedback"],
  research: ["research", "report", "social", "spreadsheet", "data entry", "post", "memo", "sheet", "listing", "market", "content", "summary"],
};

export type PlannedTask = {
  task: string;
  role: { slug: string; title: string } | null;
};

export type CrewPlan = {
  tasks: PlannedTask[];
  roles: { slug: string; title: string; strapline: string }[];
  plan: Plan;
  planReason: string;
  custom: string[];
  nextSteps: string[];
};

function matchRole(task: string): (typeof agents)[number] | null {
  const text = ` ${task.toLowerCase()} `;
  let best: (typeof agents)[number] | null = null;
  let bestScore = 0;
  for (const agent of agents) {
    const score = keywords[agent.slug as AgentSlug].reduce(
      (sum, word) => (text.includes(word) ? sum + 1 : sum),
      0,
    );
    if (score > bestScore) {
      best = agent;
      bestScore = score;
    }
  }
  return best;
}

function tierFor(roleCount: number, hasCustom: boolean): Plan {
  if (hasCustom || roleCount > 5) return plans[2];
  if (roleCount > 3) return plans[1];
  return plans[0];
}

export function splitTasks(tasks: string): string[] {
  return tasks
    .split("\n")
    .map((line) => line.replace(/^\d+\.\s*/, "").trim())
    .filter(Boolean);
}

export function buildCrewPlan(taskList: string[], chosenPlanId?: string | null): CrewPlan {
  const planned: PlannedTask[] = taskList.map((task) => {
    const agent = matchRole(task);
    return {
      task,
      role: agent ? { slug: agent.slug, title: agent.title } : null,
    };
  });

  const seen = new Set<string>();
  const roles: CrewPlan["roles"] = [];
  for (const item of planned) {
    if (!item.role || seen.has(item.role.slug)) continue;
    seen.add(item.role.slug);
    const agent = agents.find((entry) => entry.slug === item.role?.slug);
    if (agent) {
      roles.push({ slug: agent.slug, title: agent.title, strapline: agent.strapline });
    }
  }

  const custom = planned.filter((item) => !item.role).map((item) => item.task);
  const fitted = tierFor(roles.length, custom.length > 0 && roles.length >= 2);
  const chosen = getPlan(chosenPlanId ?? undefined);
  const plan = chosen && chosen.price > fitted.price ? chosen : fitted;

  let planReason: string;
  if (chosen && chosen.id === plan.id) {
    planReason = `You picked the ${plan.name}. It covers ${plan.agents} roles, which leaves room for the work below.`;
  } else if (custom.length > 0 && plan.id === "full") {
    planReason = `${roles.length} standard role${roles.length === 1 ? "" : "s"} plus one custom workflow. Only the ${plan.name} includes a custom workflow.`;
  } else if (roles.length === 0) {
    planReason = `None of these match a standard role yet. The ${plan.name} is the starting point, and we confirm the fit in writing.`;
  } else {
    planReason = `${roles.length} role${roles.length === 1 ? "" : "s"} cover${roles.length === 1 ? "s" : ""} what you listed. The ${plan.name} includes up to ${plan.agents}.`;
  }

  const nextSteps = [
    "We read your tasks and reply by email with the written scope: the roles, the access each one needs, and anything we would decline.",
    "You approve the scope by replying to that email. Nothing is billed from this site.",
    `Setup happens on the tools you already use. The crew is working within 7 days of the access we agree in writing, or the first month is free.`,
  ];

  return { tasks: planned, roles, plan, planReason, custom, nextSteps };
}

export function unmatchedLabel(plan: CrewPlan): string {
  return plan.plan.id === "full"
    ? "Custom workflow, scoped in writing"
    : "No standard role yet, confirmed in writing";
}

export function crewPlanText(plan: CrewPlan): string {
  const lines = [
    `Suggested crew: ${plan.plan.name}, ${formatSetup(plan.plan.setupFee)} setup + ${formatMonthly(plan.plan.price)} a month (${plan.plan.agents} agents)`,
    plan.planReason,
    "",
    "Who takes each task:",
    ...plan.tasks.map(
      (item, index) =>
        `${index + 1}. ${item.task} -> ${item.role ? item.role.title : unmatchedLabel(plan)}`,
    ),
    "",
    "What happens next:",
    ...plan.nextSteps.map((step, index) => `${index + 1}. ${step}`),
  ];
  return lines.join("\n");
}
