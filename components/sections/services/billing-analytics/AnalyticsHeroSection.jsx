import GlitchText from "@/components/animations/GlitchText";
import PageHero from "@/components/ui/PageHero";
import Text from "@/components/ui/Text";

export default function AnalyticsHeroSection() {
  return (
    <PageHero
      title={
        <>
          Medical billing analytics: <GlitchText className="heading-accent">billers who think like analysts</GlitchText>
        </>
      }
    >
      <Text size="lg" className="hero-lead" data-build="text">
        Every comment in your weekly reports is a data point. After five months, we analyze all of them and show you
        what’s really costing you money, and who can fix it: the front desk, the providers, credentialing or us.
      </Text>
    </PageHero>
  );
}
