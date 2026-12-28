# Agent Crew

Marketing and intake site for a done-for-you 3-agent AI office team: quote follow-up, invoice chasing, and a 7 AM owner brief. The product name lives in `src/config/brand.ts`.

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
| `/` | Home: office team, recovery calculator, approval gate, ROI sample, pricing, FAQ |
| `/recovery` | Unpaid invoice and open quote recovery calculator, then a link into intake |
| `/agents/[role]` | One page per office-team or crew role |
| `/industries/[industry]` | HVAC, plumbing, roofing, law firms, real estate, insurance, dental, accounting, cleaners, clinics, agencies, property managers |
| `/intake` | Intake form. Shows a crew plan on submit, posts to `/api/intake` |
| `/task-audit` | Hours and dollar estimate, then a link into intake |
| `/privacy` | Privacy notes |
| `/terms` | Service terms |
| `/sitemap.xml` | Generated sitemap |
| `/robots.txt` | Allows the site, blocks `/api/` |
| `/opengraph-image` | Social image (also used as the Twitter image) |

Role slugs: `quote-follow-up`, `invoice-chasing`, `owner-brief`, `inbox`, `follow-up`, `crm`, `collections`, `reviews`, `research`.

Industry slugs: `hvac`, `plumbing`, `roofing`, `law-firms`, `real-estate`, `insurance`, `dental`, `accounting`, `cleaners`, `clinics`, `agencies`, `property-managers`.

## Environment

Copy `.env.example`.

| Variable | Required | Effect |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical URLs, sitemap, and JSON-LD. Defaults to `https://agentcrew.example`. |
| `RESEND_API_KEY` | Yes, or `DATABASE_URL` | Sends each intake to `INTAKE_TO_EMAIL` with Resend. |
| `INTAKE_TO_EMAIL` | With the key | The inbox that receives leads. |
| `RESEND_FROM_EMAIL` | No | From address. Defaults to `Intake <onboarding@resend.dev>`, which only delivers to the Resend account address until a domain is verified. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Recommended | Public address shown to a visitor when delivery fails, as a prefilled email button. Also added to the JSON-LD. |
| `INTAKE_VISITOR_COPY` | No | Set to `1` (with a verified sender domain) to email the visitor a copy of their crew plan. |
| `DATABASE_URL` | Yes, or the Resend pair | Neon Postgres connection string. When set, intake rows are stored there. Locally, without it, rows go to `data/intake-submissions.json`. On Vercel the file is never used, because it does not persist. |

## How a lead reaches you

1. The visitor sends the intake and sees a suggested crew, price, and next steps at once (`src/lib/crew-plan.ts`).
2. `/api/intake` returns `delivered: true` only when Resend accepted the email or the database stored the row.
3. When `delivered` is false, the visitor is told plainly and offered a prefilled email to `NEXT_PUBLIC_CONTACT_EMAIL` and a copy button. The function log also says `[intake] NOT DELIVERED`.

With none of the delivery variables set on Vercel, leads only reach the function log, which Hobby keeps for one hour. Set at least `RESEND_API_KEY` and `INTAKE_TO_EMAIL`.

The site does not create Stripe products. Pricing is display only. There is no sales call in the flow: scope is agreed in writing by email.
