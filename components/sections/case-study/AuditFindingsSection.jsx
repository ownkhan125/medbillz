import { CircleAlert } from "lucide-react";
import BuildOnScroll from "@/components/animations/BuildOnScroll";
import CalloutCard from "@/components/ui/CalloutCard";
import Container from "@/components/ui/Container";
import GlassBlobs from "@/components/ui/GlassBlobs";
import InfoRow from "@/components/ui/InfoRow";
import InfoTable from "@/components/ui/InfoTable";
import Panel from "@/components/ui/Panel";
import PointCard from "@/components/ui/PointCard";
import PointItem from "@/components/ui/PointItem";
import SectionHeader from "@/components/ui/SectionHeader";

export default function AuditFindingsSection() {
  return (
    <Panel id="preliminary-audit-findings" tone="light">
      <GlassBlobs />
      <Container>
        <SectionHeader
          eyebrow="06 · Preliminary Audit Findings"
          title={
            <>
              Recurring issues <span className="heading-accent">affecting claim acceptance</span>
            </>
          }
        />
      </Container>
      <Container className="mt-12 lg:mt-16">
        <BuildOnScroll className="case-columns">
          <PointCard>
            <PointItem icon={CircleAlert} label="Demographics:">
              Inaccurate or outdated patient information contributed to rejections.
            </PointItem>
            <PointItem icon={CircleAlert} label="Taxonomy:">
              Provider taxonomy not consistently registered or attached to submissions.
            </PointItem>
            <PointItem icon={CircleAlert} label="Coding:">
              Missing modifiers, invalid DX codes, and incorrect CPT usage.
            </PointItem>
            <PointItem icon={CircleAlert} label="Member IDs:">
              Many claims rejected due to incorrect member identification details.
            </PointItem>
            <PointItem icon={CircleAlert} label="Unworked rejections:">
              Denied claims not consistently reworked, causing repeat denials.
            </PointItem>
          </PointCard>
          <div className="case-stack">
            <InfoTable head={["Date", "Submission activity"]}>
              <InfoRow label="March 14">189 claims submitted — 189 rejected, all due to typing errors</InfoRow>
              <InfoRow label="March 16">20 rejections with similar front-end issues</InfoRow>
              <InfoRow label="March 19">892 claims submitted — 705 rejected</InfoRow>
            </InfoTable>
            <CalloutCard eyebrow="Implication">
              Systemic weaknesses in front-end verification — not isolated errors.
            </CalloutCard>
          </div>
        </BuildOnScroll>
      </Container>
    </Panel>
  );
}
