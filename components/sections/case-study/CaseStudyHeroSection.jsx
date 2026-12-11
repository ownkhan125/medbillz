import GlitchText from "@/components/animations/GlitchText";
import PageHero from "@/components/ui/PageHero";
import Text from "@/components/ui/Text";

export default function CaseStudyHeroSection() {
  return (
    <PageHero
      eyebrow="Multi-Specialty Group · Case Study"
      className="page-hero-long"
      title={
        <>
          Strengthening billing operations, improving claim quality, and bringing structure to{" "}
          <GlitchText className="heading-accent">revenue cycle management</GlitchText>
        </>
      }
    >
      <Text size="lg" className="hero-lead" data-build="text">
        A real MedBillz LLC engagement — the audit findings, the denial root causes we uncovered, and the structured
        recovery plan that put earned revenue back on the books.
      </Text>
      <p className="eyebrow" data-build="fill">
        MedBillz LLC · Medical Billing & RCM
      </p>
    </PageHero>
  );
}
