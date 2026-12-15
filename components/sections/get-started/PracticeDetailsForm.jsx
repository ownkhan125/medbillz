"use client";

import { useState } from "react";
import { toast } from "sonner";
import Button from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import HoneypotField from "@/components/ui/HoneypotField";
import FormSuccess from "@/components/ui/FormSuccess";
import { submitForm } from "@/lib/submitForm";

// The practice details form of the get started page, with its confirmation.
export default function PracticeDetailsForm() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));

    if (!data.practice || !data.contact || !data.email || !data.phone) {
      toast.error("Please fill in practice name, email and phone number.");
      return;
    }

    setSending(true);
    try {
      await submitForm("get-started", data);
      toast.success("Audit request submitted successfully! A Senior Billing Consultant will reach out within 2 hours.");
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
          title="Audit Request Received!"
          text={`Thank you, ${sent.contact}! One of our Pennsylvania Senior Billing Specialists is reviewing your details for ${sent.practice}.`}
        >
          <dl className="form-summary">
            {sent.specialty && (
              <div>
                <dt>Specialty:</dt>
                <dd>{sent.specialty}</dd>
              </div>
            )}
            {sent.volume && (
              <div>
                <dt>Est. Monthly Revenue:</dt>
                <dd>{sent.volume}</dd>
              </div>
            )}
            <div>
              <dt>Turnaround Time:</dt>
              <dd>Within 2 Business Hours</dd>
            </div>
          </dl>
          <Button variant="outline" onClick={() => setSent(null)}>
            Submit Another Inquiry
          </Button>
        </FormSuccess>
      ) : (
        <>
          <h2 className="heading-2" data-build="text">
            Practice <span className="heading-accent">Details</span>
          </h2>
          <p className="lead-text form-intro mt-4" data-build="text">
            Tell us about your medical practice so we can customize your audit.
          </p>
          <form className="form-grid mt-8" noValidate onSubmit={handleSubmit}>
            <HoneypotField />
            <FormField
              label="Practice / Organization Name"
              name="practice"
              placeholder="e.g. Keystone Family Practice"
              autoComplete="organization"
              required
            />
            <FormField
              label="Contact Person & Title"
              name="contact"
              placeholder="e.g. Dr. Sarah Jenkins / Office Mgr"
              autoComplete="name"
              required
            />
            <FormField
              label="Work Email Address"
              name="email"
              type="email"
              placeholder="doctor@keystonehealth.com"
              autoComplete="email"
              required
            />
            <FormField
              label="Phone Number"
              name="phone"
              type="tel"
              placeholder="(267) 386-3343"
              autoComplete="tel"
              required
            />
            <FormField label="Primary Specialty" name="specialty" as="select">
              <option>General Practice / Internal Medicine</option>
              <option>Pediatrics & Family Care</option>
              <option>Cardiology / Vascular</option>
              <option>Orthopedics & Physical Therapy</option>
              <option>Dermatology / Surgical</option>
              <option>Mental Health & Behavioral</option>
              <option>Multispecialty Group</option>
              <option>Other Medical Specialty</option>
            </FormField>
            <FormField label="Number of Providers" name="providers" as="select">
              <option>1 Solo Practitioner</option>
              <option>1 - 2 Providers</option>
              <option>3 - 5 Providers</option>
              <option>6 - 15 Providers</option>
              <option>15+ Providers / Enterprise</option>
            </FormField>
            <FormField label="Est. Monthly Billing Volume" name="volume" as="select">
              <option>Under $25,000 / mo</option>
              <option>$25,000 - $75,000 / mo</option>
              <option>$75,000 - $200,000 / mo</option>
              <option>$200,000 - $500,000 / mo</option>
              <option>$500,000+ / mo</option>
            </FormField>
            <FormField label="Biggest Billing Pain Point" name="pain" as="select">
              <option>High Denial Rates & Aging AR</option>
              <option>Slow Credentialing / Payer Delays</option>
              <option>Front Office Check-in Backlog</option>
              <option>Coding Errors & Audits</option>
              <option>Staff Turnover / High In-House Costs</option>
            </FormField>
            <FormField
              label="Additional Notes or Specific Software (e.g. Kareo, AdvancedMD, Athena, Epic)"
              name="notes"
              as="textarea"
              maxLength={3000}
              placeholder="Share any specific notes about your practice..."
              className="form-field-wide"
            />

            <div className="form-actions">
              <Button type="submit" className="w-full" disabled={sending}>
                Request Confidential Billing Audit
              </Button>
              <p className="form-note">100% HIPAA Confidential. BAA executed upon request. No obligation.</p>
            </div>
          </form>
        </>
      )}
    </div>
  );
}
