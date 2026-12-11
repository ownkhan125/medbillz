import GlitchText from "@/components/animations/GlitchText";
import PageHero from "@/components/ui/PageHero";
import Text from "@/components/ui/Text";

export default function ResourcesHeroSection() {
  return (
    <PageHero
      eyebrow="Practice Knowledge Base"
      title={
        <>
          Medical Billing Resources <GlitchText className="heading-accent">& Guides</GlitchText>
        </>
      }
    >
      <Text size="lg" className="hero-lead" data-build="text">
        Expert articles to help your practice streamline credentialing, reduce denials, and accelerate cash flow — from
        MedBillz’s senior billing specialists.
      </Text>
    </PageHero>
  );
}
