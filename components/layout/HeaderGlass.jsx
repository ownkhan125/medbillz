"use client";

import { useEffect } from "react";

/*
  Turns the fixed header into glass once the page is scrolled.
  Render it on a page that wants this look; it sets `data-scrolled` on
  <html> and removes it when the page is left. Styles are in styles/glass.css.

  Usage (in a page):
    <HeaderGlass />
*/
const SCROLL_OFFSET = 8;

export default function HeaderGlass() {
  useEffect(() => {
    const root = document.documentElement;

    function update() {
      root.toggleAttribute("data-scrolled", window.scrollY > SCROLL_OFFSET);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });

    return () => {
      window.removeEventListener("scroll", update);
      root.removeAttribute("data-scrolled");
    };
  }, []);

  return null;
}
