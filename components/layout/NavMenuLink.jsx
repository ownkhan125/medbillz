import Link from "next/link";

/*
  One link inside <NavDropdown />, with an optional short note under it.

  Usage:
    <NavMenuLink href="/services/medical-coding" title="Medical Coding" note="CPT, ICD-10 & modifiers" />
*/
export default function NavMenuLink({ href, title, note }) {
  return (
    <Link href={href} className="nav-menu-link">
      <span className="nav-menu-title">{title}</span>
      {note && <span className="nav-menu-note">{note}</span>}
    </Link>
  );
}
