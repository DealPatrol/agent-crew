import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { brand, contactEmail } from "@/config/brand";
import { getPlan } from "@/content/pricing";
import { buildCrewPlan, crewPlanText, splitTasks } from "@/lib/crew-plan";
import type { IntakeData } from "@/lib/intake";

export type IntakeRecord = IntakeData & {
  id: string;
  createdAt: string;
};

const jsonPath = path.join(process.cwd(), "data", "intake-submissions.json");

async function storeJson(record: IntakeRecord): Promise<void> {
  await mkdir(path.dirname(jsonPath), { recursive: true });
  let existing: unknown[] = [];
  try {
    const raw = await readFile(jsonPath, "utf8");
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) existing = parsed;
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code !== "ENOENT") throw error;
  }
  existing.push(record);
  await writeFile(jsonPath, JSON.stringify(existing, null, 2), "utf8");
}

async function storeNeon(record: IntakeRecord): Promise<void> {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  const { neon } = await import("@neondatabase/serverless");
  const sql = neon(url);
  await sql`
    CREATE TABLE IF NOT EXISTS intake_submissions (
      id text PRIMARY KEY,
      created_at timestamptz NOT NULL,
      business text NOT NULL,
      tools text NOT NULL,
      tasks text NOT NULL,
      email text NOT NULL,
      phone text NOT NULL,
      plan text,
      source text
    )
  `;
  await sql`
    INSERT INTO intake_submissions (
      id, created_at, business, tools, tasks, email, phone, plan, source
    ) VALUES (
      ${record.id},
      ${record.createdAt},
      ${record.business},
      ${record.tools},
      ${record.tasks},
      ${record.email},
      ${record.phone},
      ${record.plan},
      ${record.source}
    )
  `;
}

/**
 * Stores the submission. Returns true only when it landed somewhere that
 * lasts. On Vercel the file system does not keep files between requests, so
 * the JSON file is used only for local development and never counts there.
 */
export async function persistIntake(record: IntakeRecord): Promise<boolean> {
  if (process.env.DATABASE_URL) {
    try {
      await storeNeon(record);
      return true;
    } catch (error) {
      console.error("[intake] database store failed", error);
    }
  }

  console.log("[intake] unstored submission", JSON.stringify(record));
  if (process.env.VERCEL) return false;

  try {
    await storeJson(record);
    return true;
  } catch (error) {
    console.error("[intake] json store failed", error);
    return false;
  }
}

function emailBody(record: IntakeRecord): string {
  const plan = getPlan(record.plan);
  return [
    `New intake for ${brand.name}`,
    "",
    `Business: ${record.business}`,
    `Email: ${record.email}`,
    `Phone: ${record.phone || "Not given"}`,
    `Plan: ${plan ? plan.name : "Not chosen"}`,
    `Source: ${record.source ?? "website"}`,
    `Received: ${record.createdAt}`,
    "",
    "Tools:",
    record.tools,
    "",
    "Tasks:",
    record.tasks,
    "",
    "Plan the visitor saw on screen:",
    crewPlanText(buildCrewPlan(splitTasks(record.tasks), record.plan)),
    "",
    "Reply to this email to answer them. No call needed.",
    "",
    `Id: ${record.id}`,
  ].join("\n");
}

function visitorBody(record: IntakeRecord): string {
  return [
    `Thanks for sending your tasks to ${brand.name}.`,
    "",
    "Here is the plan you saw on screen, so you have it in writing:",
    "",
    crewPlanText(buildCrewPlan(splitTasks(record.tasks), record.plan)),
    "",
    "Reply to this email with anything we should know. Nothing is billed until you approve a written scope.",
  ].join("\n");
}

/**
 * Emails the operator. Returns true only when Resend accepted the message.
 * With INTAKE_VISITOR_COPY=1 and a verified sender domain (not
 * onboarding@resend.dev), the visitor also gets a copy of their plan, with
 * replies going to the operator. Off by default: anyone can type any address
 * into a public form.
 */
export async function notifyIntake(record: IntakeRecord): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.INTAKE_TO_EMAIL;
  if (!key || !to) {
    console.log("[intake] email not configured, submission follows");
    console.log(JSON.stringify(record));
    return false;
  }

  try {
    const { Resend } = await import("resend");
    const resend = new Resend(key);
    const from =
      process.env.RESEND_FROM_EMAIL || "Intake <onboarding@resend.dev>";
    const { error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: record.email,
      subject: `New intake: ${record.business.replace(/\s+/g, " ").slice(0, 80)}`,
      text: emailBody(record),
    });
    if (error) {
      console.error("[intake] resend error", error);
      console.log(JSON.stringify(record));
      return false;
    }

    if (process.env.INTAKE_VISITOR_COPY === "1" && !/resend\.dev/i.test(from)) {
      const copy = await resend.emails.send({
        from,
        to: [record.email],
        replyTo: contactEmail ?? to,
        subject: `Your ${brand.name} plan`,
        text: visitorBody(record),
      });
      if (copy.error) console.error("[intake] visitor copy failed", copy.error);
    }
    return true;
  } catch (error) {
    console.error("[intake] resend threw", error);
    console.log(JSON.stringify(record));
    return false;
  }
}
