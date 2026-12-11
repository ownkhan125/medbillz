import { CircleAlert } from "lucide-react";
import BuildOnScroll from "@/components/animations/BuildOnScroll";
import CalloutCard from "@/components/ui/CalloutCard";
import Container from "@/components/ui/Container";
import GlassBlobs from "@/components/ui/GlassBlobs";
import Panel from "@/components/ui/Panel";
import PointCard from "@/components/ui/PointCard";
import PointItem from "@/components/ui/PointItem";
import SectionHeader from "@/components/ui/SectionHeader";

export default function InitialAuditSection() {
  return (
    <Panel id="initial-audit" tone="light">
      <GlassBlobs />
      <Container>
        <SectionHeader
          eyebrow="04 · Initial Audit"
          title={
            <>
              Operational issues identified <span className="heading-accent">during the initial review</span>
            </>
          }
        />
      </Container>
      <Container className="mt-12 lg:mt-16">
        <BuildOnScroll className="case-columns">
          <PointCard>
            <PointItem icon={CircleAlert}>
              Incorrect member IDs and insurance details contributed to claim rejections.
            </PointItem>
            <PointItem icon={CircleAlert}>Data-entry and claim-input errors affected submission quality.</PointItem>
            <PointItem icon={CircleAlert}>Billing practices were inconsistent across workflows and claims.</PointItem>
            <PointItem icon={CircleAlert}>
              Biller-side process gaps and insufficient review controls required attention.
            </PointItem>
            <PointItem icon={CircleAlert}>
              A/R aging and denial visibility needed a more structured review process.
            </PointItem>
          </PointCard>
          <CalloutCard eyebrow="Core finding">
            The group needed stronger front-end verification, consistent claim validation, clear ownership of work
            queues, and disciplined denial follow-up.
          </CalloutCard>
        </BuildOnScroll>
      </Container>
    </Panel>
  );
}
