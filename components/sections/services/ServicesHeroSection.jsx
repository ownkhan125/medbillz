import GlitchText from "@/components/animations/GlitchText";
import PageHero from "@/components/ui/PageHero";
import Text from "@/components/ui/Text";

export default function ServicesHeroSection() {
  return (
    <PageHero
      eyebrow="Services"
      title={
        <>
          Medical Billing and Revenue Cycle Services, <GlitchText className="heading-accent">Under One Roof</GlitchText>
        </>
      }
    >
      <Text size="lg" className="hero-lead" data-build="text">
        Most practices juggle a biller, a credentialing contact and front desk staff who each see one piece of the cycle.
        Medbillz covers every step, from verifying coverage before the visit to collecting the final payment, so nothing
        falls through the gaps.
      </Text>
    </PageHero>
  );
}
