import Container from "@/components/ui/Container";
import GlassBlobs from "@/components/ui/GlassBlobs";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import Text from "@/components/ui/Text";

export default function PrivacyHipaaDetailsSection() {
  return (
    <Panel id="privacy-details" tone="light">
      <GlassBlobs />
      <Container className="text-card-grid">
        <SectionHeader
          className="text-card glass"
          title={
            <>
              How we protect <span className="heading-accent">patient data</span>
            </>
          }
          text="Medbillz handles protected health information only to provide billing services to our clients, and only under a signed Business Associate Agreement. Access to client systems is limited to the team members assigned to each practice. Our staff are trained on HIPAA privacy and security rules. Client data stays in the client’s own billing software wherever possible."
        />
        <SectionHeader
          className="text-card glass"
          title={
            <>
              Website <span className="heading-accent">privacy policy</span>
            </>
          }
          text="When you fill in a form on this site, we collect the details you give us, such as your name, practice name, email and phone number. We use them only to respond to you and to provide the audit or information you asked for. We don’t sell your information. Our site uses cookies and analytics to understand how visitors use it. To ask what we hold about you or to have it deleted, contact us."
        />
        <SectionHeader className="text-card text-card-wide glass" title="Questions">
          <Text size="lg" className="section-header-text" data-build="text">
            Email{" "}
            <a href="mailto:info@medbillz.org" className="text-link">
              info@medbillz.org
            </a>{" "}
            with any privacy question.
          </Text>
        </SectionHeader>
      </Container>
    </Panel>
  );
}
