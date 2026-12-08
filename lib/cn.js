/*
  Joins class names into one string and skips empty values.

  Example:
    cn("btn", isActive && "btn-primary", className)
    -> "btn btn-primary mt-4"
*/
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}
