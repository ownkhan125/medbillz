"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Phone, X } from "lucide-react";
import NavLink from "@/components/layout/NavLink";
import Button from "@/components/ui/Button";
import { ScrollSmoother } from "@/lib/gsap";

/*
  The menu button and slide-down menu for small screens (hidden on desktop).
  While the menu is open the page behind it is dimmed and does not scroll.
  Styles are in styles/navigation.css.

  Usage (inside the header):
    <MobileMenu />
*/
export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // Lock the page scroll and listen for Escape while the menu is open.
  useEffect(() => {
    if (!open) return;

    const root = document.documentElement;
    const smoother = ScrollSmoother.get();
    const closeOnEscape = (event) => event.key === "Escape" && setOpen(false);

    root.style.overflow = "hidden";
    smoother?.paused(true);
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      root.style.overflow = "";
      smoother?.paused(false);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <div className="mobile-menu">
      <button
        type="button"
        className="mobile-menu-button"
        aria-expanded={open}
        aria-controls="mobile-menu-panel"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            key="backdrop"
            className="mobile-menu-backdrop"
            aria-hidden="true"
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          />
        )}
        {open && (
          <motion.nav
            key="panel"
            id="mobile-menu-panel"
            className="mobile-menu-panel"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <NavLink href="/" className="mobile-menu-link" onClick={close}>
              Home
            </NavLink>
            <NavLink href="/services" section className="mobile-menu-link" onClick={close}>
              Services Suite
            </NavLink>
            <NavLink href="/specialties" className="mobile-menu-link" onClick={close}>
              Specialties (18+)
            </NavLink>
            <NavLink href="/how-we-work" className="mobile-menu-link" onClick={close}>
              How We Work
            </NavLink>
            <NavLink href="/weekly-reporting" className="mobile-menu-link" onClick={close}>
              Weekly Reporting
            </NavLink>
            <NavLink href="/resources" className="mobile-menu-link" onClick={close}>
              Case Studies
            </NavLink>
            <NavLink href="/about" className="mobile-menu-link" onClick={close}>
              About Us
            </NavLink>
            <NavLink href="/faq" className="mobile-menu-link" onClick={close}>
              FAQ
            </NavLink>
            <NavLink href="/contact" className="mobile-menu-link" onClick={close}>
              Contact
            </NavLink>

            {/* From sm up the same button is already in the header bar. */}
            <Button href="/free-billing-audit" variant="accent" className="mt-4 w-full sm:hidden" onClick={close}>
              Find My Missing Revenue
            </Button>
            <a href="tel:+12673863343" className="mobile-menu-phone">
              <Phone aria-hidden="true" />
              (267) 386-3343
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
