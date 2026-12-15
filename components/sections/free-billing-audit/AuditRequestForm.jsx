"use client";

import { useState } from "react";
import { toast } from "sonner";
import Button from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import HoneypotField from "@/components/ui/HoneypotField";
import FormSuccess from "@/components/ui/FormSuccess";
import { submitForm } from "@/lib/submitForm";

// The free audit request form. After sending it shows a short confirmation.
export default function AuditRequestForm() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));

    if (!data.name || !data.practice || !data.email || !data.phone) {
      toast.error("Please fill in your name, practice name, email and phone number.");
      return;
    }

    setSending(true);
    try {
      await submitForm("free-billing-audit", data);
      toast.success("Audit request submitted! We’ll reply within 1 business hour.");
      setSent(data);
    } catch {
      toast.error("Something went wrong on our end. Please try again or call us.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="form-card glass" data-build="frame">
      {sent ? (
        <FormSuccess
          title="Request received!"
          text={`Thanks, ${sent.name}. A billing specialist will reach out within 1 business hour to set up secure access for your audit. We sign a BAA before touching any patient data.`}
        >
          <Button variant="outline" onClick={() => setSent(null)}>
            Submit another request
          </Button>
        </FormSuccess>
      ) : (
        <form className="form-grid" noValidate onSubmit={handleSubmit}>
          <HoneypotField />
          <FormField label="Your name" name="name" placeholder="Dr. Jane Smith" autoComplete="name" required />
          <FormField
            label="Practice name"
            name="practice"
            placeholder="Keystone Family Practice"
            autoComplete="organization"
            required
          />
          <FormField
            label="Work email"
            name="email"
            type="email"
            placeholder="you@practice.com"
            autoComplete="email"
            required
          />
          <FormField label="Phone" name="phone" type="tel" placeholder="(267) 386-3343" autoComplete="tel" required />
          <FormField label="Specialty" name="specialty" as="select">
            <option>Mental & Behavioral Health</option>
            <option>Nephrology</option>
            <option>Cardiology</option>
            <option>Internal Medicine & Primary Care</option>
            <option>Pediatrics</option>
            <option>Orthopedics</option>
            <option>Physical Therapy</option>
            <option>Chiropractic</option>
            <option>Urgent Care</option>
            <option>Gastroenterology</option>
            <option>Pain Management</option>
            <option>OB/GYN</option>
            <option>Dermatology</option>
            <option>Neurology</option>
            <option>Pulmonology</option>
            <option>Oncology</option>
            <option>Urology</option>
            <option>Podiatry</option>
            <option>Other / Multi-specialty</option>
          </FormField>
          <FormField label="Billing software" name="software" as="select">
            <option>Tebra (Kareo)</option>
            <option>AdvancedMD</option>
            <option>athenahealth</option>
            <option>eClinicalWorks</option>
            <option>NextGen</option>
            <option>Practice Fusion</option>
            <option>SimplePractice</option>
            <option>DrChrono</option>
            <option>CareCloud</option>
            <option>ModMed</option>
            <option>Epic</option>
            <option>Office Ally</option>
            <option>CollaborateMD</option>
            <option>TherapyNotes</option>
            <option>WebPT</option>
            <option>Other / Not sure</option>
          </FormField>
          <FormField
            label="Monthly net collections ($)"
            name="collections"
            type="number"
            min="0"
            placeholder="e.g. 75000"
            hint="Optional — helps us benchmark your current collections against your specialty average."
            className="form-field-wide"
          />

          <div className="form-actions">
            <Button type="submit" variant="accent" className="w-full" disabled={sending}>
              Find My Missing Revenue
            </Button>
            <p className="form-note">100% HIPAA confidential. BAA signed before any data access. No obligation.</p>
          </div>
        </form>
      )}
    </div>
  );
}
