import { HONEYPOT_FIELD } from "@/lib/formFields";

/*
  A hidden trap field against spam bots. People never see or reach it
  (hidden, skipped by Tab and screen readers); bots that fill in every field
  fill it in too, and the form route then drops their message. Put it inside
  every <form> that is sent with lib/submitForm.js. Styles are in
  styles/forms.css.

  Usage:
    <form>
      <HoneypotField />
      ...
    </form>
*/
export default function HoneypotField() {
  return (
    <div className="form-honeypot" aria-hidden="true">
      <label htmlFor={HONEYPOT_FIELD}>Leave this field empty</label>
      <input id={HONEYPOT_FIELD} name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}
