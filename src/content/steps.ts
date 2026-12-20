export const steps = [
  {
    n: "01",
    title: "Send the tasks, get a plan",
    body: "Name the tools and the three tasks that eat the week. You see a suggested crew and price on the spot, then a written scope by email: which roles fit and what access we need. No sales call.",
  },
  {
    n: "02",
    title: "We set it up on your tools",
    body: "The crew is configured inside the accounts you already use. You keep the logins. It is working within 7 days of the access we agree in writing.",
  },
  {
    n: "03",
    title: "A weekly report",
    body: "You get a short report: what the crew handled, what is waiting on approval, and what needs a decision from you.",
  },
] as const;

export const examples = [
  {
    setting: "HVAC company, six technicians",
    title: "The morning inbox became a twelve-minute review",
    body: "The Inbox Coordinator sorted overnight mail into urgent, waiting, and already handled, and left reply drafts. The owner approved two and discarded one. Nothing left the building on its own.",
  },
  {
    setting: "Plumbing company",
    title: "Web leads got a same-day draft, not a same-week callback",
    body: "The Lead Follow-up Specialist prepared a first reply for every form and missed call, with the address and the job type pulled out of the thread. A dispatcher approved them before they sent.",
  },
  {
    setting: "Four-lawyer firm",
    title: "Monday started with the matters already written down",
    body: "The CRM Steward put consult notes into the matter file, and the Research Analyst turned the week's open items into a one-page memo. Attorneys still decided what went to a client.",
  },
] as const;
