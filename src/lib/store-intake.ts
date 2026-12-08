import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { brand } from "@/config/brand";
import { getPlan } from "@/content/pricing";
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

export async function persistIntake(record: IntakeRecord): Promise<void> {
  try {
    if (process.env.DATABASE_URL) {
      await storeNeon(record);
      return;
    }
    await storeJson(record);
  } catch (error) {
    console.error("[intake] store failed", error);
    console.log("[intake] unstored submission", JSON.stringify(record));
    if (process.env.DATABASE_URL) {
      try {
        await storeJson(record);
      } catch (fallbackError) {
        console.error("[intake] json fallback failed", fallbackError);
      }
    }
  }
}

function emailBody(record: IntakeRecord): string {
  const plan = getPlan(record.plan);
  return [
    `New intake for ${brand.name}`,
    "",
    `Business: ${record.business}`,
    `Email: ${record.email}`,
    `Phone: ${record.phone}`,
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
    `Id: ${record.id}`,
  ].join("\n");
}

export async function notifyIntake(record: IntakeRecord): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.INTAKE_TO_EMAIL;
  if (!key || !to) {
    console.log("[intake] email not configured, submission follows");
    console.log(JSON.stringify(record));
    return;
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
    }
  } catch (error) {
    console.error("[intake] resend threw", error);
    console.log(JSON.stringify(record));
  }
}
