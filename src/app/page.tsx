import Link from "next/link";
import type { Metadata } from "next";

import { brand, marketProof } from "@/config/brand";
import { agents } from "@/content/agents";
import { industries } from "@/content/industries";
import { formatMonthly, plans } from "@/content/pricing";
import { examples, steps } from "@/content/steps";
import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { homeJsonLd } from "@/lib/json-ld";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const problems = [
  {
    n: "01",
    title: "The morning is already gone",
    body: "The inbox filled up overnight. Estimates, a vendor who wants a date, a review you meant to answer. None of it is hard. Together it is the job.",
  },
  {
    n: "02",
    title: "Leads wait while you are on the work",
    body: "The form came in at 9. You saw it at 2. Someone else called them back. Follow-up is a race you are running with your hands full.",
  },
  {
    n: "03",
    title: "The books and the reputation slip",
    body: "Invoices go out and then sit. Happy customers never get asked. The CRM is a week behind because the notes live in someone's head.",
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
              Done for you · live in {brand.setupDays} days
            </p>
            <h1 className="mt-4 max-w-3xl font-serif text-[2.6rem] leading-[1.05] tracking-tight text-ink sm:text-6xl">
              {brand.hero}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
              {brand.name} is a hired team of AI agents that works inside the
              tools you already use. Inbox, follow-up, CRM, invoices, reviews,
              research, and the data entry in between. You approve anything that
              sends.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href="/intake">Start the intake</ButtonLink>
              <ButtonLink href="/#crew" variant="ghost">
                See the crew
              </ButtonLink>
            </div>
            <p className="mt-4 text-sm text-muted">
              Or{" "}
              <Link href="/task-audit" className="font-semibold text-forest underline decoration-forest/30 underline-offset-4">
                estimate the hours
              </Link>{" "}
              before you talk to anyone.
            </p>
          </div>

          <aside className="rounded-3xl border border-line bg-card p-6 shadow-[0_20px_50px_-32px_rgba(28,25,21,0.45)]">
            <p className="text-xs font-semibold tracking-[0.16em] text-brass uppercase">
              Crew roster
            </p>
            <ol className="mt-4 divide-y divide-line">
              {agents.slice(0, 4).map((agent, index) => (
                <li key={agent.slug} className="flex gap-4 py-3">
                  <span className="font-serif text-lg text-brass">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <Link href={`/agents/${agent.slug}`} className="font-medium hover:text-forest">
                      {agent.title}
                    </Link>
                    <p className="text-sm text-muted">{agent.tasks[0]?.title}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-muted">
              Six roles in all. You hire two, four, or the full crew.
            </p>
          </aside>
        </div>
      </section>

      <section id="problem" className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
          The problem
        </p>
        <h2 className="mt-3 max-w-2xl font-serif text-4xl tracking-tight sm:text-5xl">
          The busywork is not hard. It is constant.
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
            is the done-for-you version for a small business: we stand the crew
            up on your stack.
          </p>
        </div>
      </section>

      <section id="crew" className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
            The crew
          </p>
          <h2 className="mt-3 font-serif text-4xl tracking-tight sm:text-5xl">
            Six roles. You pick how many to hire.
          </h2>
          <p className="mt-4 text-base leading-7 text-muted">
            Each agent has a job title, a short list of tasks, and the tools it
            connects to. Starter is any two. Growth is any four. Full Crew is
            all six, plus one custom workflow.
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {agents.map((agent, index) => (
            <article
              key={agent.slug}
              className="flex h-full flex-col rounded-3xl border border-line bg-card p-6 motion-safe:transition-transform motion-safe:hover:-translate-y-0.5"
            >
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-serif text-lg text-brass">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="text-xs tracking-[0.14em] text-muted uppercase">Crew role</p>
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
              <p className="mt-5 text-xs leading-5 tracking-wide text-muted uppercase">
                {agent.tools.slice(0, 4).join(" · ")}
              </p>
              <Link
                href={`/agents/${agent.slug}`}
                className="mt-4 text-sm font-semibold text-forest"
              >
                Read the role
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section id="how" className="border-y border-line bg-card">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
            How it works
          </p>
          <h2 className="mt-3 max-w-2xl font-serif text-4xl tracking-tight sm:text-5xl">
            A short call, then the setup is on us.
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

      <section className="bg-canopy text-paper">
        <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
          <p className="font-serif text-3xl tracking-tight sm:text-4xl">
            Nothing goes to a customer until a person on your team approves it.
          </p>
        </div>
      </section>

      <section id="examples" className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
              Results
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
      </section>

      <section id="guarantee" className="border-y border-line">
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
            A monthly crew, not a software seat.
          </h2>
          <p className="mt-4 text-base leading-7 text-muted">
            Prices are display only, in US dollars. This site does not take
            payment. Pick a tier on the intake form and we confirm scope on the
            call before anything is billed.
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
                    Most teams
                  </span>
                ) : null}
              </div>
              <p className={`mt-2 text-sm ${plan.featured ? "text-paper/80" : "text-muted"}`}>
                {plan.blurb}
              </p>
              <p className="mt-6 font-serif text-5xl tracking-tight">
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

      <section className="border-t border-line">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
          <h2 className="font-serif text-3xl tracking-tight">Built around the trades and firms we already know</h2>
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
