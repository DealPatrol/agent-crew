import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { brand } from "@/config/brand";
import { agents, getAgent } from "@/content/agents";
import { getIndustry } from "@/content/industries";
import { CtaBand } from "@/components/cta-band";
import { Crumbs } from "@/components/crumbs";
import { JsonLd } from "@/components/json-ld";
import { agentJsonLd } from "@/lib/json-ld";

export function generateStaticParams() {
  return agents.map((agent) => ({ role: agent.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/agents/[role]">): Promise<Metadata> {
  const { role } = await params;
  const agent = getAgent(role);
  if (!agent) return { title: "Crew role" };
  const title = `AI ${agent.title} for small businesses`;
  const description = `${agent.strapline} A done-for-you AI ${agent.title} from ${brand.name}, set up on ${agent.tools.slice(0, 3).join(", ")}. Nothing sends until you approve it.`;
  return {
    title,
    description,
    alternates: { canonical: `/agents/${agent.slug}` },
    openGraph: { title, description, url: `/agents/${agent.slug}` },
    twitter: { title, description },
  };
}

export default async function AgentPage({ params }: PageProps<"/agents/[role]">) {
  const { role } = await params;
  const agent = getAgent(role);
  if (!agent) notFound();
  const related = agent.industries
    .map((slug) => getIndustry(slug))
    .filter((industry) => industry !== undefined);

  return (
    <>
      <JsonLd data={agentJsonLd(agent)} />
      <article className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <Crumbs
          items={[
            { href: "/", label: "Home" },
            { href: "/#crew", label: "Office team" },
            { label: agent.title },
          ]}
        />
        <p className="mt-8 text-xs font-semibold tracking-[0.18em] text-forest uppercase">
          Crew role
        </p>
        <h1 className="mt-3 max-w-3xl font-serif text-5xl tracking-tight sm:text-6xl">
          {agent.title}
        </h1>
        <p className="mt-4 max-w-2xl text-xl leading-8 text-muted">{agent.strapline}</p>
        <p className="mt-6 max-w-3xl text-base leading-7">{agent.summary}</p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(16rem,0.7fr)]">
          <div>
            <h2 className="font-serif text-3xl">The work</h2>
            <ul className="mt-6 space-y-5">
              {agent.tasks.map((task) => (
                <li key={task.title} className="border-t border-line pt-5">
                  <h3 className="text-lg font-medium">{task.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{task.detail}</p>
                </li>
              ))}
            </ul>

            <h2 className="mt-12 font-serif text-3xl">A day on the role</h2>
            <ol className="mt-6 space-y-4">
              {agent.day.map((item, index) => (
                <li key={item} className="flex gap-4">
                  <span className="font-serif text-xl text-brass">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="pt-1 text-sm leading-6 text-muted">{item}</p>
                </li>
              ))}
            </ol>
          </div>

          <aside className="h-fit rounded-3xl border border-line bg-card p-6 lg:sticky lg:top-24">
            <h2 className="text-sm font-semibold tracking-[0.14em] text-forest uppercase">
              Connects to
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {agent.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
            <h2 className="mt-8 text-sm font-semibold tracking-[0.14em] text-forest uppercase">
              Approval
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted">{agent.approval}</p>
          </aside>
        </div>

        {related.length > 0 ? (
          <div className="mt-14">
            <h2 className="font-serif text-3xl">Where this role shows up</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {related.map((industry) => (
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
          </div>
        ) : null}
      </article>
      <CtaBand
        title={`Hire the ${agent.title}.`}
        body="Name the task on the intake form. You see right away whether this role, or a pair of them, fits, and a written scope follows by email. No sales call."
      />
    </>
  );
}
