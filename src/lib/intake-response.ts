import { brand, contactEmail } from "@/config/brand";
import { buildCrewPlan, crewPlanText, splitTasks } from "@/lib/crew-plan";
import type { IntakeData } from "@/lib/intake";

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    switch (character) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      default:
        return "&#39;";
    }
  });
}

function page(title: string, body: string): string {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(title)} · ${escapeHtml(brand.name)}</title>
    <style>
      body { margin: 0; font-family: Georgia, "Times New Roman", serif; background: #f3efe6; color: #1c1915; }
      main { max-width: 38rem; margin: 0 auto; padding: 4rem 1.25rem; }
      a { color: #1b4332; }
      p { font-family: "Segoe UI", sans-serif; line-height: 1.6; color: #4a453d; }
    </style>
  </head>
  <body>
    <main>
      <p><a href="/">${escapeHtml(brand.name)}</a></p>
      <h1>${escapeHtml(title)}</h1>
      ${body}
    </main>
  </body>
</html>`;
}

/** Shown when the browser posts the form without JavaScript. */
export function intakeSuccessHtml(data: IntakeData | null, delivered: boolean): string {
  const planText = data
    ? crewPlanText(buildCrewPlan(splitTasks(data.tasks), data.plan))
    : "";
  const planBlock = planText
    ? `<h2>Your crew plan</h2><pre style="white-space:pre-wrap;font-family:inherit;background:#fffdf8;border:1px solid #ddd5c4;border-radius:12px;padding:1rem">${escapeHtml(planText)}</pre>`
    : "";

  if (delivered) {
    return page(
      "We have it",
      `<p>Your tasks are in. We reply by email with a written scope. No call needed, and nothing is billed from this form.</p>
       ${planBlock}
       <p><a href="/">Back to the site</a></p>`,
    );
  }

  const mail =
    contactEmail && data
      ? `<p><a href="mailto:${escapeHtml(contactEmail)}?subject=${encodeURIComponent(`${brand.name} intake: ${data.business}`)}&body=${encodeURIComponent(`${data.business}\n${data.email}\n\nTools: ${data.tools}\n\nTasks:\n${data.tasks}\n\n${planText}`)}">Email these details to ${escapeHtml(contactEmail)}</a></p>`
      : "";
  return page(
    "Almost there",
    `<p>Your plan is below, but our inbox did not confirm it received your details. Please send them by email so they are not lost.</p>
     ${mail || "<p>Please keep a copy of the plan below and try the form again later.</p>"}
     ${planBlock}
     <p><a href="/intake">Return to the form</a></p>`,
  );
}

export function intakeErrorHtml(errors: Record<string, string>): string {
  const items = Object.values(errors)
    .map((error) => `<li>${escapeHtml(error)}</li>`)
    .join("");
  return page(
    "Check the form",
    `<p>We could not take that submission.</p><ul>${items}</ul><p><a href="/intake">Return to the form</a></p>`,
  );
}
