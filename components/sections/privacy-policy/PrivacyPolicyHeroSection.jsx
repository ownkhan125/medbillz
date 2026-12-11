import GlitchText from "@/components/animations/GlitchText";
import PageHero from "@/components/ui/PageHero";
import Text from "@/components/ui/Text";

export default function PrivacyPolicyHeroSection() {
  return (
    <PageHero
      eyebrow="Legal & HIPAA Statement"
      title={
        <>
          Privacy & Data <GlitchText className="heading-accent">Security Policy</GlitchText>
        </>
      }
    >
      <Text size="lg" className="hero-lead" data-build="text">
        Last Updated: January 2026 | MedBillz LLC, Pennsylvania USA
      </Text>
    </PageHero>
  );
}
