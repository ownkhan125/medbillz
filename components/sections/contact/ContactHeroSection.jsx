import Link from "next/link";
import { ArrowRight } from "lucide-react";
import GlitchText from "@/components/animations/GlitchText";
import BookingButton from "@/components/ui/BookingButton";
import PageHero from "@/components/ui/PageHero";
import Text from "@/components/ui/Text";
import ContactForm from "@/components/sections/contact/ContactForm";

export default function ContactHeroSection() {
  return (
    <PageHero
      title={
        <>
          Talk to a Medical Billing <GlitchText className="heading-accent">Specialist</GlitchText>
        </>
      }
      media={<ContactForm />}
    >
      <Text size="lg" className="hero-lead" data-build="text">
        Tell us about your practice and we’ll get back to you within 1 hour during business hours. Prefer to see the
        numbers first?{" "}
        <Link href="/free-billing-audit" className="text-link">
          Start with a free billing audit
          <ArrowRight aria-hidden="true" />
        </Link>
      </Text>
      <BookingButton variant="accent" className="w-full sm:w-auto" data-build="fill" autoOpen>
        Book a 15-minute call
      </BookingButton>
    </PageHero>
  );
}
