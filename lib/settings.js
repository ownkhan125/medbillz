/*
  Form submit limits, set in .env (on the host: its environment variables).
  A missing or wrong value (empty, text, 0 or below) falls back to the
  default, so a typo never breaks the site.
  Restart the site after a change.
*/
function positive(value, fallback) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : fallback;
}

export const FORM_LIMITS = {
  perVisitor: positive(process.env.FORM_LIMIT_PER_VISITOR, 5),
  perSite: positive(process.env.FORM_LIMIT_PER_SITE, 20),
  windowMs: positive(process.env.FORM_LIMIT_WINDOW_MINUTES, 10) * 60 * 1000,
};
