/**
 * Product name and public facts live here so a rename is one file.
 * Pages and components read `brand.name` instead of hard-coding it.
 */
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(
  /\/$/,
  "",
);

export const siteUrl =
  configuredSiteUrl && /^https?:\/\//i.test(configuredSiteUrl)
    ? configuredSiteUrl
    : "https://agentcrew.example";

/**
 * Public reply-to address shown to visitors, for example when the intake could
 * not be delivered automatically. Set NEXT_PUBLIC_CONTACT_EMAIL in Vercel.
 * Null when unset, so the site never shows a made-up address.
 */
const configuredContact = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ?? "";
export const contactEmail: string | null = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
  configuredContact,
)
  ? configuredContact
  : null;

export function absoluteUrl(path = "/"): string {
  if (!path.startsWith("/")) return `${siteUrl}/${path}`;
  return `${siteUrl}${path}`;
}

export const brand = {
  name: "Agent Crew",
  owner: "Cole Collins",
  description:
    "A 3-agent AI office team for high-admin businesses. Quote follow-up, invoice chasing, and a 7 AM owner brief — set up on your tools in 7 days. You approve anything that sends.",
  hero: "Collected invoices, closed quotes, and quiet mornings",
  setupDays: 7,
  contentUpdated: "2026-12-28",
  guarantee:
    "If your crew is not working inside your tools within 7 days of kickoff, the first month is free. The clock starts once we have the access we agreed in writing. If a tool cannot be connected, we say so before the clock starts.",
  sisterBrands: [
    {
      name: "Front Porch Growth",
      href: "https://frontporchgrowth.com",
      description: "AI receptionist for local trades",
    },
    {
      name: "BriefRoster",
      href: null,
      description: "AI agent employees for law firms",
    },
  ],
} as const;

export const marketProof = {
  name: "MausBot",
  href: "https://trustmrr.com/startup/mausbot",
  mrr: "$25.3k",
  subscriptions: "708",
  source: "TrustMRR",
  asOf: "December 2026",
} as const;
