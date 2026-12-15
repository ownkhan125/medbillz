"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import NavLink from "@/components/layout/NavLink";
import { cn } from "@/lib/cn";

/*
  A header link with a menu that opens on hover and on keyboard focus.
  Put <NavMenuLink /> items inside. Styles are in styles/navigation.css.

  After a click on any of its links (or Escape) the menu closes, even though
  the mouse is still on it; it can open again once the mouse has left.

  Usage:
    <NavDropdown label="Services" href="/services" eyebrow="Full revenue cycle suite">
      <NavMenuLink href="/services/medical-coding" title="Medical Coding" note="CPT, ICD-10 & modifiers" />
    </NavDropdown>
*/
export default function NavDropdown({ label, href, eyebrow, footer, children }) {
  const [closed, setClosed] = useState(false);

  function close() {
    document.activeElement?.blur();
    setClosed(true);
  }

  return (
    <div
      className={cn("nav-dropdown", closed && "is-closed")}
      onClick={(event) => event.target.closest("a") && close()}
      onKeyDown={(event) => event.key === "Escape" && close()}
      onPointerLeave={() => setClosed(false)}
      onFocus={(event) => event.target.matches(":focus-visible") && setClosed(false)}
    >
      <NavLink href={href} section className="nav-link">
        {label}
        <ChevronDown className="nav-dropdown-icon" aria-hidden="true" />
      </NavLink>

      <div className="nav-menu">
        <p className="eyebrow nav-menu-eyebrow">{eyebrow}</p>
        <div className="nav-menu-links">{children}</div>
        {footer}
      </div>
    </div>
  );
}
