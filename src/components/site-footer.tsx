import Link from "next/link";

import { brand } from "@/config/brand";
import { agents } from "@/content/agents";
import { industries } from "@/content/industries";
import { Mark } from "@/components/mark";

export function SiteFooter() {
  return (
    <footer className="bg-canopy text-paper">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <Mark />
            <span className="font-serif text-xl">{brand.name}</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-paper/80">
            A 3-agent AI office team for collected invoices, closed quotes, and
            quiet mornings. Run by {brand.owner}.
          </p>
          <div className="mt-6">
            <p className="text-xs font-semibold tracking-[0.16em] text-brass-soft uppercase">
              Sister brands
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {brand.sisterBrands.map((sister) => (
                <li key={sister.name}>
                  {sister.href ? (
                    <a
                      href={sister.href}
                      className="underline decoration-white/30 underline-offset-4 hover:decoration-brass-soft"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {sister.name}
                    </a>
                  ) : (
                    <span>{sister.name}</span>
                  )}
                  <span className="text-paper/70"> — {sister.description}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-brass-soft uppercase">
            Office team and crew
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {agents.map((agent) => (
              <li key={agent.slug}>
                <Link
                  href={`/agents/${agent.slug}`}
                  className="text-paper/80 hover:text-paper"
                >
                  {agent.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-brass-soft uppercase">
            Industries
          </p>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
            {industries.map((industry) => (
              <li key={industry.slug}>
                <Link
                  href={`/industries/${industry.slug}`}
                  className="text-paper/80 hover:text-paper"
                >
                  {industry.name}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-6 space-y-2 text-sm">
            <li>
              <Link href="/recovery" className="hover:text-brass-soft">
                Recovery calculator
              </Link>
            </li>
            <li>
              <Link href="/task-audit" className="hover:text-brass-soft">
                Free task audit
              </Link>
            </li>
            <li>
              <Link href="/intake" className="hover:text-brass-soft">
                Intake
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-brass-soft">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-brass-soft">
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto w-full max-w-6xl px-5 py-4 text-xs text-paper/60 sm:px-8">
          © {brand.contentUpdated.slice(0, 4)} {brand.name}. Examples on this site
          are illustrations, not customer results.
        </p>
      </div>
    </footer>
  );
}
