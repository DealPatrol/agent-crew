import { brand } from "@/config/brand";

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

export function intakeSuccessHtml(): string {
  return page(
    "We have it",
    `<p>The intake is in. The next step is a 15-minute call to confirm which roles fit and which tools we connect.</p>
     <p><a href="/">Back to the site</a></p>`,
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
