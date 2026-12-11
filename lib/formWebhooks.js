/*
  Where each form of the site is sent: one webhook address per form, read
  from .env on the server (never shown to visitors). Change or add an address
  in .env and restart the site; no code change is needed.

  A form without an address is not sent anywhere, and the visitor still sees
  its success message.

  Usage (in .env):
    CONTACT_FORM_WEBHOOK=https://services.leadconnectorhq.com/hooks/...
*/
export const FORM_WEBHOOKS = {
  contact: process.env.CONTACT_FORM_WEBHOOK,
  "free-billing-audit": process.env.AUDIT_FORM_WEBHOOK,
  "get-started": process.env.GET_STARTED_FORM_WEBHOOK,
  booking: process.env.BOOKING_FORM_WEBHOOK,
};
