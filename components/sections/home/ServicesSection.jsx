import { BadgeCheck, ChartColumn, FileText, HandCoins, Headset, RefreshCw, ShieldCheck, Tags } from "lucide-react";
import Container from "@/components/ui/Container";
import GlassBlobs from "@/components/ui/GlassBlobs";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import ServiceTile from "@/components/ui/ServiceTile";
import ServiceMosaic from "@/components/sections/home/services/ServiceMosaic";

export default function ServicesSection() {
  return (
    <Panel id="services" tone="light">
      <GlassBlobs />
      <Container>
        <SectionHeader
          eyebrow="Services"
          title={
            <>
              One team for the whole <span className="heading-accent">revenue cycle.</span>
            </>
          }
          text="Billing, recovery and the analysis that stops the same denials coming back. Use all of it or start with the part that hurts most."
          className="services-header"
        />

        <ServiceMosaic className="mt-12 lg:mt-20">
          <ServiceTile
            icon={ChartColumn}
            eyebrow="Root-cause intelligence"
            title="Billing Analytics"
            href="/services/billing-analytics"
            size="large"
            from="left"
          >
            Denial causes, payer behavior and pay-per-code, turned into fixes.
          </ServiceTile>
          <ServiceTile
            icon={RefreshCw}
            eyebrow="End-to-end"
            title="Revenue Cycle Management"
            href="/services/revenue-cycle-management"
            size="tall"
            tone="muted"
            from="bottom"
          >
            From eligibility check to final payment, managed and reported.
          </ServiceTile>
          <ServiceTile
            icon={BadgeCheck}
            eyebrow="All 50 states"
            title="Credentialing & Enrollment"
            href="/services/medical-credentialing"
            from="right"
          >
            Providers enrolled, taxonomy registered, billable faster.
          </ServiceTile>
          <ServiceTile
            icon={FileText}
            eyebrow="Daily submissions"
            title="Medical Billing"
            href="/services/medical-billing-management"
            from="right"
          >
            Clean claims out daily, every payer followed up, every payment posted.
          </ServiceTile>
          <ServiceTile
            icon={Tags}
            eyebrow="CPT & modifiers"
            title="Medical Coding"
            href="/services/medical-coding"
            from="left"
          >
            Accurate CPT, ICD-10 and modifiers, checked before submission.
          </ServiceTile>
          <ServiceTile
            icon={HandCoins}
            eyebrow="Backlog recovery"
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
            eyebrow="Pre-visit verification"
            title="Eligibility & Prior Auth"
            href="/services/eligibility-prior-authorization"
            size="tall"
            tone="muted"
            from="right"
          >
            Coverage, referrals and authorizations confirmed before the visit.
          </ServiceTile>
          <ServiceTile
            icon={Headset}
            eyebrow="Staff extension"
            title="Virtual Front Office"
            href="/services/front-office-management"
            from="left"
          >
            Trained remote staff for scheduling, intake and calls.
          </ServiceTile>
        </ServiceMosaic>
      </Container>
    </Panel>
  );
}
