import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { brand } from "@/config/brand";
import { getAgent } from "@/content/agents";
import { getIndustry, industries } from "@/content/industries";
import { CtaBand } from "@/components/cta-band";
import { Crumbs } from "@/components/crumbs";
import { JsonLd } from "@/components/json-ld";
import { industryJsonLd } from "@/lib/json-ld";

const audience: Record<string, string> = {
  hvac: "HVAC companies",
  plumbing: "plumbing companies",
  roofing: "roofing companies",
  "law-firms": "law firms",
  "real-estate": "real estate teams",
  insurance: "insurance agencies",
  dental: "dental offices",
  accounting: "accounting firms",
  cleaners: "cleaning companies",
  clinics: "clinics",
  agencies: "agencies",
  "property-managers": "property managers",
};

export function generateStaticParams() {
  return industries.map((industry) => ({ industry: industry.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/industries/[industry]">): Promise<Metadata> {
  const { industry: slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return { title: "Industry" };
  const title = `AI back-office agents for ${audience[industry.slug] ?? industry.name}`;
  const description = `${industry.strapline} Done-for-you AI back office from ${brand.name}, set up on ${industry.tools.slice(0, 3).join(", ")}.`;
  return {
    title,
    description,
    alternates: { canonical: `/industries/${industry.slug}` },
    openGraph: { title, description, url: `/industries/${industry.slug}` },
    twitter: { title, description },
  };
}

export default async function IndustryPage({
  params,
}: PageProps<"/industries/[industry]">) {
  const { industry: slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  return (
    <>
      <JsonLd data={industryJsonLd(industry)} />
      <article className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <Crumbs
          items={[
            { href: "/", label: "Home" },
            { label: industry.name },
          ]}
        />
        <p className="mt-8 text-xs font-semibold tracking-[0.18em] text-forest uppercase">
          Industry
        </p>
        <h1 className="mt-3 max-w-3xl font-serif text-5xl tracking-tight sm:text-6xl">
          {brand.name} for {industry.name}
        </h1>
        <p className="mt-4 max-w-2xl text-xl leading-8 text-muted">{industry.strapline}</p>
        <p className="mt-6 max-w-3xl text-base leading-7">{industry.summary}</p>

        <h2 className="mt-12 font-serif text-3xl">The tasks, tailored</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {industry.tasks.map((task) => {
            const agent = getAgent(task.agent);
            return (
              <li key={task.title} className="rounded-3xl border border-line bg-card p-5">
                <h3 className="text-lg font-medium">{task.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{task.detail}</p>
                {agent ? (
                  <Link
                    href={`/agents/${agent.slug}`}
                    className="mt-4 inline-block text-sm font-semibold text-forest"
                  >
                    {agent.title}
                  </Link>
                ) : null}
              </li>
            );
          })}
        </ul>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <section className="rounded-3xl border border-line p-6">
            <h2 className="font-serif text-2xl">Tools offices like this already use</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {industry.tools.map((tool) => (
                <li
                  key={tool}
                  className="rounded-full bg-moss px-3 py-1 text-sm text-forest"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </section>
          <section className="rounded-3xl bg-canopy p-6 text-paper">
            <h2 className="font-serif text-2xl">What the crew will not do</h2>
            <p className="mt-3 text-sm leading-6 text-paper/80">{industry.boundary}</p>
          </section>
        </div>

        <p className="mt-10 text-sm text-muted">
          Other offices:{" "}
          {industries
            .filter((item) => item.slug !== industry.slug)
            .map((item, index, list) => (
              <span key={item.slug}>
                <Link href={`/industries/${item.slug}`} className="text-forest underline decoration-forest/30 underline-offset-4">
                  {item.name}
                </Link>
                {index < list.length - 1 ? ", " : ""}
              </span>
            ))}
          .
        </p>
      </article>
      <CtaBand
        title={`Scope a crew for ${industry.name}.`}
        body="Name the tools and the top three jobs on the intake form. You see which roles take them and the monthly price right away, then a written scope by email."
      />
    </>
  );
}
