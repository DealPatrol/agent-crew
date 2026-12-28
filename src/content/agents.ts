export const officeTeam = [
  {
    slug: "quote-follow-up",
    title: "Quote Follow-Up Agent",
    strapline: "Follows up on every open quote 2 days after it is sent.",
    summary:
      "Open quotes go quiet because the owner is on the job, not because the customer said no. Two days after a quote is sent, this agent drafts a short check-in that names the job and the amount. Booked work, declined work, and anyone who asked for space are left alone. You approve the template once, then approve each send until you say otherwise.",
    tasks: [
      {
        title: "The 2-day check-in",
        detail:
          "Every quote still open two days after it went out gets a draft follow-up, with the job, the amount, and the date it was sent.",
      },
      {
        title: "A list, not a pile",
        detail:
          "Open quotes are lined up by age and amount so you can see which ones need a call instead of another email.",
      },
      {
        title: "Stop rules",
        detail:
          "A reply, a booked job, a declined quote, or a request to wait ends the sequence. Nobody is nudged after they have answered.",
      },
      {
        title: "Questions that need you",
        detail:
          "Price changes, scope questions, and anything that sounds like a negotiation are flagged. The agent does not rewrite the quote.",
      },
    ],
    tools: ["Gmail", "Outlook", "Jobber", "Housecall Pro", "HubSpot", "QuickBooks"],
    day: [
      "Quotes sent two days ago are matched against replies and booked jobs.",
      "Follow-up drafts sit in the queue for the person who owns sales.",
      "Quotes that asked a real question are at the top of the morning brief.",
    ],
    approval:
      "The first template waits for the owner. After that, each follow-up stays a draft until a person sends it, unless you later approve that exact template in writing. The agent never changes a price and never signs a quote.",
    industries: [
      "hvac",
      "plumbing",
      "roofing",
      "cleaners",
      "clinics",
      "agencies",
      "property-managers",
      "real-estate",
      "insurance",
      "dental",
    ],
  },
  {
    slug: "invoice-chasing",
    title: "Invoice Chasing Agent",
    strapline: "Sends polite reminders on unpaid invoices every 7 days.",
    summary:
      "Money sits because nobody wants to write the awkward email. Every 7 days, unpaid invoices get a polite reminder draft with the invoice number and the balance. Disputes, promises to pay, and anything that looks like a collections threat are flagged for a person. Amounts stay as they are in your books.",
    tasks: [
      {
        title: "The 7-day reminder",
        detail:
          "Unpaid invoices get a polite draft every 7 days, with the invoice number, the balance, and how to pay through the tool you already use.",
      },
      {
        title: "Aging, grouped",
        detail:
          "What is current, what is a week late, and what has sat longer are listed so the owner sees the cash, not a spreadsheet hunt.",
      },
      {
        title: "Disputes and promises",
        detail:
          "If a customer says the bill is wrong or names a date they will pay, reminders pause and a person decides.",
      },
      {
        title: "Nothing creative with money",
        detail:
          "The agent does not take a card, change an amount, add a fee, or threaten anyone. Payment stays in your invoicing tool.",
      },
    ],
    tools: ["QuickBooks", "Xero", "FreshBooks", "Jobber", "Gmail", "Outlook"],
    day: [
      "Unpaid invoices that hit the 7-day mark are matched to the reminder schedule.",
      "Drafts wait for the person who owns billing.",
      "Promised payments and disputes are named in the morning brief.",
    ],
    approval:
      "The reminder template waits for the owner before the first send. After that, reminders stay drafts until a person sends them, unless you later approve that exact template in writing. The agent never collects a payment and never changes what the customer owes.",
    industries: [
      "hvac",
      "plumbing",
      "roofing",
      "cleaners",
      "clinics",
      "agencies",
      "property-managers",
      "law-firms",
      "dental",
      "accounting",
    ],
  },
  {
    slug: "owner-brief",
    title: "7 AM Daily Owner Brief Agent",
    strapline: "A morning summary of today's jobs, overdue invoices, and items waiting on you.",
    summary:
      "The morning should start with a short list, not a scavenger hunt. At 7 AM the brief names today's jobs, overdue invoices, open quotes, and anything waiting on the owner. It is a read for you. It does not message customers.",
    tasks: [
      {
        title: "Today's jobs",
        detail:
          "The day's booked work, with the address or the client, pulled from the calendar or job system you already use.",
      },
      {
        title: "Overdue invoices",
        detail:
          "Unpaid invoices, the balance, and whether a reminder is waiting on approval.",
      },
      {
        title: "Waiting on the owner",
        detail:
          "Quote questions, disputes, and drafts that need a yes before anything leaves the building.",
      },
      {
        title: "A quiet morning",
        detail:
          "If nothing needs you, the brief says so in one line. It does not invent work to look busy.",
      },
    ],
    tools: ["Gmail", "Outlook", "Google Calendar", "Jobber", "QuickBooks", "Slack"],
    day: [
      "Overnight jobs, invoices, and quote replies are gathered before 7 AM.",
      "The brief lands where you asked: email, or the channel you already read.",
      "Anything that needs a decision is listed first, with the draft attached.",
    ],
    approval:
      "The brief is for the owner. It does not email customers. Any customer message named in the brief still waits at the approval gate.",
    industries: [
      "hvac",
      "plumbing",
      "roofing",
      "cleaners",
      "clinics",
      "agencies",
      "property-managers",
      "law-firms",
      "real-estate",
      "insurance",
      "dental",
      "accounting",
    ],
  },
] as const;

