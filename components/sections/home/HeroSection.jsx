import { ArrowUpRight, ChartColumn, Check, FileText, HandCoins, RefreshCw } from "lucide-react";
import BuildOnScroll from "@/components/animations/BuildOnScroll";
import GlitchText from "@/components/animations/GlitchText";
import ParticleHeading from "@/components/animations/ParticleHeading";
import BentoTile from "@/components/ui/BentoTile";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import LogoChip from "@/components/ui/LogoChip";
import Marquee from "@/components/ui/Marquee";
import Panel from "@/components/ui/Panel";
import Text from "@/components/ui/Text";
import TiltCard from "@/components/ui/TiltCard";
import HoneycombGlow from "@/components/sections/home/hero/HoneycombGlow";

// The first panel of the deck: copy, a bento mosaic of the services and the
// band of software logos, on a navy mesh gradient with a honeycomb pattern.
// Every mosaic cell is a clear 3D glass card that tilts toward the mouse.
// The cells fly in from different sides (start positions in styles/hero.css).
export default function HeroSection() {
  return (
    <Panel id="hero" tone="dark" className="hero-panel">
      <HoneycombGlow />
      <Container>
        <BuildOnScroll play="load">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow" data-build="fill">
                Medical billing · A/R recovery · Revenue analytics
              </p>

              <ParticleHeading level={1} play="load">
                Medical billing services that show you{" "}
                <GlitchText className="heading-accent">where every dollar went.</GlitchText>
              </ParticleHeading>

              <Text size="lg" className="hero-lead" data-build="text">
                Medbillz follows up and recovers for independent practices in every specialty. Every week you get a
                report that explains each denied claim, what we did about it and where it stands now.
              </Text>

              <Button href="/free-billing-audit" variant="accent" className="w-full sm:w-auto" data-build="fill">
                Find My Missing Revenue
              </Button>

              <ul className="hero-checks">
                <li data-build="fill">
                  <Check aria-hidden="true" /> Billing starts the day you sign
                </li>
                <li data-build="fill">
                  <Check aria-hidden="true" /> Audit in 2 business days
                </li>
                <li data-build="fill">
                  <Check aria-hidden="true" /> 1-hour response
                </li>
              </ul>
            </div>

            <div className="hero-bento">
              <TiltCard as="link" href="/services" className="bento-cell hero-suite" data-build="frame">
                <span className="eyebrow hero-suite-eyebrow" data-build="text">
                  Medbillz suite
                </span>
                <span className="hero-suite-title" data-build="text" data-tilt-lift>
                  All 8 Services
                </span>
                <span className="hero-suite-arrow" data-build="pop">
                  <ArrowUpRight aria-hidden="true" />
                </span>
              </TiltCard>

              <TiltCard className="bento-cell hero-stat hero-practices" data-build="frame">
                <span className="hero-stat-label" data-build="text">
                  Independent practices
                </span>
                <span className="hero-stat-figure" data-tilt-lift>
                  <span className="hero-stat-value" data-build="pop">
                    18+
                  </span>{" "}
                  <span className="hero-stat-unit">specialties</span>
                </span>
              </TiltCard>

              <TiltCard className="bento-cell hero-stat hero-states" data-build="frame">
                <span className="hero-stat-label" data-build="text">
                  All
                </span>
                <span className="hero-stat-figure" data-tilt-lift>
                  <span className="hero-stat-value" data-build="pop">
                    50
                  </span>{" "}
                  <span className="hero-stat-unit">states</span>
                </span>
              </TiltCard>

              <BentoTile
                icon={ChartColumn}
                title="Billing Analytics"
                href="/services/billing-analytics"
                className="hero-analytics"
              >
                Denial causes & code pay turned into fixes.
              </BentoTile>
              <BentoTile
                icon={RefreshCw}
                title="Revenue Cycle"
                href="/services/revenue-cycle-management"
                className="hero-cycle"
              >
                From eligibility check to final payment.
              </BentoTile>
              <BentoTile icon={HandCoins} title="A/R Recovery" href="/services/accounts-receivable" className="hero-ar">
                Old & denied claims worked to resolution.
              </BentoTile>
              <BentoTile
                icon={FileText}
                title="Medical Billing"
                href="/services/medical-billing-management"
                className="hero-billing"
              >
                Clean claims out daily, every payer followed up.
              </BentoTile>
            </div>
          </div>

          <div className="hero-software">
            <p className="eyebrow hero-software-label" data-build="fill">
              We bill inside the EHR and practice management software you already use
            </p>

            <div className="min-w-0" data-build="fill">
              <Marquee label="We bill inside the EHR and practice management software you already use">
                <LogoChip src="/images/software/tebra.svg" name="Tebra (Kareo)" width={120} />
                <LogoChip src="/images/software/advancedmd.svg" name="AdvancedMD" width={140} />
                <LogoChip src="/images/software/athenahealth.svg" name="athenahealth" width={135} />
                <LogoChip src="/images/software/eclinicalworks.svg" name="eClinicalWorks" width={145} />
                <LogoChip src="/images/software/nextgen.svg" name="NextGen" width={115} />
                <LogoChip src="/images/software/practice-fusion.svg" name="Practice Fusion" width={145} />
                <LogoChip src="/images/software/simplepractice.svg" name="SimplePractice" width={145} />
                <LogoChip src="/images/software/drchrono.svg" name="DrChrono" width={120} />
                <LogoChip src="/images/software/carecloud.svg" name="CareCloud" width={125} />
                <LogoChip src="/images/software/modmed.svg" name="ModMed" width={115} />
                <LogoChip src="/images/software/epic.svg" name="Epic" width={85} />
                <LogoChip src="/images/software/office-ally.svg" name="Office Ally" width={130} />
                <LogoChip src="/images/software/collaboratemd.svg" name="CollaborateMD" width={155} />
                <LogoChip src="/images/software/therapynotes.svg" name="TherapyNotes" width={145} />
                <LogoChip src="/images/software/webpt.svg" name="WebPT" width={110} />
                <LogoChip src="/images/software/eaglesoft.svg" name="Eaglesoft" width={130} />
                <LogoChip src="/images/software/dentrix.svg" name="Dentrix" width={120} />
                <LogoChip src="/images/software/open-dental.svg" name="Open Dental" width={135} />
              </Marquee>
            </div>
          </div>
        </BuildOnScroll>
      </Container>
    </Panel>
  );
}
