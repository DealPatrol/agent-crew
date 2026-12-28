/**
 * Sample monthly ROI report. These figures are an illustration of the
 * one-page report a client receives. They are not customer results.
 */
export const sampleRoiReport = {
  label: "Sample report",
  period: "Sample month",
  business: "Sample contracting office",
  tasksCompleted: 41,
  hoursSaved: 16,
  moneyCollected: 3200,
  lines: [
    { label: "Quote follow-ups drafted", value: "18" },
    { label: "Invoice reminders drafted", value: "12" },
    { label: "Morning briefs delivered", value: "22" },
    { label: "Drafts waiting on approval", value: "3" },
    { label: "Hours of desk work taken", value: "16" },
    { label: "Cash collected after follow-up", value: "$3,200" },
  ],
  note: "This is a sample of the 1-page monthly ROI report. It is not a client result, a testimonial, or a promise about your invoices, quotes, or hours.",
} as const;