export const crewRoles = [
  {
    slug: "inbox",
    title: "Inbox Coordinator",
    strapline: "Sorts the mail, drafts the replies, and flags what only you should see.",
    summary:
      "The Inbox Coordinator works the shared mailbox the way a sharp office lead would on a quiet morning. Overnight mail is split into urgent, waiting on you, and already handled. Reply drafts sit there for a person to approve. Payroll, legal threats, and anything that smells like a dispute are pulled out and left alone.",
    tasks: [
      {
        title: "Morning sort",
        detail:
          "New mail is grouped into urgent, waiting on you, and handled, with a short reason on each thread.",
      },
      {
        title: "Reply drafts",
        detail:
          "Routine answers are written in your voice and left as drafts. A person sends them.",
      },
      {
        title: "Escalations",
        detail:
          "Angry customers, vendors who want a payment promise, and anything legal are flagged and not drafted past a holding line.",
      },
      {
        title: "A digest, not a pile",
        detail:
          "You get a short list of what changed overnight, so the inbox is no longer the first hour of the day.",
      },
    ],
    tools: ["Gmail", "Outlook", "Microsoft 365"],
    day: [
      "Overnight mail is read and labeled before the office opens.",
      "Draft replies are waiting in the thread, addressed to the right person, with the question they actually asked.",
      "The morning digest names the three threads that need a human before noon.",
    ],
    approval:
      "No email sends until someone on your team sends it. The coordinator can label, draft, and summarize. Send stays with you.",
    industries: ["hvac", "plumbing", "roofing", "law-firms", "insurance", "accounting"],
  },
  {
    slug: "follow-up",
    title: "Lead Follow-up Specialist",
    strapline: "Same-day drafts for new leads, quiet estimates, and missed calls.",
    summary:
      "Speed-to-lead is a race most small teams lose because they are on a job. The Follow-up Specialist prepares the first reply the day the lead arrives, then keeps a list of estimates that have gone quiet. Appointment reminders are drafted, not fired. You still decide the tone and the send.",
    tasks: [
      {
        title: "First response drafts",
        detail:
          "Web forms, missed calls, and new emails get a draft the same day, with the job type and the contact pulled out of the message.",
      },
      {
        title: "Quiet estimates",
        detail:
          "Proposals with no reply after the window you set are listed, with a short nudge drafted. The office team's Quote Follow-Up Agent uses a 2-day window unless you set another.",
      },
      {
        title: "Reminders",
        detail:
          "Appointment and no-show notes are prepared for the person who owns the calendar.",
      },
      {
        title: "A clean handoff",
        detail:
          "Each lead is summarized so the CRM Steward can log it without rereading the thread.",
      },
    ],
    tools: ["Gmail", "HubSpot", "GoHighLevel", "Jobber", "CallRail", "Calendly"],
    day: [
      "New leads from the morning are drafted before lunch.",
      "Estimates that have sat since last week are lined up with a proposed nudge.",
      "Tomorrow's appointments are checked so a reminder can go out after someone approves it.",
    ],
    approval:
      "Follow-up messages stay in draft until a person sends them. The specialist does not text or email a prospect on its own.",
    industries: ["hvac", "plumbing", "roofing", "real-estate", "insurance", "dental"],
  },
  {
    slug: "crm",
    title: "CRM Steward",
    strapline: "Logs the work, moves the stage, and fills the blank fields.",
    summary:
      "The CRM is usually a week behind because the notes live in a truck, a text thread, or someone's head. The Steward writes the record from the email and the notes you already produced: the right contact, the stage, the source, the address. Monday starts with a pipeline note instead of a scavenger hunt.",
    tasks: [
      {
        title: "Activity on the record",
        detail:
          "Emails and the call notes you drop in are attached to the right contact or job.",
      },
      {
        title: "Stages that match reality",
        detail:
          "Booked, won, and lost move when the thread says so, using the stages you already have.",
      },
      {
        title: "Blank fields",
        detail:
          "Address, service type, and lead source are filled from the message when they are sitting in plain text.",
      },
      {
        title: "Monday pipeline note",
        detail:
          "A one-page summary of what moved, what stalled, and what is missing a next step.",
      },
    ],
    tools: [
      "HubSpot",
      "Salesforce",
      "ServiceTitan",
      "Jobber",
      "Housecall Pro",
      "Clio",
      "Follow Up Boss",
    ],
    day: [
      "Yesterday's booked jobs are on the right stage before the morning meeting.",
      "Missing phone numbers and addresses that were in the email are on the record.",
      "The Monday note lists stalled deals without asking anyone to export a spreadsheet.",
    ],
    approval:
      "CRM writes happen only in the fields you approve in the written scope. The steward does not delete records or change prices.",
    industries: [
      "hvac",
      "plumbing",
      "roofing",
      "law-firms",
      "real-estate",
      "insurance",
      "dental",
    ],
  },
  {
    slug: "collections",
    title: "Collections Clerk",
    strapline: "Polite reminders and a weekly aging list. Invoices stay yours.",
    summary:
      "Money gets stuck because nobody wants to write the awkward email. The Collections Clerk drafts reminders at the intervals you choose, groups what is past due, and flags disputes so a person decides. It does not change an amount, take a card, or threaten anyone.",
    tasks: [
      {
        title: "Reminder drafts",
        detail:
          "Past-due notes at the days you set, written as a polite ask with the invoice number and the balance. The office team's Invoice Chasing Agent uses every 7 days unless you set another cadence.",
      },
      {
        title: "Aging list",
        detail:
          "A weekly list grouped by customer, with what was already nudged and what is still untouched.",
      },
      {
        title: "Disputes and promises",
        detail:
          "If a customer says the bill is wrong or names a date they will pay, it is flagged instead of getting another reminder.",
      },
      {
        title: "Nothing creative with money",
        detail:
          "Amounts, due dates, and credits stay as they are in your books. The clerk does not edit an invoice.",
      },
    ],
    tools: ["QuickBooks", "Xero", "FreshBooks", "Jobber"],
    day: [
      "New past-due invoices are matched to the reminder schedule.",
      "Drafts sit in the queue for the person who owns billing.",
      "The weekly list shows who promised to pay and who has gone quiet.",
    ],
    approval:
      "Reminders are drafts until someone sends them. The clerk never collects a payment and never changes what the customer owes.",
    industries: ["hvac", "plumbing", "roofing", "law-firms", "dental", "accounting"],
  },
  {
    slug: "reviews",
    title: "Review Concierge",
    strapline: "Asks happy customers, drafts public replies, and flags the bad ones the same day.",
    summary:
      "Reviews happen when someone asks at the right moment, which is usually when the truck is already at the next job. The Concierge prepares the ask after a completed job and drafts a public reply when a new review lands. A low score is an alert, not a template. Where a profession limits solicitation, you decide whether an ask goes out at all.",
    tasks: [
      {
        title: "The ask, after the work",
        detail:
          "When a job or visit is marked complete, a review request is drafted for the channel you use.",
      },
      {
        title: "Replies, ready to post",
        detail:
          "New public reviews get a draft reply in your voice. You post it.",
      },
      {
        title: "Low scores the same day",
        detail:
          "Three stars or lower are flagged immediately and are not answered with a cheerful template.",
      },
      {
        title: "A simple count",
        detail:
          "The weekly report shows asks prepared versus reviews that actually posted.",
      },
    ],
    tools: ["Google Business Profile", "Birdeye", "Podium", "Jobber"],
    day: [
      "Yesterday's completed jobs are matched to customers who have not been asked.",
      "New reviews have a draft reply waiting.",
      "Anything at three stars or below is at the top of the digest.",
    ],
    approval:
      "Requests and public replies do not post until a person approves them. You can turn asks off entirely for professions where solicitation is restricted.",
    industries: ["hvac", "plumbing", "roofing", "real-estate", "dental", "insurance"],
  },
  {
    slug: "research",
    title: "Research Analyst",
    strapline: "Web research, the weekly report, social drafts, and the spreadsheet work.",
    summary:
      "The Analyst does the computer work that is real but never urgent enough to win the day: looking something up, typing it into the sheet, drafting a post, and writing the weekly report from what the other roles already did. It cites the page it used. It does not publish, and it does not pretend a search result is professional advice.",
    tasks: [
      {
        title: "Research briefs",
        detail:
          "A short brief from public pages you point it at: a model number, a carrier guideline, a property record, a competitor's published offer. Links included.",
      },
      {
        title: "The weekly report",
        detail:
          "One page on what the crew handled, what is waiting, and what slipped. Built from the week's logs, not from a vibe.",
      },
      {
        title: "Social drafts",
        detail:
          "Post drafts for the channels you name. Nothing publishes until you do.",
      },
      {
        title: "Data entry",
        detail:
          "Rows typed into the spreadsheet or form you already use, from email, PDFs, or the notes you drop in a folder.",
      },
    ],
    tools: ["Google Sheets", "Excel", "Notion", "Meta Business Suite", "LinkedIn"],
    day: [
      "Research requests from the day before are back as a short brief with links.",
      "New rows are in the sheet, with anything ambiguous left blank and marked.",
      "The weekly report is drafted on the morning you asked for it.",
    ],
    approval:
      "Posts stay in draft. The analyst does not file, publish, or give legal, tax, medical, or engineering advice. It brings back sources and leaves the judgment with you.",
    industries: [
      "hvac",
      "roofing",
      "law-firms",
      "real-estate",
      "insurance",
      "accounting",
      "dental",
    ],
  },
] as const;

export const agents = [...officeTeam, ...crewRoles] as const;

export type Agent = (typeof agents)[number];
export type AgentSlug = Agent["slug"];

export function getAgent(slug: string): Agent | undefined {
  return agents.find((agent) => agent.slug === slug);
}
