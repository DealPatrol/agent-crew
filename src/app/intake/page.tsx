import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { brand } from "@/config/brand";
import { steps } from "@/content/steps";
import { IntakeForm, type IntakeInitial } from "@/components/intake-form";

export const metadata: Metadata = {
  title: "Get a crew plan",
  description: `Tell ${brand.name} the tools you use and the top tasks to automate. See a suggested AI crew and price right away, then get a written scope by email. No sales call.`,
  alternates: { canonical: "/intake" },
};

function first(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

async function IntakeWithQuery({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const initial: IntakeInitial = {
    task1: first(query.task1),
    task2: first(query.task2),
    task3: first(query.task3),
    plan: first(query.plan),
    source:
      first(query.source) === "task-audit"
        ? "task-audit"
        : first(query.source) === "recovery"
          ? "recovery"
          : "website",
    submitted: first(query.submitted) === "1",
  };
  return <IntakeForm initial={initial} />;
}

export default function IntakePage({ searchParams }: PageProps<"/intake">) {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
        Intake
      </p>
      <h1 className="mt-3 max-w-2xl font-serif text-5xl tracking-tight">
        Tell us the work. See your crew plan in a minute.
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
        Business, tools, and the top tasks. You see a suggested crew and price as
        soon as you send, then a written scope by email. No sales call.
        Start with unpaid invoices and open quotes on the{" "}
        <Link href="/recovery" className="font-semibold text-forest underline decoration-forest/30 underline-offset-4">
          recovery calculator
        </Link>
        , or run the{" "}
        <Link href="/task-audit" className="font-semibold text-forest underline decoration-forest/30 underline-offset-4">
          free task audit
        </Link>
        .
      </p>

      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <Suspense fallback={<IntakeForm />}>
          <IntakeWithQuery searchParams={searchParams} />
        </Suspense>
        <aside className="rounded-3xl border border-line bg-moss/60 p-6">
          <h2 className="font-serif text-2xl">What happens next</h2>
          <ol className="mt-4 space-y-4">
            {steps.map((step) => (
              <li key={step.n}>
                <p className="text-sm font-semibold">{step.title}</p>
                <p className="mt-1 text-sm leading-6 text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm leading-6 text-muted">{brand.guarantee}</p>
        </aside>
      </div>
    </div>
  );
}
