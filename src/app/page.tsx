import Link from "next/link";
import type { Metadata } from "next";

import { brand, marketProof } from "@/config/brand";
import { crewRoles, officeTeam } from "@/content/agents";
import { industries } from "@/content/industries";
import { formatMonthly, formatSetup, plans } from "@/content/pricing";
import { examples, steps } from "@/content/steps";
import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { RecoveryCalculator } from "@/components/recovery-calculator";
import { RoiReportPreview } from "@/components/roi-report-preview";
import { homeJsonLd } from "@/lib/json-ld";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const problems = [
  {
    n: "01",
    title: "Quotes go quiet",
    body: "The estimate went out on Tuesday. Nobody followed up on Thursday. The customer meant to reply, then the week got away from them.",
  },
  {
    n: "02",
    title: "Invoices sit unpaid",
    body: "The work is done. The invoice went out. The reminder never did, because nobody wants to write the awkward email.",
  },
  {
    n: "03",
    title: "The morning is already gone",
    body: "Today's jobs, overdue invoices, and items waiting on you live in three tools. The first hour is a scavenger hunt.",
  },
];

const approvalGates = [
  {
    title: "Money",
    body: "The crew never sends money, takes a card, changes an amount, or adds a fee. Payment stays in the invoicing tool you already use.",
  },
  {
    title: "Contracts",
    body: "Nothing is signed. Quotes, change orders, and agreements stay with the owner. The crew can draft a follow-up. It cannot accept a deal.",
  },
  {
    title: "Customer messages",
    body: "A new way of messaging a customer waits until the owner approves the template. After that, drafts still wait for a person unless you later approve that exact template in writing.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <section className="border-b border-line">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)] lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
              3-agent AI office team · live in {brand.setupDays} days · no sales call
            </p>
            <h1 className="mt-4 max-w-3xl font-serif text-[2.6rem] leading-[1.05] tracking-tight text-ink sm:text-6xl">
              {brand.hero}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
              The offer is the invoices that get paid, the quotes that get a
              second touch, and a morning that starts with a short list. {brand.name}{" "}
              sets up that office team for contractors,
              cleaners, clinics, agencies, and property managers, inside the
              tools you already use. You approve anything that sends.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href="/recovery">See my cash estimate</ButtonLink>
              <ButtonLink href="/intake?plan=starter" variant="ghost">
                Get the office team
              </ButtonLink>
            </div>
            <p className="mt-4 text-sm text-muted">
              Setup from {formatSetup(plans[0].setupFee)}, then{" "}
              {formatMonthly(plans[0].price)}/mo. Written scope by email.
            </p>
          </div>

          <aside className="rounded-3xl border border-line bg-card p-6 shadow-[0_20px_50px_-32px_rgba(28,25,21,0.45)]">
            <p className="text-xs font-semibold tracking-[0.16em] text-brass uppercase">
              The office team
            </p>
            <ol className="mt-4 divide-y divide-line">
              {officeTeam.map((agent, index) => (
                <li key={agent.slug} className="flex gap-4 py-3">
                  <span className="font-serif text-lg text-brass">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <Link href={`/agents/${agent.slug}`} className="font-medium hover:text-forest">
                      {agent.title}
                    </Link>
                    <p className="text-sm text-muted">{agent.strapline}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-muted">
              Three roles. Inbox, CRM, reviews, and research can be added.
            </p>
          </aside>
        </div>
      </section>

      <section id="problem" className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
          The problem
        </p>
        <h2 className="mt-3 max-w-2xl font-serif text-4xl tracking-tight sm:text-5xl">
          The cash is already earned. The follow-up is what slips.
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {problems.map((problem) => (
            <article key={problem.n} className="rounded-3xl border border-line bg-card p-6">
              <p className="font-serif text-2xl text-brass">{problem.n}</p>
              <h3 className="mt-4 text-xl font-medium">{problem.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{problem.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="recovery" className="border-y border-line bg-moss/40">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
            Your numbers first
          </p>
          <h2 className="mt-3 max-w-3xl font-serif text-4xl tracking-tight sm:text-5xl">
            Unpaid Invoice & Open Quote Recovery Calculator
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
            Put in what is unpaid and what is still out as a quote. The result
            is an estimated monthly cash figure, clearly labeled as an estimate,
            so the conversation starts with your numbers.
          </p>
          <div className="mt-10">
            <RecoveryCalculator compact />
          </div>
        </div>
      </section>

      <section id="crew" className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
            The 3-agent AI office team
          </p>
          <h2 className="mt-3 font-serif text-4xl tracking-tight sm:text-5xl">
            Quote follow-up. Invoice chasing. A 7 AM brief.
          </h2>
          <p className="mt-4 text-base leading-7 text-muted">
            One reusable office team for high-admin businesses. Each agent has a
            job title, a cadence, and a short list of tasks. You can add inbox,
            CRM, reviews, and research when the office team is running.
          </p>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {officeTeam.map((agent, index) => (
            <article
              key={agent.slug}
              className="flex h-full flex-col rounded-3xl border border-line bg-card p-6 motion-safe:transition-transform motion-safe:hover:-translate-y-0.5"
            >
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-serif text-lg text-brass">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="text-xs tracking-[0.14em] text-muted uppercase">Office team</p>
              </div>
              <h3 className="mt-3 font-serif text-3xl tracking-tight">
                <Link href={`/agents/${agent.slug}`} className="hover:text-forest">
                  {agent.title}
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">{agent.strapline}</p>
              <ul className="mt-5 space-y-2 text-sm">
                {agent.tasks.slice(0, 3).map((task) => (
                  <li key={task.title} className="flex gap-2">
                    <span aria-hidden="true" className="text-forest">
                      ·
                    </span>
                    <span>{task.title}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={`/agents/${agent.slug}`}
                className="mt-4 text-sm font-semibold text-forest"
              >
                Read the role
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-14">
          <h3 className="font-serif text-3xl tracking-tight">Add the rest of the crew</h3>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            These roles stay on the site. Office Team Plus adds inbox and CRM.
            Full Crew adds reviews and research, plus one custom workflow.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {crewRoles.map((agent) => (
              <article key={agent.slug} className="rounded-3xl border border-line bg-card p-5">
                <h4 className="font-serif text-2xl tracking-tight">
                  <Link href={`/agents/${agent.slug}`} className="hover:text-forest">
                    {agent.title}
                  </Link>
                </h4>
                <p className="mt-2 text-sm leading-6 text-muted">{agent.strapline}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="approval" className="border-y border-line bg-canopy text-paper">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <p className="text-xs font-semibold tracking-[0.18em] text-brass-soft uppercase">
            Human approval gate
          </p>
          <h2 className="mt-3 max-w-3xl font-serif text-4xl tracking-tight sm:text-5xl">
            Nothing sends money, signs a contract, or messages a customer in a
            new way until you approve it.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-paper/80">
            The owner approves the template or the action first. That gate is
            part of the offer.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {approvalGates.map((gate) => (
              <article key={gate.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <h3 className="font-serif text-2xl">{gate.title}</h3>
                <p className="mt-3 text-sm leading-6 text-paper/80">{gate.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="bg-card">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
            How it works
          </p>
          <h2 className="mt-3 max-w-2xl font-serif text-4xl tracking-tight sm:text-5xl">
            Your numbers. Approved templates. A monthly report.
          </h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((step) => (
              <li key={step.n} className="rounded-3xl border border-line bg-paper p-6">
                <p className="font-serif text-3xl text-brass">{step.n}</p>
                <h3 className="mt-4 text-xl font-medium">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="roi" className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
            Retention
          </p>
          <h2 className="mt-3 font-serif text-4xl tracking-tight sm:text-5xl">
            A 1-page monthly ROI report
          </h2>
          <p className="mt-4 text-base leading-7 text-muted">
            Clients stay when they can see the month: tasks completed, hours
            saved, and money collected. Below is a sample of that page, labeled
            as a sample.
          </p>
        </div>
        <div className="mt-10">
          <RoiReportPreview />
        </div>
      </section>

      <section id="examples" className="border-y border-line">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
                Examples
              </p>
              <h2 className="mt-3 font-serif text-4xl tracking-tight sm:text-5xl">
                What the work looks like
              </h2>
            </div>
            <p className="rounded-full border border-brass/40 bg-[#f8efd8] px-3 py-1 text-xs font-semibold tracking-wide text-brass uppercase">
              Examples, not case studies
            </p>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {examples.map((example) => (
              <article key={example.title} className="rounded-3xl border border-line bg-card p-6">
                <p className="text-xs font-semibold tracking-[0.14em] text-brass uppercase">
                  Example
                </p>
                <p className="mt-3 text-sm text-muted">{example.setting}</p>
                <h3 className="mt-2 font-serif text-2xl tracking-tight">{example.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{example.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="guarantee" className="border-b border-line">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-[16rem_minmax(0,1fr)]">
          <p className="font-serif text-5xl tracking-tight text-forest">
            {brand.setupDays} days
          </p>
          <div>
            <h2 className="font-serif text-4xl tracking-tight">The guarantee</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted">{brand.guarantee}</p>
            <p className="mt-4 text-sm text-muted">
              After that, it is month to month. Cancel anytime.
            </p>
          </div>
        </div>
      </section>

      <section id="pricing" className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
            Pricing
          </p>
          <h2 className="mt-3 font-serif text-4xl tracking-tight sm:text-5xl">
            A setup fee, then a monthly retainer.
          </h2>
          <p className="mt-4 text-base leading-7 text-muted">
            Setup is {formatSetup(plans[0].setupFee)} to {formatSetup(plans[2].setupFee)}.
            The retainer is {formatMonthly(plans[0].price)} to{" "}
            {formatMonthly(plans[2].price)} a month. Prices are display only, in
            US dollars. This site does not take payment. Pick a tier on the
            intake form and we confirm scope in writing before anything is billed.
          </p>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.id}
              className={
                plan.featured
                  ? "flex flex-col rounded-3xl bg-forest p-6 text-paper"
                  : "flex flex-col rounded-3xl border border-line bg-card p-6"
              }
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-serif text-2xl">{plan.name}</h3>
                {plan.featured ? (
                  <span className="rounded-full bg-brass-soft px-2 py-1 text-[11px] font-semibold tracking-wide text-ink uppercase">
                    Core offer
                  </span>
                ) : null}
              </div>
              <p className={`mt-2 text-sm ${plan.featured ? "text-paper/80" : "text-muted"}`}>
                {plan.blurb}
              </p>
              <p className="mt-6 font-serif text-4xl tracking-tight">
                {formatSetup(plan.setupFee)}
                <span className="ml-1 font-sans text-base font-medium">setup</span>
              </p>
              <p className="mt-2 font-serif text-4xl tracking-tight">
                {formatMonthly(plan.price)}
                <span className="ml-1 font-sans text-base font-medium">/mo</span>
              </p>
              <p className={`mt-1 text-sm ${plan.featured ? "text-paper/75" : "text-muted"}`}>
                {plan.agents} agents
              </p>
              <ul className="mt-6 space-y-2 text-sm">
                {plan.includes.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true">{plan.featured ? "–" : "·"}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ButtonLink
                  href={`/intake?plan=${plan.id}`}
                  variant={plan.featured ? "brass" : "solid"}
                  className="w-full"
                >
                  Choose {plan.name}
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-moss/50">
        <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
            Why a service, not another login
          </p>
          <p className="mt-4 max-w-3xl text-lg leading-8">
            <a
              href={marketProof.href}
              className="font-semibold underline decoration-forest/30 underline-offset-4"
              target="_blank"
              rel="noreferrer"
            >
              {marketProof.name}
            </a>{" "}
            is listed on {marketProof.source} at about {marketProof.mrr} in
            monthly recurring revenue and {marketProof.subscriptions} subscriptions
            ({marketProof.asOf}). Those are their figures, not ours. People
            already pay every month for agents that do computer work. {brand.name}{" "}
            is the done-for-you version for a high-admin business: we stand the
            office team up on your stack.
          </p>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
          <h2 className="font-serif text-3xl tracking-tight">
            Built for high-admin businesses
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            Contractors, cleaners, clinics, agencies, and property managers,
            plus the trades and firms already on this site.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {industries.map((industry) => (
              <li key={industry.slug}>
                <Link
                  href={`/industries/${industry.slug}`}
                  className="inline-flex rounded-full border border-line bg-card px-4 py-2 text-sm hover:border-forest"
                >
                  {industry.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">
            {brand.owner} also runs Front Porch Growth for local trades and
            BriefRoster for law firms. The crew here is the back office those
            businesses still do by hand.
          </p>
        </div>
      </section>

      <section id="faq" className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <h2 className="font-serif text-4xl tracking-tight">Questions worth asking first</h2>
        <div className="mt-8">
          <FaqList />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
