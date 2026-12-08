import type { Metadata } from "next";

import { brand } from "@/config/brand";
import { TaskAuditTool } from "@/components/task-audit-tool";
import { SAVINGS_SHARE } from "@/lib/task-audit";

export const metadata: Metadata = {
  title: "Task audit",
  description: `List the weekly tasks and hours. See how many hours a ${brand.name} could take, and what that time is worth, then send the list to intake.`,
  alternates: { canonical: "/task-audit" },
};

export default function TaskAuditPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
        Free tool
      </p>
      <h1 className="mt-3 max-w-3xl font-serif text-5xl tracking-tight">
        How many hours could a crew take off the week?
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
        List the computer work that shows up every week and the hours it takes.
        The estimate uses {Math.round(SAVINGS_SHARE * 100)}% of those hours,
        because a person still reviews anything that sends. It is a planning
        number, not a promise. When it looks worth a conversation, send the
        top tasks into the intake form.
      </p>
      <div className="mt-10">
        <TaskAuditTool />
      </div>
    </div>
  );
}
