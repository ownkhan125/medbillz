"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";
import { ScrollSmoother } from "@/lib/gsap";

/*
  Popup to book a 15-minute call: the GoHighLevel booking calendar (embed),
  which does the booking itself. A native <dialog> (top layer), so the smooth
  scroller's transforms do not move it; the page stops scrolling while it is
  open. Opened by <BookingButton />. Styles are in styles/forms.css.

  The calendar only loads when the popup opens. It always gets its full
  height, so only the popup scrolls (on every screen size).

  GoHighLevel's form_embed.js sizes calendars, but it looks for them only
  once, when it loads: a calendar opened later (after moving to another
  page, or a second time) was cut off and could not scroll. So the script is
  loaded once, before the calendar is shown, and the popup sizes each new
  calendar itself with the script's resizer (window.iFrameResize), using
  the same settings as the script. If the script cannot load (blocked) or
  no longer has that resizer, the calendar still shows, at a fixed height
  with its own scrollbar. If the calendar itself has not loaded after
  LOAD_TIMEOUT (blocked, for example on some VPNs), the popup offers to open
  it in a new tab or to call instead.

  To show another calendar, change BOOKING_WIDGET (the src of the embed code
  from GoHighLevel).

  Usage:
    <BookingDialog open={open} onClose={() => setOpen(false)} />
*/
const BOOKING_WIDGET = "https://api.leadconnectorhq.com/widget/booking/oqHsT0kOayeuSeI3vwQN";
const EMBED_SCRIPT = "https://link.msgsndr.com/js/form_embed.js";
const LOAD_TIMEOUT = 15_000;
const RESIZER_SETTINGS = {
  log: false,
  checkOrigin: false,
  heightCalculationMethod: "offset",
  autoResize: true,
  sizeWidth: false,
  sizeHeight: true,
};

export default function BookingDialog({ open, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    const smoother = ScrollSmoother.get();

    dialog.showModal();
    smoother?.paused(true);

    return () => {
      dialog.close();
      smoother?.paused(false);
    };
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="booking-dialog"
      aria-labelledby="booking-title"
      onClose={onClose}
      // A click on the dark backdrop (outside the panel) closes it.
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      {open && <BookingPanel onClose={onClose} />}
    </dialog>
  );
}

function BookingPanel({ onClose }) {
  const frameRef = useRef(null);
  // "loading", then "ready" (script loaded) or "failed" (script blocked).
  const [script, setScript] = useState("loading");
  const [sized, setSized] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const autoHeight = script === "ready" && typeof window.iFrameResize === "function";

  useEffect(() => {
    const frame = frameRef.current;
    if (!autoHeight || !frame) return;

    window.iFrameResize({ ...RESIZER_SETTINGS, resizedCallback: () => setSized(true) }, frame);
    return () => frame.iFrameResizer?.removeListeners();
  }, [autoHeight]);

  useEffect(() => {
    if (sized) return;
    const timer = setTimeout(() => setTimedOut(true), LOAD_TIMEOUT);
    return () => clearTimeout(timer);
  }, [sized]);

  return (
    <div className="booking-panel">
      <div className="booking-header">
        <h2 id="booking-title" className="heading-4">
          Book a call with a specialist
        </h2>
        <button type="button" className="booking-close" aria-label="Close" onClick={onClose}>
          <X aria-hidden="true" />
        </button>
      </div>
      <div className={cn("booking-frame-box", !sized && "is-loading")}>
        {!sized && !timedOut && <p className="small-text booking-frame-loading">Loading calendar...</p>}
        {!sized && timedOut && (
          <div className="booking-frame-failed">
            <p className="small-text">The calendar didn’t load.</p>
            <a href={BOOKING_WIDGET} target="_blank" rel="noopener noreferrer" className="text-link">
              Open the calendar in a new tab
            </a>
            <p className="small-text">
              Or call us at <a href="tel:+12673863343">(267) 386-3343</a>.
            </p>
          </div>
        )}
        {script !== "loading" && (
          <iframe
            ref={frameRef}
            src={BOOKING_WIDGET}
            title="Book a 15-minute call with a MedBillz billing specialist"
            allow="payment"
            scrolling={autoHeight ? "no" : "auto"}
            className={cn("booking-frame", !autoHeight && "booking-frame-fixed")}
            onLoad={() => !autoHeight && setSized(true)}
          />
        )}
      </div>
      <Script src={EMBED_SCRIPT} onReady={() => setScript("ready")} onError={() => setScript("failed")} />
    </div>
  );
}
