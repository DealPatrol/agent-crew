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

export function absoluteUrl(path = "/"): string {
  if (!path.startsWith("/")) return `${siteUrl}/${path}`;
  return `${siteUrl}${path}`;
}

export const brand = {
  name: "Agent Crew",
  owner: "Cole Collins",
  description:
    "Done-for-you AI agents for small businesses. Inbox, follow-up, CRM, invoices, reviews, and research — set up on your tools in 7 days.",
  hero: "Hire an AI team that does the busywork — set up for you in 7 days",
  setupDays: 7,
  contentUpdated: "2026-12-08",
  guarantee:
    "If your crew is not working inside your tools within 7 days of the kickoff call, the first month is free. The clock starts once we have the access we agreed on the call. If a tool cannot be connected, we say so before the clock starts.",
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
