"use client";

import { Toaster } from "sonner";

/*
  Short messages after a form action (sonner): "Audit request submitted!",
  "Please pick a time slot first." and so on. Rendered once in the root
  layout, outside the smooth scroller. Show one with toast.success("...") or
  toast.error("...") from "sonner". Styles are in styles/forms.css.

  An open <dialog> covers everything else (top layer), so a popup renders
  its own <Toasts id="..."> and sends its messages there with
  toast.error("...", { toasterId: "..." }).

  Usage (app/layout.js):
    <Toasts />
*/
export default function Toasts({ id }) {
  return (
    <Toaster
      id={id}
      position="bottom-right"
      toastOptions={{
        unstyled: true,
        classNames: { toast: "toast", success: "toast-success", error: "toast-error" },
      }}
    />
  );
}
