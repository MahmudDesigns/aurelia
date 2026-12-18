"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Custom cursor: a gold ring with a soft glow that blooms into a
 * "View" plate over property cards. Desktop pointers only.
 */
export default function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 520, damping: 40, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 520, damping: 40, mass: 0.5 });
  const [mode, setMode] = useState<"default" | "view" | "link">("default");
  const [enabled, setEnabled] = useState(false);
  const [down, setDown] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    setEnabled(true);

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cursor='view'],[data-cursor='link'],a,button",
      );
      if (!t) setMode("default");
      else setMode(t.dataset.cursor === "view" ? "view" : "link");
    };
    const dn = () => setDown(true);
    const up = () => setDown(false);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", dn);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", dn);
      window.removeEventListener("pointerup", up);
    };
  }, [x, y]);

  if (!enabled) return null;

  const isView = mode === "view";

  return (
    <>
      {/* Glow layer */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9998] h-32 w-32 rounded-full"
        style={{
          x: sx,
          y: sy,
          translateX: "-50%",
          translateY: "-50%",
          background:
            "radial-gradient(circle, rgba(201,166,107,0.30) 0%, rgba(201,166,107,0) 68%)",
        }}
      />
      {/* Ring / plate */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] flex items-center justify-center rounded-full border border-gold/70"
        style={{
          x: sx,
          y: sy,
          translateX: "-50%",
          translateY: "-50%",
          background: isView ? "rgba(15,43,38,0.82)" : "rgba(201,166,107,0.06)",
          backdropFilter: isView ? "blur(6px)" : "none",
        }}
        animate={{
          width: isView ? 84 : mode === "link" ? 46 : 26,
          height: isView ? 84 : mode === "link" ? 46 : 26,
          scale: down ? 0.88 : 1,
          opacity: 1,
        }}
        transition={{ type: "spring", stiffness: 340, damping: 26 }}
      >
        <AnimatePresence>
          {isView && (
            <motion.span
              key="view"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28 }}
              className="label-sm text-gold-soft"
            >
              View
            </motion.span>
          )}
        </AnimatePresence>
        {mode === "link" && !isView && (
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
        )}
      </motion.div>
    </>
  );
}
