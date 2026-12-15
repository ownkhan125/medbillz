import Image from "next/image";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import HeaderFrame from "@/components/layout/HeaderFrame";
import MobileMenu from "@/components/layout/MobileMenu";
import NavDropdown from "@/components/layout/NavDropdown";
import NavLink from "@/components/layout/NavLink";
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
              <NavLink href="/services" className="nav-menu-footer">
                All Services
              </NavLink>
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
              href="/services/front-office-management"
              title="Virtual Front Office"
              note="Intake, scheduling, calls"
            />
          </NavDropdown>
          <NavLink href="/specialties" className="nav-link">
            Specialties
          </NavLink>
          <NavLink href="/how-we-work" className="nav-link">
            How We Work
          </NavLink>
          <NavLink href="/weekly-reporting" className="nav-link">
            Weekly Reporting
          </NavLink>
          <NavLink href="/resources" className="nav-link">
            Case Studies
          </NavLink>
          <NavLink href="/about" className="nav-link">
            About Us
          </NavLink>
          <NavLink href="/faq" className="nav-link">
            FAQ
          </NavLink>
          <NavLink href="/contact" className="nav-link">
            Contact
          </NavLink>
        </nav>

        <Button href="/free-billing-audit" variant="accent" size="sm" className="ml-auto hidden sm:inline-flex xl:ml-0">
          Find My Missing Revenue
        </Button>
        <MobileMenu />
      </Container>
    </HeaderFrame>
  );
}
