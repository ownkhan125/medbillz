import { BadgeCheck, ChartColumn, FileText, HandCoins, Headset, RefreshCw, ShieldCheck, Tags } from "lucide-react";
import Container from "@/components/ui/Container";
import GlassBlobs from "@/components/ui/GlassBlobs";
import Panel from "@/components/ui/Panel";
import ServiceMosaic from "@/components/ui/ServiceMosaic";
import ServiceTile from "@/components/ui/ServiceTile";

export default function ServiceListSection() {
  return (
    <Panel id="all-services" tone="light">
      <GlassBlobs />
      <Container>
        <ServiceMosaic>
          <ServiceTile
            icon={ChartColumn}
            title="Billing Analytics"
            href="/services/billing-analytics"
            size="large"
            from="left"
          >
            Denial causes, payer behavior and pay-per-code, turned into fixes.
          </ServiceTile>
          <ServiceTile
            icon={RefreshCw}
            title="Revenue Cycle Management"
            href="/services/revenue-cycle-management"
            size="tall"
            tone="muted"
            from="bottom"
          >
            From eligibility check to final payment, managed and reported.
          </ServiceTile>
          <ServiceTile icon={BadgeCheck} title="Credentialing & Enrollment" href="/services/medical-credentialing" from="right">
            Providers enrolled, taxonomy registered, billable faster.
          </ServiceTile>
          <ServiceTile icon={FileText} title="Medical Billing" href="/services/medical-billing-management" from="right">
            Clean claims out daily, every payer followed up, every payment posted.
          </ServiceTile>
          <ServiceTile icon={Tags} title="Medical Coding" href="/services/medical-coding" from="left">
            Accurate CPT, ICD-10 and modifiers, checked before submission.
          </ServiceTile>
          <ServiceTile
            icon={HandCoins}
            title="A/R Recovery & Denial Management"
            href="/services/accounts-receivable"
            size="large"
            tone="primary"
            from="bottom"
          >
            Old and denied claims worked to resolution, oldest filing deadlines first.
          </ServiceTile>
          <ServiceTile
            icon={ShieldCheck}
            title="Eligibility & Prior Authorization"
            size="tall"
            tone="muted"
            from="right"
          >
            Coverage, referrals and authorizations confirmed before the visit.
          </ServiceTile>
          <ServiceTile icon={Headset} title="Virtual Front Office" href="/services/front-office-management" from="left">
            Trained remote staff for scheduling, intake and calls.
          </ServiceTile>
        </ServiceMosaic>
      </Container>
    </Panel>
  );
}
