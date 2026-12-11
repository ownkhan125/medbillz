import GlitchText from "@/components/animations/GlitchText";
import PageHero from "@/components/ui/PageHero";

export default function FaqHeroSection() {
  return (
    <PageHero
      title={
        <>
          Medical Billing Questions, <GlitchText className="heading-accent">Answered</GlitchText>
        </>
      }
    />
  );
}
