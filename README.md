# Agent Crew

Marketing and intake site for a done-for-you AI crew that handles small-business computer work. The product name lives in `src/config/brand.ts`.

```bash
npm install
npm run dev
```

Lint and production build:

```bash
npm run lint
npm run build
```

## Routes

| Path | Purpose |
| --- | --- |
| `/` | Home: offer, crew, how it works, examples, guarantee, pricing, FAQ |
| `/agents/[role]` | One page per crew role |
| `/industries/[industry]` | HVAC, plumbing, roofing, law firms, real estate, insurance, dental, accounting |
| `/intake` | Intake form. Posts to `/api/intake` |
| `/task-audit` | Hours and dollar estimate, then a link into intake |
| `/privacy` | Privacy notes |
| `/terms` | Service terms |
| `/sitemap.xml` | Generated sitemap |
| `/robots.txt` | Allows the site, blocks `/api/` |
| `/opengraph-image` | Social image (also used as the Twitter image) |

Role slugs: `inbox`, `follow-up`, `crm`, `collections`, `reviews`, `research`.

Industry slugs: `hvac`, `plumbing`, `roofing`, `law-firms`, `real-estate`, `insurance`, `dental`, `accounting`.

## Environment

Copy `.env.example`.

| Variable | Required | Effect |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical URLs, sitemap, and JSON-LD. Defaults to `https://agentcrew.example`. |
| `RESEND_API_KEY` | No | When set, intake emails are sent with Resend. When unset, the submission is logged. |
| `RESEND_FROM_EMAIL` | No | From address. Defaults to `Intake <onboarding@resend.dev>`, which only delivers to the Resend account address until a domain is verified. |
| `INTAKE_TO_EMAIL` | No | Recipient. If this or the API key is missing, the submission is logged instead of emailed. |
| `DATABASE_URL` | No | Neon Postgres connection string. When set, intake rows are stored there. When unset, they are appended to `data/intake-submissions.json`. |

A valid intake always returns success to the visitor, including when email or storage is not configured. Invalid forms return field errors. The site does not create Stripe products. Pricing is display only.
