import GlitchText from "@/components/animations/GlitchText";
import PageHero from "@/components/ui/PageHero";
import Text from "@/components/ui/Text";

export default function RecoveryHeroSection() {
  return (
    <PageHero
      title={
        <>
          Denial Management and A/R Recovery{" "}
          <GlitchText className="heading-accent">for Revenue You Thought Was Lost</GlitchText>
        </>
      }
    >
      <Text size="lg" className="hero-lead" data-build="text">
        Denied and aging claims are still money owed to you, until the payer’s filing deadline passes. We sort your open
        A/R by recoverable value, work the biggest balances first and fix the root causes behind repeat denials.
      </Text>
    </PageHero>
  );
}
