"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { setLenis } from "@/lib/smooth";

/**
 * Buttery smooth scrolling via Lenis. Disabled entirely when the visitor
 * asks for reduced motion — the page then behaves like any normal document.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
    });
    setLenis(lenis);

    let frame = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    // Pause while a modal is open so background scroll cannot trap the page.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") lenis.start();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKey);
      setLenis(null);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
