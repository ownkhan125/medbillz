import { CircleCheck } from "lucide-react";
import { cn } from "@/lib/cn";

/*
  What a form shows after it was sent: a tick, a title, a short text and
  `children` (for example a summary box and a button to start again).
  Styles are in styles/forms.css.

  Usage:
    <FormSuccess title="Request received!" text={`Thanks, ${name}. ...`}>
      <Button variant="outline" onClick={reset}>Submit another request</Button>
    </FormSuccess>
*/
export default function FormSuccess({ title, text, className, children }) {
  return (
    <div className={cn("form-success", className)} role="status">
      <CircleCheck className="form-success-icon" aria-hidden="true" />
      <h3 className="heading-4">{title}</h3>
      <p className="body-text form-success-text">{text}</p>
      {children}
    </div>
  );
}
