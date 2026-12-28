export const industries = [
  {
    slug: "hvac",
    name: "HVAC",
    strapline: "The office work that piles up while the techs are on a roof or in a closet.",
    summary:
      "An HVAC week is dispatch, maintenance agreements, change orders, and an inbox that fills up while everyone is on a call. The crew takes the computer part: sorting mail, drafting lead replies, logging the job, asking for the review after a tune-up or install, and nudging unpaid invoices.",
    tasks: [
      {
        title: "Overnight mail, sorted before the morning meeting",
        detail:
          "Parts delays, homeowner questions, and vendor bills are split so the dispatcher sees the urgent ones first.",
        agent: "inbox",
      },
      {
        title: "Web leads drafted the same day",
        detail:
          "Replacement and no-cool forms get a draft reply with the neighborhood and the system type pulled from the message.",
        agent: "follow-up",
      },
      {
        title: "Job notes in ServiceTitan or Jobber",
        detail:
          "Wrap-up emails and office notes land on the job record, including membership status when it is in the thread.",
        agent: "crm",
      },
      {
        title: "Unpaid change orders",
        detail:
          "Reminder drafts go out on the schedule you set. Disputed extras are flagged instead of nudged again.",
        agent: "collections",
      },
      {
        title: "A review ask after the install",
        detail:
          "When the job is marked complete, the review request is drafted. A person sends it.",
        agent: "reviews",
      },
      {
        title: "Model-number lookups",
        detail:
          "The analyst pulls the public spec sheet for a model number in a thread and links it. The tech still diagnoses.",
        agent: "research",
      },
    ],
    tools: ["ServiceTitan", "Jobber", "Housecall Pro", "Gmail", "QuickBooks", "Google Business Profile"],
    boundary:
      "The crew does not diagnose equipment, quote a repair as if it had been on site, or tell a homeowner a system is safe. Field judgment stays with your techs.",
  },
  {
    slug: "plumbing",
    name: "Plumbing",
    strapline: "Emergency mail in one pile. Estimates that went quiet in another.",
    summary:
      "Plumbing inboxes mix burst-pipe emergencies with people asking what a faucet costs. The crew separates those, drafts the follow-up on open estimates, writes the dispatch notes into the job system, and keeps invoice reminders and review asks from slipping to Sunday.",
    tasks: [
      {
        title: "Emergency versus routine",
        detail:
          "Active leaks and no-water threads are marked urgent. Catalog questions and vendor mail are not.",
        agent: "inbox",
      },
      {
        title: "Estimates at 48 hours",
        detail:
          "Open estimates with no reply get a draft nudge. Booked jobs are left alone.",
        agent: "follow-up",
      },
      {
        title: "Dispatch notes in the job file",
        detail:
          "Address, fixture, and access notes from the email are written into Housecall Pro or Jobber.",
        agent: "crm",
      },
      {
        title: "Service invoices that sat",
        detail:
          "Past-due service calls are listed and a reminder is drafted. Warranty disputes are flagged.",
        agent: "collections",
      },
      {
        title: "Ask after the truck leaves",
        detail:
          "Completed calls get a review-request draft the next morning, not three weeks later.",
        agent: "reviews",
      },
    ],
    tools: ["Housecall Pro", "Jobber", "ServiceTitan", "Gmail", "QuickBooks", "CallRail"],
    boundary:
      "The crew does not tell a customer whether a line is safe to use, and it does not invent a price. Your plumber owns the diagnosis and the quote.",
  },
  {
    slug: "roofing",
    name: "Roofing",
    strapline: "Storm leads, photo folders, draws, and the review after the install.",
    summary:
      "A roofing office drowns after a storm and then again at invoice time. The crew sorts the new leads, keeps the CRM in step with the sales rep's notes, drafts draw and final-invoice reminders, and turns job emails into named rows and review asks. It does not file an insurance claim.",
    tasks: [
      {
        title: "Storm-lead sort",
        detail:
          "New inspection requests are separated from supplier mail and from homeowners who already booked.",
        agent: "inbox",
      },
      {
        title: "Inspection follow-up",
        detail:
          "Leads who had a look and have not heard a next step get a draft, using the rep's notes.",
        agent: "follow-up",
      },
      {
        title: "Job stage matches the roof",
        detail:
          "Inspected, sold, scheduled, and installed move when the thread says so.",
        agent: "crm",
      },
      {
        title: "Draws and finals",
        detail:
          "Deposit, progress, and final invoices get reminder drafts. Disputed supplements are flagged, not nagged.",
        agent: "collections",
      },
      {
        title: "Review after the install",
        detail:
          "The ask is drafted when the job is complete, along with a reply draft if a review lands.",
        agent: "reviews",
      },
      {
        title: "Photo and spec data entry",
        detail:
          "File names, addresses, and material notes from job email are typed into the sheet you use. The analyst does not write a claim.",
        agent: "research",
      },
    ],
    tools: ["Jobber", "AccuLynx", "HubSpot", "CompanyCam", "QuickBooks", "Gmail"],
    boundary:
      "The crew does not file insurance claims, interpret a policy, or tell a homeowner what a carrier will pay. Claim strategy stays with you and the adjuster.",
  },
  {
    slug: "law-firms",
    name: "Law firms",
    strapline: "Client mail, consult follow-up, matter notes, and the firm's own invoices.",
    summary:
      "Small firms lose hours to status emails, consults that never get a second touch, and matter notes that live in a lawyer's inbox. The crew triages client mail, drafts the administrative follow-up, and logs notes into Clio or MyCase. Attorneys approve anything that leaves the firm. The crew does not practice law.",
    tasks: [
      {
        title: "Client mail, sorted by urgency",
        detail:
          "Scheduling and document requests are separated from threads that mention a deadline, a court date, or a threat.",
        agent: "inbox",
      },
      {
        title: "Consult follow-up",
        detail:
          "People who booked, or who asked and went quiet, get an administrative draft. A lawyer approves it.",
        agent: "follow-up",
      },
      {
        title: "Notes on the matter",
        detail:
          "Call and email summaries are written into the matter file in the fields you name.",
        agent: "crm",
      },
      {
        title: "The firm's own invoices",
        detail:
          "Reminder drafts for earned fees the firm has already billed. Trust balances are not touched.",
        agent: "collections",
      },
      {
        title: "A Monday matter list",
        detail:
          "Open administrative items are pulled into a one-page memo with links. It is a list, not a legal opinion.",
        agent: "research",
      },
    ],
    tools: ["Outlook", "Clio", "MyCase", "Gmail", "QuickBooks"],
    boundary:
      "The crew does not give legal advice, draft filings for service, calculate court deadlines as advice, or contact a represented party. Attorneys approve anything that leaves the firm. Review asks are prepared only if you decide your rules allow them.",
  },
  {
    slug: "real-estate",
    name: "Real estate",
    strapline: "New inquiries, the CRM, showing notes, and the note after closing.",
    summary:
      "Agents lose leads in the gap between a portal ping and the next showing. The crew drafts the first reply, updates Follow Up Boss or the CRM you use, types showing feedback into the sheet, and prepares the post-closing review or referral ask. You still write the advice and approve the send.",
    tasks: [
      {
        title: "Portal and website inquiries",
        detail:
          "New buyer and seller messages are drafted the same day, with the address or the criteria pulled out.",
        agent: "follow-up",
      },
      {
        title: "CRM stages and sources",
        detail:
          "The contact, the lead source, and the last touch are written into Follow Up Boss, kvCORE, or HubSpot.",
        agent: "crm",
      },
      {
        title: "Showing feedback, typed in",
        detail:
          "Notes from the email or the text you forward are entered in the sheet or the contact record.",
        agent: "research",
      },
      {
        title: "Vendor bills for the team",
        detail:
          "Unpaid photographer, stager, or sign invoices are listed and a reminder is drafted.",
        agent: "collections",
      },
      {
        title: "After closing",
        detail:
          "A review or referral note is drafted when the file is marked closed. You send it.",
        agent: "reviews",
      },
      {
        title: "A neighborhood snapshot",
        detail:
          "A short brief from public listing pages for the weekly meeting, with links. Not a pricing opinion.",
        agent: "research",
      },
    ],
    tools: ["Follow Up Boss", "kvCORE", "HubSpot", "Gmail", "Google Sheets"],
    boundary:
      "The crew does not advise a client on price, disclosure, or whether to waive a contingency. Those calls stay with the licensee.",
  },
  {
    slug: "insurance",
    name: "Insurance",
    strapline: "Certificates, quote follow-up, agency-bill reminders, and the AMS notes.",
    summary:
      "An agency inbox is certificates, renewals, and people asking if a quote is still good. The crew sorts that mail, drafts the quote follow-up, updates the fields you approve in the management system, and prepares premium reminders for agency-billed accounts. It does not bind coverage.",
    tasks: [
      {
        title: "Certificate requests versus claims noise",
        detail:
          "COI asks, renewal questions, and new quotes are split. Claim emergencies are flagged and not auto-answered.",
        agent: "inbox",
      },
      {
        title: "Quotes that went quiet",
        detail:
          "Open quotes past the window you set get a draft check-in. Bound accounts are not nudged as if they were leads.",
        agent: "follow-up",
      },
      {
        title: "AMS notes",
        detail:
          "The contact, the line of business, and the last touch are written into Applied, HawkSoft, or EZLynx fields you approve.",
        agent: "crm",
      },
      {
        title: "Agency-bill reminders",
        detail:
          "Past-due premium reminders are drafted from your list. Carrier billing is not rewritten.",
        agent: "collections",
      },
      {
        title: "After a renewal is bound",
        detail:
          "A review request is drafted only for the moment you choose, such as a renewal you already closed.",
        agent: "reviews",
      },
      {
        title: "Appetite, from pages you provide",
        detail:
          "The analyst summarizes a public guideline or a PDF you drop in, with the source linked. Your producer decides if it fits.",
        agent: "research",
      },
    ],
    tools: ["Applied Epic", "HawkSoft", "EZLynx", "Outlook", "Gmail"],
    boundary:
      "The crew does not bind, cancel, or interpret coverage, and it does not tell a client they are insured. Producers and CSRs own those words.",
  },
  {
    slug: "dental",
    name: "Dental",
    strapline: "New-patient mail, unscheduled treatment, balances, and the review after the visit.",
    summary:
      "A front desk loses the afternoon to email that could have been sorted at dawn: new patients, people who never scheduled the crown, and balances sitting in the ledger. The crew drafts that follow-up, types email into the fields you use, and prepares review asks after completed visits. Clinical decisions stay in the operatory.",
    tasks: [
      {
        title: "New-patient mail",
        detail:
          "Appointment requests, insurance questions, and records requests are split. Pain and swelling are flagged urgent.",
        agent: "inbox",
      },
      {
        title: "Unscheduled treatment",
        detail:
          "Patients who were treatment-planned and have not booked get a draft note in the voice of the front desk.",
        agent: "follow-up",
      },
      {
        title: "Email into the patient record",
        detail:
          "Administrative notes from email are typed into Dentrix, Open Dental, or Eaglesoft fields you name. Charting is not touched.",
        agent: "crm",
      },
      {
        title: "Patient balances",
        detail:
          "Reminder drafts for balances the office has already billed, in a front-desk tone. Insurance appeals are flagged, not argued.",
        agent: "collections",
      },
      {
        title: "Review after the visit",
        detail:
          "Completed visits get a review-request draft. Complaints are flagged the day they post.",
        agent: "reviews",
      },
      {
        title: "The PDF the payer sent",
        detail:
          "A breakdown PDF is summarized into the sheet, with the file linked. The coordinator still checks it.",
        agent: "research",
      },
    ],
    tools: ["Dentrix", "Open Dental", "Eaglesoft", "Gmail", "Google Business Profile"],
    boundary:
      "The crew does not diagnose, recommend treatment, or tell a patient what a plan will pay. Clinical and coverage judgment stays with the practice.",
  },
  {
    slug: "accounting",
    name: "Accounting",
    strapline: "Document chases, the seasonal inbox, and the firm's own receivables.",
    summary:
      "Firms lose tax season to 'just checking if you got my documents' and to an inbox that is half clients and half noise. The crew drafts the document chase, sorts the mail, types organizer answers into the sheet, and reminds clients about the firm's own invoices. It does not take a tax position.",
    tasks: [
      {
        title: "Seasonal inbox sort",
        detail:
          "Client document drops, e-file questions, and IRS notices are separated. Notices are flagged, not answered as advice.",
        agent: "inbox",
      },
      {
        title: "Document chase",
        detail:
          "Clients missing W-2s, statements, or organizer pages get a draft list of what is still outstanding.",
        agent: "follow-up",
      },
      {
        title: "Organizer answers, typed in",
        detail:
          "Replies are entered into the spreadsheet or workpaper index you use. Blank and ambiguous items are marked, not guessed.",
        agent: "research",
      },
      {
        title: "The firm's invoices",
        detail:
          "Reminder drafts for the firm's own bills. Client tax balances owed to a government are not collected by the crew.",
        agent: "collections",
      },
      {
        title: "Deadline list from official pages",
        detail:
          "The weekly report can include dates linked from the public IRS calendar. The firm still owns the advice about who they apply to.",
        agent: "research",
      },
      {
        title: "A review ask for the firm",
        detail:
          "After an engagement you mark complete, a Google review request is drafted. You send it.",
        agent: "reviews",
      },
    ],
    tools: ["Outlook", "Gmail", "QuickBooks", "Google Sheets", "Karbon", "TaxDome"],
    boundary:
      "The crew does not prepare a return, choose a position, or tell a client what they owe. That stays with the CPA. Notices are flagged for a person.",
  },
  {
    slug: "cleaners",
    name: "Cleaners",
    strapline: "Open quotes, unpaid cleans, and a morning list before the first crew leaves.",
    summary:
      "A cleaning company lives on recurring work and quotes that never got a second touch. The office team follows up on open quotes after two days, drafts polite invoice reminders every 7 days, and sends the owner a 7 AM brief of today's jobs, overdue invoices, and items waiting on them.",
    tasks: [
      {
        title: "Quotes at 2 days",
        detail:
          "Move-out, recurring, and one-time quotes with no reply get a draft check-in. Booked jobs are left alone.",
        agent: "quote-follow-up",
      },
      {
        title: "Unpaid cleans",
        detail:
          "Past-due invoices get a polite reminder draft every 7 days. Disputes are flagged instead of nudged again.",
        agent: "invoice-chasing",
      },
      {
        title: "The 7 AM brief",
        detail:
          "Today's jobs, overdue invoices, and anything waiting on the owner, in one morning note.",
        agent: "owner-brief",
      },
      {
        title: "Overnight booking mail",
        detail:
          "New requests and reschedules are sorted so the office sees the urgent ones first.",
        agent: "inbox",
      },
    ],
    tools: ["Jobber", "Housecall Pro", "Gmail", "QuickBooks", "Google Calendar"],
    boundary:
      "The crew does not invent a price, promise a crew size, or tell a client a site is safe to enter. Those calls stay with you.",
  },
  {
    slug: "clinics",
    name: "Clinics",
    strapline: "Unscheduled treatment, patient balances, and a front-desk morning that starts quiet.",
    summary:
      "A clinic front desk loses the morning to balances, unscheduled treatment, and mail that could have been sorted at dawn. The office team drafts quote or treatment-plan follow-up, prepares polite balance reminders, and sends the owner a 7 AM brief. Clinical decisions stay in the exam room.",
    tasks: [
      {
        title: "Unscheduled treatment follow-up",
        detail:
          "Patients who were given a plan and have not booked get a draft note two days later, in the voice of the front desk.",
        agent: "quote-follow-up",
      },
      {
        title: "Patient balances",
        detail:
          "Reminder drafts for balances the office has already billed, every 7 days, in a front-desk tone.",
        agent: "invoice-chasing",
      },
      {
        title: "The 7 AM brief",
        detail:
          "Today's visits, overdue balances, and items waiting on the owner or the office manager.",
        agent: "owner-brief",
      },
      {
        title: "New-patient mail",
        detail:
          "Appointment requests and records requests are split. Urgent clinical mail is flagged, not answered as advice.",
        agent: "inbox",
      },
    ],
    tools: ["Gmail", "Outlook", "Dentrix", "Open Dental", "Google Calendar"],
    boundary:
      "The crew does not diagnose, recommend treatment, or tell a patient what a plan will pay. Clinical and coverage judgment stays with the practice.",
  },
  {
    slug: "agencies",
    name: "Agencies",
    strapline: "Proposals that went quiet, retainers that sat, and a morning brief for the owner.",
    summary:
      "An agency loses cash in the gap between a sent proposal and a paid invoice. The office team follows up on open proposals after two days, drafts polite reminders on unpaid invoices every 7 days, and sends a 7 AM brief of today's work, overdue invoices, and items waiting on the owner.",
    tasks: [
      {
        title: "Proposals at 2 days",
        detail:
          "Open proposals with no reply get a draft check-in. Won and lost work is left alone.",
        agent: "quote-follow-up",
      },
      {
        title: "Unpaid retainers and invoices",
        detail:
          "Past-due invoices get a polite reminder draft every 7 days. Scope disputes are flagged.",
        agent: "invoice-chasing",
      },
      {
        title: "The 7 AM brief",
        detail:
          "Today's deadlines, overdue invoices, and decisions waiting on the owner.",
        agent: "owner-brief",
      },
      {
        title: "The Monday pipeline note",
        detail:
          "What moved, what stalled, and what is missing a next step, written from the CRM you already use.",
        agent: "crm",
      },
    ],
    tools: ["Gmail", "HubSpot", "QuickBooks", "Google Sheets", "Slack"],
    boundary:
      "The crew does not sign a proposal, change a retainer, or publish client work. Those decisions stay with the owner.",
  },
  {
    slug: "property-managers",
    name: "Property managers",
    strapline: "Vendor quotes, owner invoices, and a morning list of what is waiting.",
    summary:
      "A property manager's morning is work orders, vendor quotes, and invoices that sat. The office team follows up on open vendor or owner quotes after two days, drafts polite invoice reminders every 7 days, and sends a 7 AM brief of today's jobs, overdue invoices, and items waiting on the manager.",
    tasks: [
      {
        title: "Vendor and owner quotes at 2 days",
        detail:
          "Open quotes with no reply get a draft check-in. Approved work is left alone.",
        agent: "quote-follow-up",
      },
      {
        title: "Unpaid invoices",
        detail:
          "Past-due owner or tenant invoices get a polite reminder draft every 7 days. Disputes are flagged.",
        agent: "invoice-chasing",
      },
      {
        title: "The 7 AM brief",
        detail:
          "Today's jobs, overdue invoices, and items waiting on the manager.",
        agent: "owner-brief",
      },
      {
        title: "Work-order mail",
        detail:
          "Urgent repairs are separated from routine vendor mail so the morning starts with the right pile.",
        agent: "inbox",
      },
    ],
    tools: ["Gmail", "Outlook", "QuickBooks", "AppFolio", "Buildium"],
    boundary:
      "The crew does not approve a repair, change a rent amount, or give legal advice about a lease. Those calls stay with the manager.",
  },
] as const;

export type Industry = (typeof industries)[number];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((industry) => industry.slug === slug);
}
