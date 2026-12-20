import { intakeErrorHtml, intakeSuccessHtml } from "@/lib/intake-response";
import { payloadFromFormData, payloadFromJson, validateIntake } from "@/lib/intake";
import { notifyIntake, persistIntake } from "@/lib/store-intake";

function html(body: string, status: number) {
  return new Response(body, {
    status,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function crossSite(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).origin !== new URL(request.url).origin;
  } catch {
    return true;
  }
}

export async function POST(request: Request) {
  const isJson = (request.headers.get("content-type") ?? "").includes(
    "application/json",
  );

  if (crossSite(request)) {
    return isJson
      ? Response.json({ ok: true, delivered: true })
      : html(intakeSuccessHtml(null, true), 200);
  }

  let payload;
  try {
    if (isJson) {
      const text = await request.text();
      if (text.length > 20_000) {
        return Response.json(
          { ok: false, errors: { form: "That submission is too long." } },
          { status: 400 },
        );
      }
      payload = payloadFromJson(JSON.parse(text) as unknown);
    } else {
      payload = payloadFromFormData(await request.formData());
    }
  } catch {
    const errors = { form: "We could not read that submission." };
    return isJson
      ? Response.json({ ok: false, errors }, { status: 400 })
      : html(intakeErrorHtml(errors), 400);
  }

  const decision = validateIntake(payload);
  if (!decision.ok) {
    return isJson
      ? Response.json({ ok: false, errors: decision.errors }, { status: 400 })
      : html(intakeErrorHtml(decision.errors), 400);
  }

  if (decision.spam) {
    return isJson
      ? Response.json({ ok: true, delivered: true })
      : html(intakeSuccessHtml(null, true), 200);
  }

  const record = {
    ...decision.data,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  const [stored, emailed] = await Promise.all([
    persistIntake(record),
    notifyIntake(record),
  ]);
  // "delivered" is true only when the lead reached an inbox or a database.
  // The browser uses it to show the visitor an honest fallback.
  const delivered = stored || emailed;
  if (!delivered) {
    console.error("[intake] NOT DELIVERED: set RESEND_API_KEY + INTAKE_TO_EMAIL or DATABASE_URL");
  }

  return isJson
    ? Response.json({ ok: true, delivered })
    : html(intakeSuccessHtml(decision.data, delivered), 200);
}
