import Container from "@/components/ui/Container";
import GlassBlobs from "@/components/ui/GlassBlobs";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";

export default function WhatYouGetSection() {
  return (
    <Panel id="what-you-get" tone="dark">
      <GlassBlobs />
      <Container className="text-card-grid">
        <SectionHeader
          className="text-card glass"
          title={
            <>
              What you <span className="heading-accent">get</span>
            </>
          }
          text="Your current A/R, what’s stuck and why, estimated monthly collections, and a recovery plan, walked through on a call with the company directors."
        />
        <SectionHeader
          className="text-card glass"
          title={
            <>
              What we <span className="heading-accent">need</span>
            </>
          }
          text="Read access to your billing software (we sign a BAA first) or your A/R aging and denial reports."
        />
      </Container>
    </Panel>
  );
}
