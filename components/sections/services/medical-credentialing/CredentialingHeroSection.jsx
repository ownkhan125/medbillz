import GlitchText from "@/components/animations/GlitchText";
import PageHero from "@/components/ui/PageHero";
import Text from "@/components/ui/Text";

export default function CredentialingHeroSection() {
  return (
    <PageHero
      title={
        <>
          Medical Credentialing Services{" "}
          <GlitchText className="heading-accent">That Get Providers Billable Faster</GlitchText>
        </>
      }
    >
      <Text size="lg" className="hero-lead" data-build="text">
        Every week a new provider waits on credentialing is a week of visits you can’t bill. We prepare complete
        applications, follow up with every payer and track each provider’s status until they’re enrolled.
      </Text>
    </PageHero>
  );
}
