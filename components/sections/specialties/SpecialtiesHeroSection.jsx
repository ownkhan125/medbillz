import GlitchText from "@/components/animations/GlitchText";
import PageHero from "@/components/ui/PageHero";
import Text from "@/components/ui/Text";

export default function SpecialtiesHeroSection() {
  return (
    <PageHero
      eyebrow="Specialties"
      title={
        <>
          Specialty Medical Billing for <GlitchText className="heading-accent">Every Kind of Practice.</GlitchText>
        </>
      }
    >
      <Text size="lg" className="hero-lead" data-build="text">
        A biller who knows cardiology isn’t automatically good at psychiatry. We assign billers and coders by specialty,
        so your claims are built around your codes, modifiers and payer rules.
      </Text>
    </PageHero>
  );
}
