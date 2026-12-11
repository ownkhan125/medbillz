import GlitchText from "@/components/animations/GlitchText";
import PageHero from "@/components/ui/PageHero";
import Text from "@/components/ui/Text";

export default function HowWeWorkHeroSection() {
  return (
    <PageHero
      title={
        <>
          How we work: billing on day one,{" "}
          <GlitchText className="heading-accent">a clear A/R plan by day three</GlitchText>
        </>
      }
    >
      <Text size="lg" className="hero-lead" data-build="text">
        Switching billing companies shouldn’t stall your cash flow. With Medbillz, two teams start at once: one runs
        your day-to-day billing from the day you sign, the other audits your backlog and works it down. You see every
        step in a weekly report.
      </Text>
    </PageHero>
  );
}
