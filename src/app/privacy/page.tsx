import type { Metadata } from "next";

import { brand } from "@/config/brand";

export const metadata: Metadata = {
  title: "Privacy",
  description: `How ${brand.name} handles the business, tools, tasks, email, and phone you submit, and how a hired crew uses access you grant.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-8">
      <p className="text-xs font-semibold tracking-[0.16em] text-forest uppercase">
        Updated {brand.contentUpdated}
      </p>
      <h1 className="mt-3 font-serif text-5xl tracking-tight">Privacy</h1>
      <div className="mt-8 space-y-6 text-base leading-7 text-muted">
        <p>
          {brand.name} is a service run by {brand.owner}. This page says what
          the marketing site collects and how a hired crew is allowed to touch
          your tools. It is written in plain language. It is not a substitute
          for advice from your own lawyer.
        </p>
        <h2 className="font-serif text-2xl text-ink">The intake form</h2>
        <p>
          The form asks for your business name, the tools you use, up to three
          tasks, your email, and your phone. There is also a hidden field that
          people do not see. If that field is filled in, we treat the submission
          as spam and do not store it.
        </p>
        <p>
          If email delivery is configured, the submission is emailed to the
          operator. If a database URL is configured, it is stored in that
          Postgres database. Otherwise it is appended to a JSON file on the
          server and written to the server log. Use a database in production.
          The filesystem on a hosted deploy is not a durable store.
        </p>
        <h2 className="font-serif text-2xl text-ink">What we do not collect here</h2>
        <p>
          This marketing site does not run analytics cookies and does not ask
          for passwords to your tools. Tool access, if you hire a crew, is
          granted by your own admin inside the accounts you already use, and
          only for the workflows you approve in the written scope.
        </p>
        <h2 className="font-serif text-2xl text-ink">A hired crew</h2>
        <p>
          Work the crew does stays in your tools. We do not sell your data, and
          we do not use your inbox or customer list to train a public model.
          Customer messages are drafts until a person on your team sends them.
        </p>
        <h2 className="font-serif text-2xl text-ink">Sister brands</h2>
        <p>
          Front Porch Growth and BriefRoster are separate sites run by{" "}
          {brand.owner}. This page covers {brand.name} only. Follow their own
          privacy notices if you use them.
        </p>
        <h2 className="font-serif text-2xl text-ink">How to reach us</h2>
        <p>
          Use the intake form. That is the contact path for this site. Ask us
          to delete an intake submission and we will remove it from the email
          inbox we control and from the database or file where it was stored.
        </p>
      </div>
    </article>
  );
}
