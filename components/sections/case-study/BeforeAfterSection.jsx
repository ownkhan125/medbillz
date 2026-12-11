import { Minus } from "lucide-react";
import BuildOnScroll from "@/components/animations/BuildOnScroll";
import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import PointCard from "@/components/ui/PointCard";
import PointItem from "@/components/ui/PointItem";
import SectionHeader from "@/components/ui/SectionHeader";

export default function BeforeAfterSection() {
  return (
    <Panel id="before-vs-after" tone="surface">
      <Container>
        <SectionHeader
          eyebrow="05 · Before vs. After MedBillz"
          title={
            <>
              From fragmented processes <span className="heading-accent">to a structured billing operation</span>
            </>
          }
        />
      </Container>
      <Container className="mt-12 lg:mt-16">
        <BuildOnScroll className="case-columns case-columns-even">
          <PointCard title="Before">
            <PointItem icon={Minus}>Inconsistent billing workflows</PointItem>
            <PointItem icon={Minus}>Member ID and data-entry errors</PointItem>
            <PointItem icon={Minus}>Limited visibility into aging and denials</PointItem>
            <PointItem icon={Minus}>Claims requiring more consistent review</PointItem>
            <PointItem icon={Minus}>Reactive follow-up and unclear work queues</PointItem>
          </PointCard>
          <PointCard title="With MedBillz LLC" tone="dark">
            <PointItem>More structured billing workflows</PointItem>
            <PointItem>Stronger validation of patient & insurance details</PointItem>
            <PointItem>Regular review of aging and denial activity</PointItem>
            <PointItem>Claim-level investigation and corrective action</PointItem>
            <PointItem>Weekly reporting and clearer follow-up ownership</PointItem>
          </PointCard>
        </BuildOnScroll>
      </Container>
    </Panel>
  );
}
