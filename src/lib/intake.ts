import { plans } from "@/content/pricing";

const planIds = new Set<string>(plans.map((plan) => plan.id));
const sourceIds = new Set(["website", "task-audit", "recovery"]);

export type IntakePayload = {
  business: string;
  email: string;
  phone: string;
  tools: string;
  tasks: string;
  plan: string;
  source: string;
  companyWebsite: string;
};

export type IntakeData = {
  business: string;
  email: string;
  phone: string;
  tools: string;
  tasks: string;
  plan: string | null;
  source: string | null;
};

export type IntakeDecision =
  | { ok: true; spam: true }
  | { ok: true; spam: false; data: IntakeData }
  | { ok: false; errors: Record<string, string> };

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function clean(value: string, max: number): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .trim()
    .slice(0, max);
}

export function payloadFromFormData(form: FormData): IntakePayload {
  const selected = form
    .getAll("tool")
    .map((value) => clean(String(value), 80))
    .filter(Boolean);
  const other = clean(String(form.get("toolsOther") ?? ""), 400);
  const tools = [...selected, other].filter(Boolean).join(", ");
  const taskLines = ["task1", "task2", "task3"]
    .map((key) => clean(String(form.get(key) ?? ""), 300))
    .filter(Boolean)
    .map((task, index) => `${index + 1}. ${task}`);

  return {
    business: String(form.get("business") ?? ""),
    email: String(form.get("email") ?? ""),
    phone: String(form.get("phone") ?? ""),
    tools,
    tasks: taskLines.join("\n"),
    plan: String(form.get("plan") ?? ""),
    source: String(form.get("source") ?? ""),
    companyWebsite: String(form.get("companyWebsite") ?? ""),
  };
}

export function payloadFromJson(value: unknown): IntakePayload {
  const record =
    value && typeof value === "object"
      ? (value as Record<string, unknown>)
      : {};

  return {
    business: asString(record.business),
    email: asString(record.email),
    phone: asString(record.phone),
    tools: asString(record.tools),
    tasks: asString(record.tasks),
    plan: asString(record.plan),
    source: asString(record.source),
    companyWebsite: asString(record.companyWebsite),
  };
}

export function validateIntake(payload: IntakePayload): IntakeDecision {
  if (clean(payload.companyWebsite, 200)) {
    return { ok: true, spam: true };
  }

  const business = clean(payload.business, 160);
  const email = clean(payload.email, 160).toLowerCase();
  const phone = clean(payload.phone, 40);
  const tools = clean(payload.tools, 800);
  const tasks = clean(payload.tasks, 1200);
  const planRaw = clean(payload.plan, 40);
  const sourceRaw = clean(payload.source, 40);
  const errors: Record<string, string> = {};

  if (business.length < 2) {
    errors.business = "Tell us the business name.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a real email address.";
  }

  // Phone is optional: the plan and the scope go out by email.
  const digits = phone.replace(/\D/g, "");
  if (phone && (digits.length < 7 || digits.length > 15)) {
    errors.phone = "Check the phone number, or leave it blank.";
  }

  if (tools.length < 2) {
    errors.tools = "List at least one tool you already use.";
  }

  const taskItems = tasks
    .split("\n")
    .map((line) => line.replace(/^\d+\.\s*/, "").trim())
    .filter(Boolean);
  if (taskItems.length === 0 || taskItems.some((item) => item.length < 3)) {
    errors.tasks = "Name at least one task in a few words.";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    spam: false,
    data: {
      business,
      email,
      phone,
      tools,
      tasks,
      plan: planIds.has(planRaw) ? planRaw : null,
      source: sourceIds.has(sourceRaw) ? sourceRaw : null,
    },
  };
}
