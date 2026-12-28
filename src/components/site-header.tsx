import Link from "next/link";

import { brand } from "@/config/brand";
import { industries } from "@/content/industries";
import { ButtonLink } from "@/components/button-link";
import { DetailsMenu } from "@/components/details-menu";
import { Mark } from "@/components/mark";

const links = [
  { href: "/#crew", label: "Office team" },
  { href: "/recovery", label: "Recovery" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/task-audit", label: "Task audit" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <Mark />
          <span className="font-serif text-xl tracking-tight">{brand.name}</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
          <DetailsMenu
            className="relative"
            summary="Industries"
            summaryClassName="cursor-pointer text-sm text-muted hover:text-ink"
            panelClassName="absolute right-0 z-20 mt-3 w-64 rounded-2xl border border-line bg-card p-2 shadow-lg"
          >
            {industries.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="block rounded-xl px-3 py-2 text-sm hover:bg-moss"
              >
                {industry.name}
              </Link>
            ))}
          </DetailsMenu>
          <ButtonLink href="/intake?plan=starter">Get the office team</ButtonLink>
        </nav>

        <DetailsMenu
          className="relative md:hidden"
          summary="Menu"
          summaryClassName="cursor-pointer rounded-full border border-line bg-card px-3 py-2 text-sm font-semibold"
          panelClassName="absolute right-0 z-20 mt-3 w-72 rounded-2xl border border-line bg-card p-3 shadow-lg"
        >
          <div className="flex flex-col">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-xl px-3 py-2 text-sm hover:bg-moss"
              >
                {link.label}
              </Link>
            ))}
            <p className="px-3 pt-3 pb-1 text-xs font-semibold tracking-[0.14em] text-brass uppercase">
              Industries
            </p>
            {industries.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="rounded-xl px-3 py-2 text-sm hover:bg-moss"
              >
                {industry.name}
              </Link>
            ))}
            <div className="px-3 pt-3">
              <ButtonLink href="/intake?plan=starter" className="w-full">
                Get the office team
              </ButtonLink>
            </div>
          </div>
        </DetailsMenu>
      </div>
    </header>
  );
}
