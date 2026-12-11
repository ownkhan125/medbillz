"use client";

import { useEffect, useState } from "react";
import BookingDialog from "@/components/ui/BookingDialog";
import Button from "@/components/ui/Button";

/*
  A button that opens the booking popup (<BookingDialog />).
  `autoOpen` opens it by itself shortly after the page has loaded (contact
  page). Other props (variant, size, className, data-build) go to <Button />.

  Usage:
    <BookingButton variant="accent" autoOpen>Book a 15-minute call</BookingButton>
*/
const AUTO_OPEN_DELAY = 800;

export default function BookingButton({ autoOpen = false, children, ...props }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!autoOpen) return;
    const timer = setTimeout(() => setOpen(true), AUTO_OPEN_DELAY);
    return () => clearTimeout(timer);
  }, [autoOpen]);

  return (
    <>
      <Button {...props} onClick={() => setOpen(true)}>
        {children}
      </Button>
      <BookingDialog open={open} onClose={() => setOpen(false)} />
    </>
  );
}
