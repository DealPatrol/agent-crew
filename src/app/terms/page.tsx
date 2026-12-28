import type { Metadata } from "next";

import { brand } from "@/config/brand";
import { formatMonthly, formatSetup, plans } from "@/content/pricing";

export const metadata: Metadata = {
  title: "Terms",
  description: `Terms for hiring ${brand.name}: setup, the 7-day guarantee, approval before anything sends, month-to-month billing, and what the examples on the site are.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-8">
      <p className="text-xs font-semibold tracking-[0.16em] text-forest uppercase">
        Updated {brand.contentUpdated}
      </p>
      <h1 className="mt-3 font-serif text-5xl tracking-tight">Terms</h1>
      <div className="mt-8 space-y-6 text-base leading-7 text-muted">
        <p>
          These terms cover {brand.name}, a done-for-you service run by{" "}
          {brand.owner}. They are plain language for owners deciding whether to
          send an intake. They are not a substitute for a contract your lawyer
          reviews, and the written scope we agree by email controls if it
          conflicts with this page.
        </p>
        <h2 className="font-serif text-2xl text-ink">The service</h2>
        <p>
          We configure a 3-agent AI office team to do repeatable computer work
          inside tools you already use: quote follow-up, invoice chasing, and a
          7 AM owner brief. Office Team Plus adds inbox and CRM. Full Crew adds
          reviews and research, plus one custom workflow scoped in writing.
        </p>
        <h2 className="font-serif text-2xl text-ink">Setup and the guarantee</h2>
        <p>{brand.guarantee}</p>
        <h2 className="font-serif text-2xl text-ink">Approval</h2>
        <p>
          Nothing sends money, signs a contract, or messages a customer in a
          new way until the owner approves the template or the action. Emails,
          texts, review replies, social posts, and invoice reminders are drafts
          until a person on your team sends them. Writes inside a tool you
          already use happen only in the fields you approve, and you can turn
          them off. You remain responsible for what you approve.
        </p>
        <h2 className="font-serif text-2xl text-ink">What we will not do</h2>
        <p>
          The crew does not provide legal advice, tax positions, medical or
          dental decisions, engineering sign-off, insurance coverage opinions,
          or field diagnoses. If a task needs a licensed professional&apos;s
          judgment, we decline it.
        </p>
        <h2 className="font-serif text-2xl text-ink">Fees</h2>
        <p>
          Display prices are {plans.map((plan) => `${plan.name} ${formatSetup(plan.setupFee)} setup and ${formatMonthly(plan.price)} per month`).join(", ")}
          . This website does not take payment and does not start a
          subscription. Scope and billing are confirmed in writing before anything is billed. After
          setup, the service is month to month. Cancel before the next billing date and
          you are not billed again. There is no annual contract.
        </p>
        <h2 className="font-serif text-2xl text-ink">Examples on the site</h2>
        <p>
          Stories labeled as examples are illustrations of the kind of work a
          crew does. They are not customer results, testimonials, or promises
          about your hours or revenue.
        </p>
        <h2 className="font-serif text-2xl text-ink">Market figures</h2>
        <p>
          Figures cited from TrustMRR or any other third party belong to that
          third party. They are not {brand.name} results.
        </p>
        <h2 className="font-serif text-2xl text-ink">Your tools</h2>
        <p>
          You keep your accounts. You grant the access the workflow needs and
          you can revoke it. We do not ask for passwords on the public intake
          form.
        </p>
      </div>
    </article>
  );
}
