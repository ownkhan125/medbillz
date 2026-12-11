"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { toast } from "sonner";
import BookingCalendar from "@/components/ui/BookingCalendar";
import Button from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import FormSuccess from "@/components/ui/FormSuccess";
import Toasts from "@/components/layout/Toasts";
import { cn } from "@/lib/cn";
import { getOpenSlots } from "@/lib/getOpenSlots";
import { ScrollSmoother } from "@/lib/gsap";
import { submitForm } from "@/lib/submitForm";

/*
  Popup to book a 15-minute call: pick a day and an open time, then fill in
  your details. A native <dialog> (top layer), so the smooth scroller's
  transforms do not move it; the page stops scrolling while it is open.
  Open times come from lib/getOpenSlots.js, the booking is sent with
  lib/submitForm.js. Opened by <BookingButton />. Styles are in styles/forms.css.

  Its messages show in its own <Toasts id="booking">: the page's toasts
  would sit behind the open popup.

  Usage:
    <BookingDialog open={open} onClose={() => setOpen(false)} />
*/
const TOASTER = "booking";
const notify = { toasterId: TOASTER };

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
      {open && <BookingSteps onDone={onClose} />}
      {open && <Toasts id={TOASTER} />}
    </dialog>
  );
}

function BookingSteps({ onDone }) {
  const [date, setDate] = useState(null);
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [time, setTime] = useState(null);
  const [sending, setSending] = useState(false);
  const [booked, setBooked] = useState(null);
  const latestDate = useRef(null);

  function pickDate(key) {
    latestDate.current = key;
    setDate(key);
    setTime(null);
    setLoading(true);
    getOpenSlots(key)
      .then((open) => latestDate.current === key && setSlots(open))
      .catch(() => {
        setSlots([]);
        toast.error("Couldn’t load calendar availability.", notify);
      })
      .finally(() => latestDate.current === key && setLoading(false));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));

    if (!time) {
      toast.error("Please pick a time slot first.", notify);
      return;
    }
    if (!data.name || !data.email || !data.phone) {
      toast.error("Please fill in your name, email and phone.", notify);
      return;
    }

    const note = data.practice
      ? `Practice: ${data.practice}. Booked from medbillz.org — talk to a specialist.`
      : "Booked from medbillz.org — talk to a specialist.";

    setSending(true);
    try {
      await submitForm("booking", { ...data, date, time, note });
      toast.success("Call booked! Check your email for a confirmation.", notify);
      setBooked(data);
    } catch {
      toast.error("Booking failed. Please try again or call us.", notify);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="booking-panel">
      <div className="booking-header">
        <h2 id="booking-title" className="heading-4">
          Book a call with a specialist
        </h2>
        <button type="button" className="booking-close" aria-label="Close" onClick={onDone}>
          <X aria-hidden="true" />
        </button>
      </div>

      {booked ? (
        <FormSuccess
          title="You’re booked!"
          text={`Thanks, ${booked.name}. A confirmation with the calendar invite is on its way to ${booked.email}. A MedBillz specialist will join you at the scheduled time.`}
        >
          <Button onClick={onDone}>Done</Button>
        </FormSuccess>
      ) : (
        <div className="booking-body">
          <div className="booking-when">
            <BookingCalendar value={date} onChange={pickDate} />
            {date && (
              <div className="booking-slots" aria-live="polite">
                {loading && <p className="small-text">Loading availability...</p>}
                {!loading && slots.length === 0 && (
                  <p className="small-text">No open slots this day. Try another date.</p>
                )}
                {!loading &&
                  slots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      className={cn("booking-slot", slot === time && "is-selected")}
                      aria-pressed={slot === time}
                      onClick={() => setTime(slot)}
                    >
                      {slot}
                    </button>
                  ))}
              </div>
            )}
          </div>

          <form className="booking-form" noValidate onSubmit={handleSubmit}>
            <div>
              <h3 className="heading-5">Your details</h3>
              <p className="small-text form-intro">15-minute call with a MedBillz billing specialist.</p>
            </div>
            <FormField id="booking-name" name="name" label="Your name" autoComplete="name" required />
            <FormField id="booking-email" name="email" type="email" label="Work email" autoComplete="email" required />
            <FormField id="booking-phone" name="phone" type="tel" label="Phone" autoComplete="tel" required />
            <FormField id="booking-practice" name="practice" label="Practice name" autoComplete="organization" />
            <Button type="submit" className="w-full" disabled={sending}>
              Confirm booking
            </Button>
          </form>
        </div>
      )}
    </div>
  );
}
