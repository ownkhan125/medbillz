import Image from "next/image";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import HeaderFrame from "@/components/layout/HeaderFrame";
import MobileMenu from "@/components/layout/MobileMenu";
import NavDropdown from "@/components/layout/NavDropdown";
import NavMenuLink from "@/components/layout/NavMenuLink";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function Header() {
  return (
    <HeaderFrame>
      <div className="top-bar">
        <Container className="flex h-full items-center justify-between gap-4">
          <p className="flex items-center gap-3">
            <span className="top-bar-badge">1-hour SLA</span>
            <span className="hidden lg:inline">
              1-hour response to every client message during business hours · Independent practices · every
              specialty · all 50 states
            </span>
          </p>
          <p className="flex items-center gap-3">
            <a href="tel:+12673863343" className="top-bar-link">
              <Phone aria-hidden="true" />
              (267) 386-3343
            </a>
            <span aria-hidden="true">|</span>
            <a href="mailto:info@medbillz.org" className="top-bar-link">
              <Mail aria-hidden="true" />
              info@medbillz.org
            </a>
          </p>
        </Container>
      </div>

      <Container className="nav-bar">
        <Link href="/" aria-label="Medbillz home" className="shrink-0">
          <Image
            src="/images/medbillz-logo.png"
            alt="Medbillz"
            width={952}
            height={392}
            loading="eager"
            className="site-logo h-11 w-auto"
          />
          {/* White logo while the header is clear over the dark hero (styles/layout.css). */}
          <Image
            src="/images/medbillz-logo-white.png"
            alt=""
            width={952}
            height={392}
            loading="eager"
            className="site-logo-light h-11 w-auto"
          />
        </Link>

        <nav className="main-nav" aria-label="Main">
          <NavDropdown
            label="Services"
            href="/services"
            eyebrow="Full revenue cycle suite"
            footer={
              <Link href="/services" className="nav-menu-footer">
                All Services
              </Link>
            }
          >
            <NavMenuLink href="/services/billing-analytics" title="Billing Analytics" note="Denial causes & code pay" />
            <NavMenuLink
              href="/services/revenue-cycle-management"
              title="Revenue Cycle Management"
              note="Check-in to payment"
            />
            <NavMenuLink href="/services/medical-credentialing" title="Credentialing & Enrollment" note="All 50 states" />
            <NavMenuLink
              href="/services/medical-billing-management"
              title="Medical Billing"
              note="Daily claim submissions"
            />
            <NavMenuLink href="/services/medical-coding" title="Medical Coding" note="CPT, ICD-10 & modifiers" />
            <NavMenuLink
              href="/services/accounts-receivable"
              title="A/R Recovery & Denial Management"
              note="Backlog & appeals"
            />
            <NavMenuLink
              href="/services/eligibility-prior-authorization"
              title="Eligibility & Prior Authorization"
              note="Done before visit"
            />
            <NavMenuLink
              href="/services/front-office-management"
              title="Virtual Front Office"
              note="Intake, scheduling, calls"
            />
          </NavDropdown>
          <NavDropdown
            label="Specialties"
            href="/specialties"
            eyebrow="18+ clinical specialties"
            columns={2}
            footer={
              <Link href="/specialties" className="nav-menu-footer">
                View All 18+ Specialties
              </Link>
            }
          >
            <NavMenuLink href="/specialties" title="Mental & Behavioral Health" />
            <NavMenuLink href="/specialties" title="Nephrology" />
            <NavMenuLink href="/specialties" title="Cardiology" />
            <NavMenuLink href="/specialties" title="Internal Medicine & Primary Care" />
            <NavMenuLink href="/specialties" title="Pediatrics" />
            <NavMenuLink href="/specialties" title="Orthopedics" />
            <NavMenuLink href="/specialties" title="Physical Therapy" />
            <NavMenuLink href="/specialties" title="Chiropractic" />
            <NavMenuLink href="/specialties" title="Urgent Care" />
            <NavMenuLink href="/specialties" title="Gastroenterology" />
            <NavMenuLink href="/specialties" title="Pain Management" />
            <NavMenuLink href="/specialties" title="OB/GYN" />
            <NavMenuLink href="/specialties" title="Dermatology" />
            <NavMenuLink href="/specialties" title="Neurology" />
            <NavMenuLink href="/specialties" title="Pulmonology" />
            <NavMenuLink href="/specialties" title="Oncology" />
            <NavMenuLink href="/specialties" title="Urology" />
            <NavMenuLink href="/specialties" title="Podiatry" />
          </NavDropdown>
          <Link href="/how-we-work" className="nav-link">
            How We Work
          </Link>
          <Link href="/weekly-reporting" className="nav-link">
            Weekly Reporting
          </Link>
          <Link href="/resources" className="nav-link">
            Case Studies
          </Link>
          <Link href="/about" className="nav-link">
            About Us
          </Link>
          <Link href="/faq" className="nav-link">
            FAQ
          </Link>
          <Link href="/contact" className="nav-link">
            Contact
          </Link>
        </nav>

        <Button href="/free-billing-audit" variant="accent" size="sm" className="ml-auto hidden sm:inline-flex xl:ml-0">
          Find My Missing Revenue
        </Button>
        <MobileMenu />
      </Container>
    </HeaderFrame>
  );
}
