import { cn } from "@/lib/cn";

/*
  One labelled form field: a text input (default), a select or a textarea.
  A required field shows " *" after its label. `hint` is a small note under
  the field. Options of a select are its children. The id is `id` or `name`.
  Styles are in styles/forms.css.

  Usage:
    <FormField label="Your name" name="name" placeholder="Dr. Jane Smith" required />
    <FormField label="Specialty" name="specialty" as="select">
      <option>Cardiology</option>
    </FormField>
    <FormField label="Message" name="message" as="textarea" />
*/
export default function FormField({ label, name, id, as = "input", hint, required, className, children, ...props }) {
  const fieldId = id ?? name;
  const control = {
    id: fieldId,
    name,
    required,
    className: "form-control",
    "aria-describedby": hint ? `${fieldId}-hint` : undefined,
    ...props,
  };

  return (
    <div className={cn("form-field", className)}>
      <label htmlFor={fieldId} className="form-label">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>

      {as === "select" && (
        <select defaultValue="" {...control}>
          <option value="" disabled hidden />
          {children}
        </select>
      )}
      {as === "textarea" && <textarea rows={4} {...control} />}
      {as === "input" && <input type="text" {...control} />}

      {hint && (
        <p id={`${fieldId}-hint`} className="form-hint">
          {hint}
        </p>
      )}
    </div>
  );
}
