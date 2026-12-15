"use client";

import { Toaster } from "sonner";

/*
  Short messages after a form action (sonner): "Audit request submitted!",
  "Please fill in your name..." and so on. Rendered once in the root
  layout, outside the smooth scroller. Show one with toast.success("...") or
  toast.error("...") from "sonner". Styles are in styles/forms.css.

  Usage (app/layout.js):
    <Toasts />
*/
export default function Toasts() {
  return (
    <Toaster
      position="bottom-right"
      toastOptions={{
        unstyled: true,
        classNames: { toast: "toast", success: "toast-success", error: "toast-error" },
      }}
    />
  );
}
