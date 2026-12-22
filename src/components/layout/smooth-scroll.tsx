"use client";

import * as React from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Eases mouse-wheel scrolling of the page. Touch and keyboard scrolling stay native, and it is off
 * entirely for people who ask for reduced motion.
 */
export function SmoothScroll() {
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      // Scrollable boxes inside the page (chat, resume) keep their own scrolling.
      allowNestedScroll: true,
      // Leave the wheel alone if something already handled it (project cards, dialogs) or the page is locked (intro).
      virtualScroll: ({ event }) =>
        !event.defaultPrevented &&
        document.documentElement.style.overflow !== "hidden" &&
        !document.body.hasAttribute("data-scroll-locked"),
    });
    return () => lenis.destroy();
  }, []);

  return null;
}
