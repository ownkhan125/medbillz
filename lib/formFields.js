/*
  The fields each form may send, and their limits. The form route
  (app/api/forms/[form]/route.js) passes on only these fields, and only when
  every value fits: anything else in a request is dropped, so nobody can
  push other data through the site into the CRM.

  To add a field to a form, add its name here too (same name as in the form).

  type: "text" (default), "email" or "number". max: most characters allowed.
*/
const SHORT = 200;
const LONG = 3000;

export const FORM_FIELDS = {
  contact: {
    name: { required: true, max: SHORT },
    email: { required: true, type: "email", max: SHORT },
    phone: { max: 40 },
    practice: { max: SHORT },
    message: { max: LONG },
  },
  "free-billing-audit": {
    name: { required: true, max: SHORT },
    practice: { required: true, max: SHORT },
    email: { required: true, type: "email", max: SHORT },
    phone: { required: true, max: 40 },
    specialty: { max: SHORT },
    software: { max: SHORT },
    collections: { type: "number", max: 15 },
  },
  "get-started": {
    practice: { required: true, max: SHORT },
    contact: { required: true, max: SHORT },
    email: { required: true, type: "email", max: SHORT },
    phone: { required: true, max: 40 },
    specialty: { max: SHORT },
    providers: { max: SHORT },
    volume: { max: SHORT },
    pain: { max: SHORT },
    notes: { max: LONG },
  },
};

// Name of the hidden trap field (<HoneypotField />). People never see it,
// spam bots fill it in.
export const HONEYPOT_FIELD = "company_website";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NUMBER = /^\d+(\.\d+)?$/;

// The allowed fields of `form` from `data`, trimmed, or null when a value
// is missing, too long or of the wrong type.
export function cleanFormData(form, data) {
  const clean = {};

  for (const [name, rule] of Object.entries(FORM_FIELDS[form])) {
    const raw = data[name];
    if (raw != null && typeof raw !== "string") return null;
    const value = (raw ?? "").trim();

    if (!value) {
      if (rule.required) return null;
      continue;
    }
    if (value.length > rule.max) return null;
    if (rule.type === "email" && !EMAIL.test(value)) return null;
    if (rule.type === "number" && !NUMBER.test(value)) return null;
    clean[name] = value;
  }

  return clean;
}
