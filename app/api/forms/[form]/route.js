import { FORM_WEBHOOKS } from "@/lib/formWebhooks";

// Receives a form from the site and passes it on to that form's webhook
// (lib/formWebhooks.js), so the webhook address stays on the server.
export async function POST(request, { params }) {
  const { form } = await params;
  if (!(form in FORM_WEBHOOKS)) return Response.json({ error: "Unknown form." }, { status: 404 });

  const webhook = FORM_WEBHOOKS[form];
  if (!webhook) return new Response(null, { status: 204 });

  const data = await request.json().catch(() => null);
  if (!data || typeof data !== "object") return Response.json({ error: "Invalid form data." }, { status: 400 });

  const response = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...data,
      form,
      page: request.headers.get("referer"),
      submitted_at: new Date().toISOString(),
    }),
  });
  if (!response.ok) return Response.json({ error: "Webhook failed." }, { status: 502 });

  return Response.json({ sent: true });
}
