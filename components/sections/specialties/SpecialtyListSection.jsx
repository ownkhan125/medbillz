import BuildOnScroll from "@/components/animations/BuildOnScroll";
import Container from "@/components/ui/Container";
import GlassBlobs from "@/components/ui/GlassBlobs";
import Panel from "@/components/ui/Panel";
import TopicCard from "@/components/ui/TopicCard";

export default function SpecialtyListSection() {
  return (
    <Panel id="all-specialties" tone="light">
      <GlassBlobs />
      <Container>
        <BuildOnScroll className="topic-grid">
          <TopicCard title="Mental & Behavioral Health">Psychiatry, therapy, telehealth & carve-outs</TopicCard>
          <TopicCard title="Nephrology">ESRD capitation, dialysis & CKD care</TopicCard>
          <TopicCard title="Cardiology">Diagnostics, cath procedures & device monitoring</TopicCard>
          <TopicCard title="Internal Medicine & Primary Care">E/M, wellness visits, CCM & RPM</TopicCard>
          <TopicCard title="Pediatrics">Well-child visits, vaccines & Medicaid/CHIP</TopicCard>
          <TopicCard title="Orthopedics">Surgery, injections, fractures & DME</TopicCard>
          <TopicCard title="Physical Therapy">8-minute rule, timed codes & thresholds</TopicCard>
          <TopicCard title="Chiropractic">Medicare AT/GA, maintenance & PI cases</TopicCard>
          <TopicCard title="Urgent Care">High-volume clinics, labs & X-rays</TopicCard>
          <TopicCard title="Gastroenterology">Colonoscopy, endoscopy & ASC billing</TopicCard>
          <TopicCard title="Pain Management">Epidurals, facet injections & RFAs</TopicCard>
          <TopicCard title="OB/GYN">Global maternity, ultrasounds & gynecology</TopicCard>
          <TopicCard title="Dermatology">Biopsies, excisions & Mohs surgery</TopicCard>
          <TopicCard title="Neurology">EEG, EMG, nerve studies & Botox</TopicCard>
          <TopicCard title="Pulmonology">PFTs, bronchoscopy, sleep & critical care</TopicCard>
          <TopicCard title="Oncology">Chemotherapy, infusion & drug units</TopicCard>
          <TopicCard title="Urology">Cystoscopy, biopsy, urodynamics & surgery</TopicCard>
          <TopicCard title="Podiatry">Routine foot care, wound care & DME</TopicCard>
          <TopicCard title="Dentistry">Dental billing, codes & insurance</TopicCard>
          <TopicCard title="Home Health & Hospice">Home health episodes, hospice periods & face-to-face</TopicCard>
          <TopicCard title="Auto No-Fault Billing">Auto accident claims, no-fault & coordination of benefits</TopicCard>
          <TopicCard title="Endocrinology">Diabetes management, hormones & chronic care</TopicCard>
          <TopicCard title="Rheumatology">Infusion therapy, biologics & autoimmune care</TopicCard>
          <TopicCard title="ENT (Otolaryngology)">Sinus, audiology, ENT procedures & surgery</TopicCard>
          <TopicCard title="Infectious Disease">Long-term care, infusion therapy & HIV care</TopicCard>
          <TopicCard title="Laboratories">Reference labs, pathology & molecular diagnostics</TopicCard>
          <TopicCard title="Telehealth">Virtual visits, POS 02/10 & payer-specific rules</TopicCard>
        </BuildOnScroll>
      </Container>
    </Panel>
  );
}
