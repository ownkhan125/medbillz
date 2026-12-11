/*
  Sends a form (audit request, practice details, contact message, booking)
  as JSON to the address in NEXT_PUBLIC_FORM_ENDPOINT, for example a CRM
  webhook. Set it in .env.local.

  Not connected yet: without that address nothing is sent, and the form
  still shows its success message.

  Usage:
    await submitForm("free-billing-audit", { name, email });
*/
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

export async function submitForm(form, data) {
  if (!ENDPOINT) return;

  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ form, ...data }),
  });
  if (!response.ok) throw new Error(`Form "${form}" was not sent (${response.status}).`);
}
