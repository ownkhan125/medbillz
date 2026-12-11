import GlitchText from "@/components/animations/GlitchText";
import PageHero from "@/components/ui/PageHero";
import Text from "@/components/ui/Text";

export default function CodingHeroSection() {
  return (
    <PageHero
      title={
        <>
          Medical Coding Services <GlitchText className="heading-accent">That Capture What You Actually Did</GlitchText>
        </>
      }
    >
      <Text size="lg" className="hero-lead" data-build="text">
        Undercoding costs you money on every visit. Overcoding puts you at audit risk. Our coders assign CPT, ICD-10-CM
        and HCPCS codes and modifiers that match your documentation, specialty by specialty.
      </Text>
    </PageHero>
  );
}
