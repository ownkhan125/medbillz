import Container from "@/components/ui/Container";
import GlassBlobs from "@/components/ui/GlassBlobs";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";

export default function MissionVisionSection() {
  return (
    <Panel id="mission" tone="surface">
      <GlassBlobs />
      <Container className="text-card-grid">
        <SectionHeader
          className="text-card glass"
          title={
            <>
              Our <span className="heading-accent">Mission</span>
            </>
          }
          text="Our mission is to make sure every healthcare provider we serve is paid fully, fairly and on time for the care they give. We do that through accurate billing, persistent follow-up and complete transparency, and we treat every claim as if it belonged to a physician in our own family. That lets providers focus on what matters most: their patients."
        />
        <SectionHeader
          className="text-card glass"
          title={
            <>
              Our <span className="heading-accent">Vision</span>
            </>
          }
          text="We envision a healthcare system where no provider loses earned revenue to denials, delays or broken processes. Our goal is to become one of the most trusted revenue cycle partners in the United States, known not just for billing but for the data and insight that help practices grow stronger, make better decisions and stay financially secure for years to come."
        />
      </Container>
    </Panel>
  );
}
