/*
  Sends a form (audit request, practice details, contact message, booking)
  as JSON to the site's own form route (app/api/forms/[form]/route.js), which
  passes it on to the webhook set for that form in lib/formWebhooks.js.

  Usage:
    await submitForm("free-billing-audit", { name, email });
*/
export async function submitForm(form, data) {
  const response = await fetch(`/api/forms/${form}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error(`Form "${form}" was not sent (${response.status}).`);
}
