import GlitchText from "@/components/animations/GlitchText";
import PageHero from "@/components/ui/PageHero";

export default function PrivacyHipaaHeroSection() {
  return (
    <PageHero
      title={
        <>
          Privacy and <GlitchText className="heading-accent">HIPAA compliance</GlitchText>
        </>
      }
    />
  );
}
