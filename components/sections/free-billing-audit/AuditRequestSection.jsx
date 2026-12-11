import { CalendarClock, FileX, Hash } from "lucide-react";
import BuildOnScroll from "@/components/animations/BuildOnScroll";
import Container from "@/components/ui/Container";
import GlassBlobs from "@/components/ui/GlassBlobs";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import AuditRequestForm from "@/components/sections/free-billing-audit/AuditRequestForm";

export default function AuditRequestSection() {
  return (
    <Panel id="request-your-free-audit" tone="light">
      <GlassBlobs />
      <Container className="form-layout">
        <div className="form-layout-aside">
          <SectionHeader
            title={
              <>
                Request your <span className="heading-accent">free audit</span>
              </>
            }
            text="No contract. We reply within 1 hour during business hours. We sign a BAA before touching patient data."
          />

          <BuildOnScroll as="ul" className="promise-list">
            <li className="promise" data-build="fill">
              <CalendarClock className="promise-icon" aria-hidden="true" />
              <div>
                <h3 className="heading-5">2 business days</h3>
                <p className="small-text promise-text">From read access to your full A/R findings.</p>
              </div>
            </li>
            <li className="promise" data-build="fill">
              <Hash className="promise-icon" aria-hidden="true" />
              <div>
                <h3 className="heading-5">Real numbers</h3>
                <p className="small-text promise-text">
                  Current A/R, what’s stuck and why, and what collections should look like.
                </p>
              </div>
            </li>
            <li className="promise" data-build="fill">
              <FileX className="promise-icon" aria-hidden="true" />
              <div>
                <h3 className="heading-5">No contract</h3>
                <p className="small-text promise-text">
                  Free audit, no obligation. We sign a BAA before touching patient data.
                </p>
              </div>
            </li>
          </BuildOnScroll>
        </div>

        <BuildOnScroll>
          <AuditRequestForm />
        </BuildOnScroll>
      </Container>
    </Panel>
  );
}
