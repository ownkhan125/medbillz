import Container from "@/components/ui/Container";
import GlassBlobs from "@/components/ui/GlassBlobs";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import Text from "@/components/ui/Text";

export default function PolicySectionsSection() {
  return (
    <Panel id="policy" tone="light">
      <GlassBlobs />
      <Container className="text-card-grid text-card-grid-small">
        <SectionHeader
          className="text-card glass"
          title={
            <>
              1. Our Commitment to HIPAA <span className="heading-accent">& Patient Confidentiality</span>
            </>
          }
          text="At MedBillz LLC, protecting Protected Health Information (PHI) and practice financial data is our highest priority. We comply fully with the Health Insurance Portability and Accountability Act (HIPAA), the Health Information Technology for Economic and Clinical Health (HITECH) Act, and applicable state regulations in Pennsylvania."
        />
        <SectionHeader
          className="text-card glass"
          title={
            <>
              2. Information Collection <span className="heading-accent">& Usage</span>
            </>
          }
          text="We collect information provided directly by healthcare providers and practices when requesting practice audits, consultations, or utilizing our billing management portal. This includes practice contact information, provider NPI numbers, specialty details, and operational billing metrics."
        />
        <SectionHeader
          className="text-card glass"
          title={
            <>
              3. Data Encryption <span className="heading-accent">& Storage Security</span>
            </>
          }
          text="All electronic health record (EHR) data, claim files, and communications transmitted through MedBillz LLC platforms are encrypted both in transit (TLS 1.3) and at rest (AES-256). Strict multi-factor authentication (MFA) and role-based access control (RBAC) are enforced for all billing specialists."
        />
        <SectionHeader
          className="text-card glass"
          title={
            <>
              4. Business Associate <span className="heading-accent">Agreements (BAA)</span>
            </>
          }
          text="MedBillz LLC executes comprehensive Business Associate Agreements (BAAs) with all client healthcare providers before initiating any billing, coding, credentialing, or front-office management services."
        />
        <SectionHeader
          className="text-card text-card-wide glass"
          title={
            <>
              5. Contact Our <span className="heading-accent">Privacy Officer</span>
            </>
          }
          text="If you have any questions regarding our security protocols or privacy practices, please contact our Compliance Office:"
        >
          <Text size="lg" className="section-header-text" data-build="text">
            Email:{" "}
            <a href="mailto:info@medbillz.org" className="text-link">
              info@medbillz.org
            </a>{" "}
            | Phone:{" "}
            <a href="tel:+12673863343" className="text-link">
              (267) 386-3343
            </a>
          </Text>
        </SectionHeader>
      </Container>
    </Panel>
  );
}
