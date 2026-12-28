"use client";

import { useState, type FormEvent } from "react";

import { brand, contactEmail } from "@/config/brand";
import { formatMonthly, formatSetup, getPlan, plans } from "@/content/pricing";
import { toolOptions } from "@/content/tools";
import { buildCrewPlan, crewPlanText, splitTasks, unmatchedLabel } from "@/lib/crew-plan";
import { payloadFromFormData, validateIntake, type IntakeData } from "@/lib/intake";

export type IntakeInitial = {
  task1?: string;
  task2?: string;
  task3?: string;
  plan?: string;
  source?: string;
  submitted?: boolean;
};

const fieldClass =
  "mt-2 w-full rounded-xl border border-line bg-card px-3 py-2.5 text-base text-ink outline-none placeholder:text-muted/70";

type Result = { data: IntakeData | null; delivered: boolean };

function PlanResult({
  result,
  onReset,
}: {
  result: Result;
  onReset: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const data = result.data;
  const plan = data ? buildCrewPlan(splitTasks(data.tasks), data.plan) : null;
  const summary = data
    ? [
        data.business,
        data.email,
        data.phone ? `Phone: ${data.phone}` : "",
        "",
        `Tools: ${data.tools}`,
        "",
        "Tasks:",
        data.tasks,
        "",
        plan ? crewPlanText(plan) : "",
      ]
        .filter((line, index, list) => line !== "" || list[index - 1] !== "")
        .join("\n")
    : "";
  const mailto =
    contactEmail && data
      ? `mailto:${contactEmail}?subject=${encodeURIComponent(
          `${brand.name} intake: ${data.business}`,
        )}&body=${encodeURIComponent(summary)}`
      : null;

  return (
    <div role="status" className="rounded-3xl border border-line bg-card px-6 py-8 sm:px-8">
      {result.delivered ? (
        <>
          <p className="text-xs font-semibold tracking-[0.16em] text-brass uppercase">
            Intake received
          </p>
          <h2 className="mt-3 font-serif text-3xl tracking-tight">
            Here is your crew plan.
          </h2>
          <p className="mt-3 max-w-xl text-base leading-7 text-muted">
            Your tasks reached us. We reply by email with a written scope. No
            sales call, and nothing is billed from this form.
          </p>
        </>
      ) : (
        <>
          <p className="text-xs font-semibold tracking-[0.16em] text-[#9a3412] uppercase">
            One more step
          </p>
          <h2 className="mt-3 font-serif text-3xl tracking-tight">
            Your plan is ready, but it did not reach our inbox.
          </h2>
          <p className="mt-3 max-w-xl text-base leading-7 text-muted">
            The form could not confirm delivery on our side. So your details are
            not lost, {mailto ? "send them by email with the button below. It is already filled in." : "copy them below and keep them. Please try the form again later."}
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            {mailto ? (
              <a
                href={mailto}
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-forest px-6 text-sm font-semibold text-paper hover:bg-forest-bright"
              >
                Email my details to {contactEmail}
              </a>
            ) : null}
            {summary ? (
              <button
                type="button"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-line px-6 text-sm font-semibold hover:border-forest"
                onClick={() => {
                  navigator.clipboard
                    ?.writeText(summary)
                    .then(() => setCopied(true))
                    .catch(() => setCopied(false));
                }}
              >
                {copied ? "Copied" : "Copy my details"}
              </button>
            ) : null}
          </div>
        </>
      )}

      {plan ? (
        <div className="mt-8 rounded-2xl bg-moss/60 p-5 sm:p-6">
          <p className="text-xs font-semibold tracking-[0.16em] text-forest uppercase">
            Suggested crew
          </p>
          <p className="mt-2 font-serif text-3xl tracking-tight">
            {plan.plan.name}{" "}
            <span className="font-sans text-lg font-medium text-muted">
              {formatSetup(plan.plan.setupFee)} setup + {formatMonthly(plan.plan.price)}/mo · {plan.plan.agents} agents
            </span>
          </p>
          <p className="mt-2 text-sm leading-6 text-muted">{plan.planReason}</p>

          <h3 className="mt-6 text-sm font-semibold">Who takes each task</h3>
          <ol className="mt-2 space-y-2 text-sm">
            {plan.tasks.map((item, index) => (
              <li key={`${item.task}-${index}`} className="flex flex-wrap gap-x-2">
                <span className="text-muted">{index + 1}.</span>
                <span>{item.task}</span>
                <span aria-hidden="true" className="text-brass">→</span>
                {item.role ? (
                  <a
                    href={`/agents/${item.role.slug}`}
                    className="font-semibold text-forest underline decoration-forest/30 underline-offset-4"
                  >
                    {item.role.title}
                  </a>
                ) : (
                  <span className="font-semibold">{unmatchedLabel(plan)}</span>
                )}
              </li>
            ))}
          </ol>

          <h3 className="mt-6 text-sm font-semibold">What happens next</h3>
          <ol className="mt-2 space-y-2 text-sm leading-6 text-muted">
            {plan.nextSteps.map((step, index) => (
              <li key={step}>
                {index + 1}. {step}
              </li>
            ))}
          </ol>
        </div>
      ) : (
        <p className="mt-4 max-w-xl text-base leading-7 text-muted">
          We reply by email with a written scope. Nothing is billed from this form.
        </p>
      )}

      <button
        type="button"
        className="mt-6 text-sm font-semibold text-forest underline decoration-forest/30 underline-offset-4"
        onClick={onReset}
      >
        Send another
      </button>
    </div>
  );
}

export function IntakeForm({ initial }: { initial?: IntakeInitial }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<Result | null>(
    initial?.submitted ? { data: null, delivered: true } : null,
  );
  const chosen = getPlan(initial?.plan);

  if (result) {
    return (
      <PlanResult
        result={result}
        onReset={() => {
          setResult(null);
          setPending(false);
        }}
      />
    );
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = payloadFromFormData(new FormData(form));
    const decision = validateIntake(payload);
    if (!decision.ok) {
      setErrors(decision.errors);
      return;
    }

    setPending(true);
    setErrors({});
    try {
      const response = await fetch("/api/intake", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as {
          errors?: Record<string, string>;
        } | null;
        setErrors(body?.errors ?? { form: "Check the form and try again." });
        setPending(false);
        return;
      }
      const body = (await response.json().catch(() => null)) as {
        delivered?: boolean;
      } | null;
      setResult({
        data: decision.spam ? null : decision.data,
        delivered: body?.delivered !== false,
      });
    } catch {
      setErrors({
        form: "We could not reach the server. Leave the form as it is and try again in a minute.",
      });
      setPending(false);
    }
  }

  return (
    <form
      method="post"
      action="/api/intake"
      onSubmit={onSubmit}
      className="rounded-3xl border border-line bg-card px-5 py-6 sm:px-8 sm:py-8"
      noValidate
    >
      <input type="hidden" name="source" value={initial?.source || "website"} />
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="companyWebsite">Company website</label>
        <input
          id="companyWebsite"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      {chosen ? (
        <p className="mb-6 rounded-2xl bg-moss px-4 py-3 text-sm text-forest">
          You are asking about the {chosen.name}, {formatSetup(chosen.setupFee)} setup
          and {formatMonthly(chosen.price)} a month. You can change it below.
        </p>
      ) : null}

      {errors.form ? (
        <p role="alert" className="mb-6 rounded-2xl bg-[#f8e6dc] px-4 py-3 text-sm text-ink">
          {errors.form}
        </p>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium sm:col-span-2">
          Business
          <input
            className={fieldClass}
            name="business"
            autoComplete="organization"
            required
            aria-invalid={Boolean(errors.business)}
            aria-describedby={errors.business ? "business-error" : undefined}
          />
          {errors.business ? (
            <span id="business-error" className="mt-1 block text-sm text-[#9a3412]">
              {errors.business}
            </span>
          ) : null}
        </label>
        <label className="block text-sm font-medium">
          Email
          <input
            className={fieldClass}
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email ? (
            <span id="email-error" className="mt-1 block text-sm text-[#9a3412]">
              {errors.email}
            </span>
          ) : null}
        </label>
        <label className="block text-sm font-medium">
          Phone <span className="font-normal text-muted">(optional)</span>
          <input
            className={fieldClass}
            name="phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          {errors.phone ? (
            <span id="phone-error" className="mt-1 block text-sm text-[#9a3412]">
              {errors.phone}
            </span>
          ) : null}
        </label>
      </div>

      <fieldset className="mt-8">
        <legend className="text-sm font-medium">Tools you use</legend>
        <p className="mt-1 text-sm text-muted">
          Check what you already pay for. Add anything else in the line below.
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {toolOptions.map((tool) => (
            <label
              key={tool}
              className="flex items-center gap-2 rounded-xl border border-line bg-paper px-3 py-2 text-sm has-[:checked]:border-forest has-[:checked]:bg-moss"
            >
              <input type="checkbox" name="tool" value={tool} className="accent-forest" />
              {tool}
            </label>
          ))}
        </div>
        <label className="mt-3 block text-sm font-medium">
          Other tools
          <input
            className={fieldClass}
            name="toolsOther"
            placeholder="Practice software, a spreadsheet, a phone system"
            aria-invalid={Boolean(errors.tools)}
            aria-describedby={errors.tools ? "tools-error" : undefined}
          />
        </label>
        {errors.tools ? (
          <span id="tools-error" className="mt-1 block text-sm text-[#9a3412]">
            {errors.tools}
          </span>
        ) : null}
      </fieldset>

      <fieldset className="mt-8">
        <legend className="text-sm font-medium">Top 3 tasks to automate</legend>
        <p className="mt-1 text-sm text-muted">
          Name the repeatable computer work. One is enough. Three is better.
        </p>
        {(["task1", "task2", "task3"] as const).map((name, index) => (
          <label key={name} className="mt-3 block text-sm font-medium">
            Task {index + 1}
            <input
              className={fieldClass}
              name={name}
              defaultValue={initial?.[name] ?? ""}
              required={index === 0}
              aria-invalid={Boolean(errors.tasks) && index === 0}
              aria-describedby={errors.tasks && index === 0 ? "tasks-error" : undefined}
            />
          </label>
        ))}
        {errors.tasks ? (
          <span id="tasks-error" className="mt-1 block text-sm text-[#9a3412]">
            {errors.tasks}
          </span>
        ) : null}
      </fieldset>

      <label className="mt-8 block text-sm font-medium">
        Crew you are considering
        <select
          name="plan"
          defaultValue={chosen?.id ?? ""}
          className={fieldClass}
        >
          <option value="">Not sure yet</option>
          {plans.map((plan) => (
            <option key={plan.id} value={plan.id}>
              {plan.name} — {formatSetup(plan.setupFee)} setup + {formatMonthly(plan.price)}/mo, {plan.agents} agents
            </option>
          ))}
        </select>
      </label>

      <p className="mt-6 text-sm leading-6 text-muted">
        You see a suggested crew and price as soon as you send. {brand.name}{" "}
        replies by email with a written scope, and nothing is billed until you
        approve it. No sales call. We do not ask for tool passwords here.
      </p>

      <button
        type="submit"
        disabled={pending}
        className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-forest px-6 text-sm font-semibold text-paper hover:bg-forest-bright disabled:opacity-60"
      >
        {pending ? "Building your plan…" : "Get my crew plan"}
      </button>
    </form>
  );
}
