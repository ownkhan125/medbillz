import GlitchText from "@/components/animations/GlitchText";
import PageHero from "@/components/ui/PageHero";
import Text from "@/components/ui/Text";

export default function FreeAuditHeroSection() {
  return (
    <PageHero
      title={
        <>
          A free billing audit, <GlitchText className="heading-accent">in about 2 business days</GlitchText>
        </>
      }
    >
      <Text size="lg" className="hero-lead" data-build="text">
        Most practices we audit believe their billing is running fine. Our Podiatry client did too, until the audit
        showed 84% of one day’s claims had been rejected and $2.1M was sitting in unresolved claims. Find out where you
        stand. It’s free and there’s no contract.
      </Text>
    </PageHero>
  );
}
