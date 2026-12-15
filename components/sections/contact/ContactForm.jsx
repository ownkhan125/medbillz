"use client";

import { useState } from "react";
import { toast } from "sonner";
import Button from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import HoneypotField from "@/components/ui/HoneypotField";
import { submitForm } from "@/lib/submitForm";

// "Send us a message" form of the contact page (in the hero).
export default function ContactForm() {
  const [sending, setSending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;

    setSending(true);
    try {
      await submitForm("contact", Object.fromEntries(new FormData(form)));
      toast.success("Thanks! We’ll get back to you within 1 hour during business hours.");
      form.reset();
    } catch {
      toast.error("Something went wrong on our end. Please try again or call us.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="form-card glass" data-build="frame">
      <h2 className="heading-3">Send us a message</h2>
      <form className="form-grid mt-6" onSubmit={handleSubmit}>
        <HoneypotField />
        <FormField label="Name" name="name" autoComplete="name" required />
        <FormField label="Email" name="email" type="email" autoComplete="email" required />
        <FormField label="Phone" name="phone" type="tel" autoComplete="tel" />
        <FormField label="Practice name" name="practice" autoComplete="organization" />
        <FormField label="Message" name="message" as="textarea" maxLength={3000} className="form-field-wide" />
        <div className="form-actions">
          <Button type="submit" className="w-full" disabled={sending}>
            Send message
          </Button>
        </div>
      </form>
    </div>
  );
}
