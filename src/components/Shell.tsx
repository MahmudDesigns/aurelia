"use client";

/** Client shell: motion config, smooth scroll, cursor, spine and navbar. */
import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import SmoothScroll from "./SmoothScroll";
import Cursor from "./Cursor";
import Spine from "./Spine";
import Navbar from "./Navbar";

export default function Shell({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <Cursor />
        <Spine />
        <Navbar />
        {children}
      </SmoothScroll>
    </MotionConfig>
  );
}
