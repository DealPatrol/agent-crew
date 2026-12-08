"use client";

import { useState, type FormEvent } from "react";

import { brand } from "@/config/brand";
import { formatMonthly, getPlan, plans } from "@/content/pricing";
import { toolOptions } from "@/content/tools";
import { payloadFromFormData, validateIntake } from "@/lib/intake";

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

export function IntakeForm({ initial }: { initial?: IntakeInitial }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(Boolean(initial?.submitted));
  const chosen = getPlan(initial?.plan);

  if (done) {
    return (
      <div role="status" className="rounded-3xl border border-line bg-card px-6 py-10 sm:px-8">
        <p className="text-xs font-semibold tracking-[0.16em] text-brass uppercase">
          Intake received
        </p>
        <h2 className="mt-3 font-serif text-3xl tracking-tight">We have it.</h2>
        <p className="mt-4 max-w-xl text-base leading-7 text-muted">
          The next step is a 15-minute call to confirm which roles fit and which
          tools we connect. If we need a detail before then, we will use the
          email or phone you sent. Nothing is billed from this form.
        </p>
        <button
          type="button"
          className="mt-6 text-sm font-semibold text-forest underline decoration-forest/30 underline-offset-4"
          onClick={() => setDone(false)}
        >
          Send another
        </button>
      </div>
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
      setDone(true);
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
          You are asking about the {chosen.name}, {formatMonthly(chosen.price)} a
          month. You can change it below.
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
          Phone
          <input
            className={fieldClass}
            name="phone"
            type="tel"
            autoComplete="tel"
            required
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
              {plan.name} — {formatMonthly(plan.price)}/mo, {plan.agents} agents
            </option>
          ))}
        </select>
      </label>

      <p className="mt-6 text-sm leading-6 text-muted">
        This form does not start a subscription. {brand.name} confirms scope on
        the call before anything is billed. We do not ask for tool passwords here.
      </p>

      <button
        type="submit"
        disabled={pending}
        className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-forest px-6 text-sm font-semibold text-paper hover:bg-forest-bright disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send the intake"}
      </button>
    </form>
  );
}
