"use client";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

/*
  The <header> element of the site. On a page that starts with the dark hero
  it gets .site-header-clear: no background until the page is scrolled
  (styles/layout.css). The path is known on the server too, so there is no flash.

  Usage (in Header.jsx):
    <HeaderFrame>...</HeaderFrame>
*/

// Pages whose first section is the dark hero.
const CLEAR_HEADER_PATHS = [
  "/",
  "/about",
  "/how-we-work",
  "/weekly-reporting",
  "/free-billing-audit",
  "/get-started",
  "/contact",
  "/faq",
  "/services",
  "/services/medical-billing-management",
  "/services/revenue-cycle-management",
  "/services/medical-coding",
  "/services/medical-credentialing",
  "/services/accounts-receivable",
  "/services/front-office-management",
  "/services/billing-analytics",
  "/specialties",
  "/resources",
  "/case-study",
  "/privacy-hipaa",
  "/privacy-policy",
  "/thank-you",
];

export default function HeaderFrame({ className, children }) {
  const clear = CLEAR_HEADER_PATHS.includes(usePathname());

  return <header className={cn("site-header", clear && "site-header-clear", className)}>{children}</header>;
}
