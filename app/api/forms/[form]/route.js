import { cleanFormData, FORM_FIELDS, HONEYPOT_FIELD } from "@/lib/formFields";
import { FORM_WEBHOOKS } from "@/lib/formWebhooks";
import { isRateLimited } from "@/lib/rateLimit";
import { FORM_LIMITS } from "@/lib/settings";

/*
  Receives a form from the site and passes it on to that form's webhook
  (lib/formWebhooks.js), so the webhook address stays on the server.

  Checks, in order, before anything is sent (the FORM_LIMIT_* numbers are
  set in .env, see lib/settings.js; defaults in brackets):
  - only the site's own forms (lib/formFields.js), only from the site's own pages
  - at most FORM_LIMIT_PER_VISITOR forms per visitor (IP) [5] in
    FORM_LIMIT_WINDOW_MINUTES [10]
  - JSON only, at most 10 KB
  - only the form's own fields, each filled in correctly and not too long
  - the hidden trap field must be empty (bots fill it in; they get a fake
    success, so they do not try again)
  - at most FORM_LIMIT_PER_SITE forms [20] from the whole site in the same
    window reach the CRM, whatever IP they claim (a visitor's IP can be faked
    when the host does not set it)
  The webhook gets 10 seconds to answer.
*/
const MAX_BYTES = 10_000;
const WEBHOOK_TIMEOUT = 10_000;
const VISITOR_LIMIT = { limit: FORM_LIMITS.perVisitor, windowMs: FORM_LIMITS.windowMs };
const SITE_LIMIT = { limit: FORM_LIMITS.perSite, windowMs: FORM_LIMITS.windowMs };

export async function POST(request, { params }) {
  const { form } = await params;
  if (!Object.hasOwn(FORM_FIELDS, form)) return reply(404, "Unknown form.");
  if (!isSameSite(request)) return reply(403, "Forbidden.");
  if (isRateLimited(`form:${clientIp(request)}`, VISITOR_LIMIT)) {
    return reply(429, "Too many requests. Please try again later.");
  }
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return reply(415, "Send the form as JSON.");
  }

  const body = await readBody(request);
  if (body === null) return reply(413, "The form is too large.");

  let data;
  try {
    data = JSON.parse(body);
  } catch {
    return reply(400, "Invalid form data.");
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) return reply(400, "Invalid form data.");
  if (data[HONEYPOT_FIELD]) return Response.json({ sent: true });

  const fields = cleanFormData(form, data);
  if (!fields) return reply(400, "Please check the form and try again.");

  const webhook = FORM_WEBHOOKS[form];
  if (!webhook) return new Response(null, { status: 204 });
  if (isRateLimited("forms:site", SITE_LIMIT)) return reply(429, "Too many requests. Please try again later.");

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...fields,
        form,
        page: request.headers.get("referer")?.slice(0, 500) ?? null,
        submitted_at: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(WEBHOOK_TIMEOUT),
    });
    if (!response.ok) return reply(502, "The form could not be sent.");
  } catch {
    return reply(502, "The form could not be sent.");
  }

  return Response.json({ sent: true });
}

function reply(status, error) {
  return Response.json({ error }, { status });
}

// The browser says where a request comes from; it must be this site.
function isSameSite(request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

function clientIp(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0].trim() || request.headers.get("x-real-ip") || "unknown";
}

// The body as text, or null as soon as it is larger than MAX_BYTES (read in
// pieces, so a huge request never fills the server's memory).
async function readBody(request) {
  const declared = Number(request.headers.get("content-length"));
  if (declared > MAX_BYTES) return null;
  if (!request.body) return "";

  const reader = request.body.getReader();
  const chunks = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return new TextDecoder().decode(Buffer.concat(chunks));
}
