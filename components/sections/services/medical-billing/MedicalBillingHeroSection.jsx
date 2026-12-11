import GlitchText from "@/components/animations/GlitchText";
import PageHero from "@/components/ui/PageHero";
import Text from "@/components/ui/Text";

export default function MedicalBillingHeroSection() {
  return (
    <PageHero
      title={
        <>
          Outsource Medical Billing to a Team{" "}
          <GlitchText className="heading-accent">That Follows Up on Every Claim</GlitchText>
        </>
      }
    >
      <Text size="lg" className="hero-lead" data-build="text">
        When you outsource medical billing to Medbillz, claims go out clean, payments get posted and every unpaid claim
        gets a follow-up. You get a weekly report showing exactly where your money is.
      </Text>
    </PageHero>
  );
}
