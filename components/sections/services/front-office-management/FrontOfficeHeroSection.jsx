import GlitchText from "@/components/animations/GlitchText";
import PageHero from "@/components/ui/PageHero";
import Text from "@/components/ui/Text";

export default function FrontOfficeHeroSection() {
  return (
    <PageHero
      title={
        <>
          Medical Virtual Assistants <GlitchText className="heading-accent">for Your Front Office</GlitchText>
        </>
      }
    >
      <Text size="lg" className="hero-lead" data-build="text">
        A short-staffed front desk leads to missed calls, missed insurance details and denied claims. Our trained virtual
        assistants handle front office work remotely, during your hours, as part of your team.
      </Text>
    </PageHero>
  );
}
