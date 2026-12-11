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
const CLEAR_HEADER_PATHS = ["/"];

export default function HeaderFrame({ className, children }) {
  const clear = CLEAR_HEADER_PATHS.includes(usePathname());

  return <header className={cn("site-header", clear && "site-header-clear", className)}>{children}</header>;
}
