"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

/*
  A header or menu link that is marked when its page is open: it gets the
  class `is-active` (styles/navigation.css) and aria-current for screen readers.
  `section` also marks it on the pages below it (Services on /services/...).

  Usage:
    <NavLink href="/about" className="nav-link">About Us</NavLink>
    <NavLink href="/services" section className="nav-link">Services</NavLink>
*/
export default function NavLink({ href, section = false, className, children, ...props }) {
  const pathname = usePathname();
  const exact = pathname === href;
  const active = exact || (section && pathname.startsWith(`${href}/`));

  return (
    <Link
      href={href}
      className={cn(className, active && "is-active")}
      aria-current={exact ? "page" : active ? "true" : undefined}
      {...props}
    >
      {children}
    </Link>
  );
}
