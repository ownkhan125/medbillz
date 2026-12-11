import { ChartColumn, Clock, FileText, Zap } from "lucide-react";
import BuildOnScroll from "@/components/animations/BuildOnScroll";
import Container from "@/components/ui/Container";
import FeatureCard from "@/components/ui/FeatureCard";
import GlassBlobs from "@/components/ui/GlassBlobs";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";

export default function WhatSetsUsApartSection() {
  return (
    <Panel id="what-sets-us-apart" tone="light">
      <GlassBlobs />
      <Container>
        <SectionHeader
          title={
            <>
              What Sets <span className="heading-accent">Us Apart</span>
            </>
          }
        />
      </Container>
      <Container className="mt-12 lg:mt-16">
        <BuildOnScroll className="feature-grid">
          <FeatureCard icon={FileText} title="Transparency by design.">
            Every client gets a detailed weekly claims report. Each claim includes comments on why it was denied, what
            we did about it and where it stands now. You will always know exactly where your revenue is.
          </FeatureCard>
          <FeatureCard icon={ChartColumn} title="Billers and analysts.">
            We don’t just process claims. Over time we analyze your data to find denial trends, payer behavior,
            credentialing gaps and how each payer reimburses each code. That gives you insight you can use to strengthen
            your practice.
          </FeatureCard>
          <FeatureCard icon={Zap} title="A fast, structured start.">
            Within about two days of onboarding, we complete an initial A/R audit, review the findings with you and
            start recovering outstanding revenue right away.
          </FeatureCard>
          <FeatureCard icon={Clock} title="Responsiveness you can count on.">
            Our one-hour response policy means your questions never sit unanswered.
          </FeatureCard>
        </BuildOnScroll>
      </Container>
    </Panel>
  );
}
