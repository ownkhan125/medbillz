import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-cta">
          <div>
            <p className="eyebrow footer-eyebrow">Work smarter every week</p>
            <p className="heading-3 footer-cta-title">Medical billing, A/R recovery and revenue analytics.</p>
            <p className="footer-muted mt-2">Independent practices · every specialty · all 50 states.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="/free-billing-audit" variant="accent">
              Find My Missing Revenue
            </Button>
            <Button href="/contact" variant="inverse">
              Talk to a specialist
            </Button>
          </div>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" aria-label="MedBillz LLC Medical Billing Solutions">
              <Image
                src="/images/medbillz-logo-white.png"
                alt="Medbillz"
                width={952}
                height={392}
                className="h-11 w-auto"
              />
            </Link>
            <p className="footer-muted">
              Medbillz follows up and recovers for independent practices in every specialty. Every week you get a
              report that explains each denied claim, what we did about it and where it stands now.
            </p>
            <ul className="footer-badges">
              <li>
                <Check aria-hidden="true" /> All 50 States
              </li>
              <li>
                <Check aria-hidden="true" /> 1-Hour Response
              </li>
              <li>
                <Check aria-hidden="true" /> Weekly Claim Reports
              </li>
            </ul>
          </div>

          <nav aria-label="Services">
            <p className="footer-title">Services</p>
            <ul className="footer-links">
              <li>
                <Link href="/services">All Services</Link>
              </li>
              <li>
                <Link href="/services/accounts-receivable">A/R Recovery & Denials</Link>
              </li>
              <li>
                <Link href="/services/medical-billing-management">Medical Billing</Link>
              </li>
              <li>
                <Link href="/services/billing-analytics">Billing Analytics</Link>
              </li>
              <li>
                <Link href="/services/medical-coding">Medical Coding</Link>
              </li>
              <li>
                <Link href="/services/medical-credentialing">Credentialing & Enrollment</Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Company">
            <p className="footer-title">Company</p>
            <ul className="footer-links">
              <li>
                <Link href="/about">About Us</Link>
              </li>
              <li>
                <Link href="/how-we-work">How We Work (Onboarding)</Link>
              </li>
              <li>
                <Link href="/weekly-reporting">Weekly Reporting</Link>
              </li>
              <li>
                <Link href="/specialties">Specialties (18+)</Link>
              </li>
              <li>
                <Link href="/resources">Guides & Case Studies</Link>
              </li>
              <li>
                <Link href="/faq">FAQ</Link>
              </li>
              <li>
                <Link href="/free-billing-audit" className="footer-highlight">
                  See What Your Payers Owe You →
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <p className="footer-title">Contact</p>
            <address className="footer-address">
              <span className="font-semibold">Medbillz LLC</span>
              <span>300 Brookside Ave, Bldg 4, Ste 125</span>
              <span>Ambler, PA 19002, United States</span>
              <a href="tel:+12673863343">(267) 386-3343</a>
              <a href="mailto:info@medbillz.org">info@medbillz.org</a>
              <span>Hours: Mon–Fri, 9am–5pm EST</span>
            </address>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Medbillz LLC. Medical billing, A/R recovery and revenue analytics.</p>
          <div className="flex flex-wrap gap-6">
            <Link href="/privacy-hipaa">Privacy & HIPAA</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/free-billing-audit">Request Audit</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
