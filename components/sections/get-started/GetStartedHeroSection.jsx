import GlitchText from "@/components/animations/GlitchText";
import PageHero from "@/components/ui/PageHero";
import Text from "@/components/ui/Text";

export default function GetStartedHeroSection() {
  return (
    <PageHero
      eyebrow="No-obligation revenue analysis"
      title={
        <>
          Request Your Free <GlitchText className="heading-accent">Practice Billing Audit</GlitchText>
        </>
      }
    >
      <Text size="lg" className="hero-lead" data-build="text">
        Our 16-year billing veterans analyze your claim denial bottlenecks, unbilled accounts, and contract fee schedules
        to show you exactly how to boost net collection by 7%+ and accelerate payout by 36%.
      </Text>
    </PageHero>
  );
}
