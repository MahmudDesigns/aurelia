"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

const MARKS: [string, string][] = [
  ["Cover", "cover"],
  ["Residences", "residences"],
  ["Atlas", "atlas"],
  ["Tour", "tour"],
  ["Valuation", "calculator"],
  ["Guide", "guides"],
  ["Enquire", "viewing"],
];

/**
 * The fore-edge: a fixed left spine carrying a rotated section label and a
 * hairline gold rule that tracks scroll progress through the catalogue.
 */
export default function Spine() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const [active, setActive] = useState("Cover");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 240);
      const mid = window.innerHeight * 0.38;
      let current = MARKS[0][0];
      for (const [label, id] of MARKS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= mid) current = label;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-40 hidden h-screen w-[72px] xl:block"
      style={{ opacity: visible ? 1 : 0, transition: "opacity .6s ease" }}
    >
      <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-line" />
      <motion.div
        className="absolute left-1/2 top-0 w-px origin-top -translate-x-1/2"
        style={{
          height: "100%",
          scaleY: progress,
          background: "linear-gradient(180deg,#C9A66B,#A8874F)",
        }}
      />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative flex h-[280px] w-[72px] items-center justify-center">
          <span
            key={active}
            className="label whitespace-nowrap text-gold-deep"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            {active}
          </span>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <span
          className="label-sm text-ink-mute"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          MMXXVI
        </span>
      </div>
    </div>
  );
}
