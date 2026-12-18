"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useRef } from "react";
import { Counter, EASE, Magnetic, SplitHeading } from "./ui";
import { scrollToId } from "@/lib/smooth";

/* A code-built skyline: layered ridge silhouettes that parallax apart. */
function Skyline() {
  return (
    <svg
      viewBox="0 0 1200 420"
      className="absolute inset-x-0 bottom-0 h-[62%] w-full"
      preserveAspectRatio="none"
      aria-hidden
      focusable="false"
    >
      <defs>
        <linearGradient id="ridge1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#163a33" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#0a1f1b" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="ridge2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f2b26" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#0a1f1b" />
        </linearGradient>
        <linearGradient id="goldfade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#C9A66B" stopOpacity="0" />
          <stop offset="50%" stopColor="#C9A66B" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#C9A66B" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* far ridge */}
      <path
        fill="url(#ridge1)"
        d="M0 420 L0 300 L60 296 L74 250 L88 296 L150 292 L168 236 L186 292 L250 288 L268 264 L286 288 L360 284 L378 244 L396 284 L470 280 L492 214 L514 280 L590 276 L610 246 L630 276 L700 272 L722 226 L744 272 L820 268 L840 248 L860 268 L930 264 L952 218 L974 264 L1050 260 L1070 236 L1090 260 L1160 256 L1200 250 L1200 420 Z"
      />
      {/* near ridge */}
      <path
        fill="url(#ridge2)"
        d="M0 420 L0 350 L80 346 L96 316 L112 346 L200 342 L222 300 L244 342 L330 338 L352 312 L374 338 L460 334 L486 286 L512 334 L600 330 L624 302 L648 330 L740 326 L766 282 L792 326 L880 322 L904 296 L928 322 L1020 318 L1046 288 L1070 318 L1160 314 L1200 308 L1200 420 Z"
      />
      {/* hairline horizon */}
      <rect x="0" y="332" width="1200" height="1" fill="url(#goldfade)" opacity="0.55" />
    </svg>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const plateY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "14%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-8%"]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, reduce ? 1 : 0.15]);

  return (
    <section
      id="cover"
      ref={ref}
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-forest-900 pt-32 pb-10 text-ivory grain"
    >
      {/* Photographic plate, bled to the right edge */}
      <motion.div style={{ y: plateY }} className="absolute inset-0 -z-10">
        <img
          src="/images/hero-estate.jpg"
          alt="A cliffside estate at golden hour"
          className="h-[112%] w-full object-cover object-[68%_50%]"
          fetchPriority="high"
        />
      </motion.div>

      {/* Forest-to-gold gradient washes */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(100deg, #0A1F1B 0%, rgba(10,31,27,0.94) 34%, rgba(15,43,38,0.62) 58%, rgba(15,43,38,0.18) 82%, rgba(201,166,107,0.16) 100%)",
        }}
      />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(70% 60% at 88% 12%, rgba(201,166,107,0.42), transparent 68%)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 -z-10 h-1/3"
        style={{ background: "linear-gradient(180deg, transparent, rgba(10,31,27,0.9))" }}
      />

      <motion.div
        style={{ y: textY, opacity: fade }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 xl:pl-[96px]"
      >
        <div className="grid grid-cols-12 items-end gap-y-10">
          <div className="col-span-12 lg:col-span-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.15 }}
              className="flex items-center gap-4"
            >
              <span className="h-px w-12 bg-gold" />
              <span className="label text-gold-soft">
                Winter Plate · MMXXVI · Nine Residences
              </span>
            </motion.div>

            <h1 className="mt-7 text-[clamp(2.7rem,7.4vw,6.6rem)] leading-[0.98] tracking-[-0.02em]">
              <SplitHeading
                as="h1"
                text="Rare homes, ~held~ quietly."
                delay={0.35}
                stagger={0.07}
                className="block text-ivory"
              />
              <motion.span
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1.05, ease: EASE }}
                className="mt-2 block font-display text-[clamp(1.05rem,2vw,1.6rem)] italic leading-snug text-ivory/70"
              >
                Villas, penthouses and waterfront estates — catalogued,
                <br className="hidden sm:block" /> surveyed and represented with discretion.
              </motion.span>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.3, ease: EASE }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Magnetic>
                <button
                  onClick={() => scrollToId("residences")}
                  className="btn-gold label px-7 py-4"
                  data-cursor="link"
                >
                  View the Plate
                </button>
              </Magnetic>
              <button
                onClick={() => scrollToId("tour")}
                className="btn-outline label px-7 py-4 text-ivory"
                data-cursor="link"
              >
                Enter the Tour
              </button>
            </motion.div>
          </div>

          {/* Floating stat plaque */}
          <motion.aside
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.45, ease: EASE }}
            className="col-span-12 lg:col-span-4 lg:pl-8"
          >
            <div className="border-gold-hair relative bg-forest-900/55 p-6 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <span className="label text-gold-soft">By the numbers</span>
                <span className="label-sm text-ivory/45">AE · 2026</span>
              </div>
              <div className="rule my-4" />
              <dl className="space-y-3.5">
                {[
                  ["Sold since 2004", 412, " homes"],
                  ["Aggregate value", 9.6, "B"],
                  ["Countries", 14, ""],
                  ["Years advising", 22, ""],
                ].map(([label, val, suffix]) => (
                  <div key={label as string} className="flex items-baseline justify-between gap-4">
                    <dt className="label-sm text-ivory/55">{label as string}</dt>
                    <dd className="num text-[19px] text-gold-soft">
                      <Counter
                        to={val as number}
                        duration={2.2}
                        format={(n) =>
                          (val as number) >= 1000
                            ? Math.round(n).toLocaleString("en-US")
                            : (val as number) % 1 !== 0
                              ? n.toFixed(1)
                              : Math.round(n).toString()
                        }
                      />
                      {suffix as string}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="rule my-4" />
              <p className="text-[13px] leading-relaxed text-ivory/55">
                Six in ten of the homes we sell are never advertised.
              </p>
            </div>
          </motion.aside>
        </div>

        {/* Scroll cue */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.9, duration: 0.8 }}
          onClick={() => scrollToId("press")}
          aria-label="Scroll to press"
          className="group mt-12 flex items-center gap-3 text-ivory/55 transition-colors hover:text-gold-soft"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full border border-ivory/25 transition-colors group-hover:border-gold">
            <ArrowDown className="h-4 w-4" strokeWidth={1.4} />
          </span>
          <span className="label-sm">Scroll</span>
          <span className="h-px w-16 overflow-hidden bg-ivory/20">
            <span className="shimmer-line block h-full w-full" />
          </span>
        </motion.button>
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 xl:pl-[96px]">
        <div className="rule mt-10 opacity-40" />
      </div>
      <div className="pointer-events-none absolute inset-0 z-0">
        <Skyline />
      </div>
    </section>
  );
}
