import GlitchText from "@/components/animations/GlitchText";
import PageHero from "@/components/ui/PageHero";
import Text from "@/components/ui/Text";

export default function RcmHeroSection() {
  return (
    <PageHero
      title={
        <>
          Revenue Cycle Management Services{" "}
          <GlitchText className="heading-accent">From Check-In to Final Payment</GlitchText>
        </>
      }
    >
      <Text size="lg" className="hero-lead" data-build="text">
        Revenue cycle management (RCM) covers every step between booking a patient and collecting the last dollar.
        Medbillz manages the whole cycle, so problems at the front desk don’t turn into denials at the back end.
      </Text>
    </PageHero>
  );
}
