"use client";

import { useMemo, useState } from "react";

import { getPlan } from "@/content/pricing";
import {
  DEFAULT_HOURLY_VALUE,
  formatDollars,
  formatHours,
  parseHourlyValue,
  parseHours,
  sampleWeek,
  SAVINGS_SHARE,
  summarizeAudit,
} from "@/lib/task-audit";

type Row = { id: string; name: string; hours: string };

const startingRows: Row[] = [
  { id: "row-1", name: "", hours: "" },
  { id: "row-2", name: "", hours: "" },
  { id: "row-3", name: "", hours: "" },
  { id: "row-4", name: "", hours: "" },
];

export function TaskAuditTool() {
  const [rows, setRows] = useState<Row[]>(startingRows);
  const [nextId, setNextId] = useState(startingRows.length + 1);
  const [hourly, setHourly] = useState(String(DEFAULT_HOURLY_VALUE));

  const summary = useMemo(
    () =>
      summarizeAudit(
        rows.map((row) => ({ name: row.name, hours: parseHours(row.hours) })),
        parseHourlyValue(hourly),
      ),
    [rows, hourly],
  );

  const plan = summary.tier ? getPlan(summary.tier) : undefined;
  const topTasks = [...summary.rows].sort((a, b) => b.hours - a.hours).slice(0, 3);
  const intake = new URLSearchParams();
  topTasks.forEach((task, index) => {
    intake.set(`task${index + 1}`, task.name);
  });
  if (summary.tier) intake.set("plan", summary.tier);
  intake.set("source", "task-audit");

  function update(id: string, patch: Partial<Row>) {
    setRows((current) =>
      current.map((row) => (row.id === id ? { ...row, ...patch } : row)),
    );
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)]">
      <div className="rounded-3xl border border-line bg-card p-5 sm:p-8">
        <label className="block text-sm font-medium">
          What is an hour of this work worth?
          <span className="mt-1 block font-normal text-muted">
            Use a wage, a loaded office rate, or what your own hour is worth.
            The default is ${DEFAULT_HOURLY_VALUE}.
          </span>
          <span className="mt-3 flex items-center gap-2">
            <span className="text-muted">$</span>
            <input
              inputMode="decimal"
              value={hourly}
              onChange={(event) => setHourly(event.target.value)}
              className="w-28 rounded-xl border border-line bg-paper px-3 py-2 text-base"
              aria-label="Hourly value in dollars"
            />
            <span className="text-sm text-muted">per hour</span>
          </span>
        </label>

        <div className="mt-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-serif text-2xl">Weekly tasks</h2>
            <button
              type="button"
              className="text-sm font-semibold text-forest underline decoration-forest/30 underline-offset-4"
              onClick={() => {
                setRows(
                  sampleWeek.map((task, index) => ({
                    id: `sample-${index + 1}`,
                    name: task.name,
                    hours: task.hours,
                  })),
                );
                setNextId(sampleWeek.length + 1);
              }}
            >
              Use a sample week
            </button>
          </div>
          <ul className="mt-4 space-y-3">
            {rows.map((row, index) => (
              <li key={row.id} className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_6.5rem_auto]">
                <label className="sr-only" htmlFor={`${row.id}-name`}>
                  Task {index + 1} name
                </label>
                <input
                  id={`${row.id}-name`}
                  value={row.name}
                  onChange={(event) => update(row.id, { name: event.target.value })}
                  placeholder="Inbox triage"
                  className="rounded-xl border border-line bg-paper px-3 py-2 text-base"
                />
                <label className="sr-only" htmlFor={`${row.id}-hours`}>
                  Hours per week for task {index + 1}
                </label>
                <input
                  id={`${row.id}-hours`}
                  inputMode="decimal"
                  value={row.hours}
                  onChange={(event) => update(row.id, { hours: event.target.value })}
                  placeholder="Hours"
                  aria-label={`Hours per week for task ${index + 1}`}
                  className="rounded-xl border border-line bg-paper px-3 py-2 text-base"
                />
                <button
                  type="button"
                  className="px-2 text-sm text-muted hover:text-ink"
                  onClick={() =>
                    setRows((current) => current.filter((item) => item.id !== row.id))
                  }
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="mt-4 rounded-full border border-line px-4 py-2 text-sm font-semibold hover:border-forest"
            onClick={() => {
              setRows((current) => [
                ...current,
                { id: `row-${nextId}`, name: "", hours: "" },
              ]);
              setNextId((value) => value + 1);
            }}
          >
            Add a task
          </button>
        </div>
      </div>

      <aside className="rounded-3xl bg-canopy p-6 text-paper lg:sticky lg:top-24">
        <p className="text-xs font-semibold tracking-[0.16em] text-brass-soft uppercase">
          Planning estimate
        </p>
        <p className="mt-4 font-serif text-5xl tracking-tight">
          {summary.rows.length === 0 ? "$0" : formatDollars(summary.annualValue)}
        </p>
        <p className="mt-2 text-sm text-paper/75">a year, if the assumption holds</p>

        <dl className="mt-6 space-y-3 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-paper/75">Hours you listed</dt>
            <dd>{formatHours(summary.weeklyHours)} / week</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-paper/75">Hours a crew could take</dt>
            <dd>{formatHours(summary.weeklySaved)} / week</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-paper/75">About</dt>
            <dd>{formatDollars(summary.monthlyValue)} / month</dd>
          </div>
        </dl>

        <p className="mt-6 text-sm leading-6 text-paper/80">
          We count {Math.round(SAVINGS_SHARE * 100)}% of the hours you list.
          That is the share a crew can usually take on repeatable desk work.
          You still approve anything that sends, and that review time stays with you.
        </p>

        {summary.weeklyHours > 60 ? (
          <p className="mt-4 text-sm leading-6 text-brass-soft">
            That is more than a person-and-a-half of desk time. The number still
            runs. The call is where we see what six agents can actually hold.
          </p>
        ) : null}

        {plan ? (
          <p className="mt-4 text-sm leading-6">
            {summary.rows.length} task{summary.rows.length === 1 ? "" : "s"} usually
            fits the {plan.name} ({plan.agents} agents). The call is where the
            roles get locked.
          </p>
        ) : (
          <p className="mt-4 text-sm leading-6 text-paper/75">
            Add the jobs that show up every week. The estimate stays at zero until
            a task has a name and hours.
          </p>
        )}

        <a
          href={summary.rows.length > 0 ? `/intake?${intake.toString()}` : "/intake"}
          className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-brass-soft px-5 text-sm font-semibold text-ink"
        >
          {summary.rows.length > 0 ? "Send the top tasks to intake" : "Go to intake"}
        </a>
        {summary.rows.length > 3 ? (
          <p className="mt-3 text-xs leading-5 text-paper/70">
            Intake takes the three largest tasks. Bring the rest of the list to the call.
          </p>
        ) : null}
      </aside>
    </div>
  );
}
