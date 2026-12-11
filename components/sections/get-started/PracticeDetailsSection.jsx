import { Check, Phone, ShieldCheck } from "lucide-react";
import BuildOnScroll from "@/components/animations/BuildOnScroll";
import Container from "@/components/ui/Container";
import GlassBlobs from "@/components/ui/GlassBlobs";
import Panel from "@/components/ui/Panel";
import PracticeDetailsForm from "@/components/sections/get-started/PracticeDetailsForm";

export default function PracticeDetailsSection() {
  return (
    <Panel id="practice-details" tone="light">
      <GlassBlobs />
      <Container className="form-layout form-layout-form-first">
        <BuildOnScroll>
          <PracticeDetailsForm />
        </BuildOnScroll>

        <BuildOnScroll className="form-layout-aside">
          <div className="side-card glass" data-build="frame">
            <h3 className="heading-4" data-build="text">
              What Included In Your Free Audit?
            </h3>
            <ul className="side-list">
              <li data-build="fill">
                <Check className="side-list-icon" aria-hidden="true" />
                <p>
                  <strong>Historical Denial Analysis:</strong> Identification of top 10 root causes for claim rejections
                  over the last 120 days.
                </p>
              </li>
              <li data-build="fill">
                <Check className="side-list-icon" aria-hidden="true" />
                <p>
                  <strong>Fee Schedule Benchmark:</strong> Comparison of your commercial payer reimbursements against
                  Pennsylvania market averages.
                </p>
              </li>
              <li data-build="fill">
                <Check className="side-list-icon" aria-hidden="true" />
                <p>
                  <strong>AR Aging Liquidation Strategy:</strong> Action plan for recovering aging accounts 90+ days
                  overdue.
                </p>
              </li>
              <li data-build="fill">
                <Check className="side-list-icon" aria-hidden="true" />
                <p>
                  <strong>Credentialing Status Check:</strong> Verification of active contracts with major insurance
                  plans.
                </p>
              </li>
            </ul>
          </div>

          <div className="side-card side-card-dark glass" data-build="frame">
            <p className="eyebrow side-card-eyebrow" data-build="fill">
              <ShieldCheck aria-hidden="true" />
              MedBillz Guarantee
            </p>
            <h3 className="heading-3" data-build="text">
              16 Years of Excellence
            </h3>
            <p className="body-text side-card-text" data-build="text">
              We guarantee to increase your practice’s monthly collections by at least 7% or reduce aging AR by 36%
              within the first 90 days of onboarding.
            </p>
          </div>

          <div className="side-call" data-build="fill">
            <p className="small-text">Questions? Call Direct:</p>
            <a href="tel:+12673863343" className="side-call-link">
              <Phone aria-hidden="true" />
              (267) 386-3343
            </a>
          </div>
        </BuildOnScroll>
      </Container>
    </Panel>
  );
}
