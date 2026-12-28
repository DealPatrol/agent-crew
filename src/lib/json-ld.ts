import { absoluteUrl, brand, contactEmail, siteUrl } from "@/config/brand";
import type { Agent } from "@/content/agents";
import { faqs } from "@/content/faq";
import type { Industry } from "@/content/industries";
import { plans } from "@/content/pricing";

function organization() {
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${siteUrl}/#organization`,
    name: brand.name,
    url: siteUrl,
    description: brand.description,
    image: absoluteUrl("/opengraph-image"),
    priceRange: `$${plans[0].setupFee}-$${plans[plans.length - 1].setupFee} setup + $${plans[0].price}-$${plans[plans.length - 1].price}/mo`,
    ...(contactEmail ? { email: contactEmail } : {}),
    founder: {
      "@type": "Person",
      name: brand.owner,
    },
  };
}

function offers() {
  return plans.map((plan) => ({
    "@type": "Offer",
    name: plan.name,
    price: plan.price.toFixed(2),
    priceCurrency: "USD",
    description: `${plan.blurb} ${plan.setupFee} setup, ${plan.price} per month.`,
    url: absoluteUrl(`/intake?plan=${plan.id}`),
  }));
}

export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization(),
      {
        "@type": "Service",
        "@id": `${siteUrl}/#service`,
        name: brand.name,
        serviceType: "Done-for-you 3-agent AI office team for high-admin businesses",
        description: brand.description,
        url: siteUrl,
        provider: { "@id": `${siteUrl}/#organization` },
        offers: offers(),
        potentialAction: {
          "@type": "Action",
          name: "Get a crew plan",
          target: absoluteUrl("/intake"),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        url: absoluteUrl("/#faq"),
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

export function agentJsonLd(agent: Agent) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization(),
      {
        "@type": "Service",
        name: `${agent.title} — ${brand.name}`,
        serviceType: agent.title,
        description: agent.summary,
        url: absoluteUrl(`/agents/${agent.slug}`),
        provider: { "@id": `${siteUrl}/#organization` },
        offers: offers(),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: agent.title,
            item: absoluteUrl(`/agents/${agent.slug}`),
          },
        ],
      },
    ],
  };
}

export function industryJsonLd(industry: Industry) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization(),
      {
        "@type": "Service",
        name: `${brand.name} for ${industry.name}`,
        serviceType: `AI crew for ${industry.name}`,
        description: industry.summary,
        url: absoluteUrl(`/industries/${industry.slug}`),
        provider: { "@id": `${siteUrl}/#organization` },
        offers: offers(),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: industry.name,
            item: absoluteUrl(`/industries/${industry.slug}`),
          },
        ],
      },
    ],
  };
}
