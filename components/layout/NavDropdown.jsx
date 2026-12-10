import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

/*
  A header link with a menu that opens on hover and on keyboard focus.
  Put <NavMenuLink /> items inside. Styles are in styles/navigation.css.

  Usage:
    <NavDropdown label="Services" href="/services" eyebrow="Full revenue cycle suite">
      <NavMenuLink href="/services/medical-coding" title="Medical Coding" note="CPT, ICD-10 & modifiers" />
    </NavDropdown>
*/
export default function NavDropdown({ label, href, eyebrow, columns = 1, footer, children }) {
  return (
    <div className="nav-dropdown">
      <Link href={href} className="nav-link">
        {label}
        <ChevronDown className="nav-dropdown-icon" aria-hidden="true" />
      </Link>

      <div className={cn("nav-menu", columns === 2 && "nav-menu-wide")}>
        <p className="eyebrow nav-menu-eyebrow">{eyebrow}</p>
        <div className="nav-menu-links">{children}</div>
        {footer}
      </div>
    </div>
  );
}
