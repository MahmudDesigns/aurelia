"use client";

/** Neighbourhood guide — animated tabs with distance readouts. */
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { neighborhoodGuide } from "@/data/listings";
import { EASE, Reveal, SectionHead } from "./ui";

export default function Neighborhood() {
  const [tab, setTab] = useState(neighborhoodGuide[0].id);
  const active = neighborhoodGuide.find((t) => t.id === tab)!;

  return (
    <section id="guides" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:pl-[96px]">
        <SectionHead
          index="VII"
          eyebrow="Neighbourhood"
          title="The ~twenty~-minute radius."
          lede="What sits within a twenty-minute drive of the front gate — the school run, the market, the restaurant that will not take a booking. Distances measured door to door at eight in the morning."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          {/* District plan — code-built */}
          <Reveal>
            <div className="border-gold-hair relative overflow-hidden bg-forest-900 p-4">
              <svg viewBox="0 0 400 460" className="w-full" role="img" aria-label="Schematic district plan">
                <defs>
                  <pattern id="blocks" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M40 0H0V40" fill="none" stroke="#C9A66B" strokeWidth="0.5" opacity="0.16" />
                  </pattern>
                  <radialGradient id="halo" cx="50%" cy="45%" r="55%">
                    <stop offset="0%" stopColor="#1B4038" />
                    <stop offset="100%" stopColor="#0A1F1B" />
                  </radialGradient>
                </defs>
                <rect width="400" height="460" fill="url(#halo)" />
                <rect width="400" height="460" fill="url(#blocks)" />
                {/* coast */}
                <path
                  d="M0 300 C 70 286, 130 330, 190 318 C 258 304, 320 344, 400 326 L400 460 L0 460 Z"
                  fill="#163a33"
                  stroke="#C9A66B"
                  strokeOpacity="0.4"
                />
                {/* roads */}
                <path d="M-10 120 C 120 140, 240 96, 410 130" fill="none" stroke="#F6F1E7" strokeOpacity="0.35" strokeWidth="3" />
                <path d="M60 -10 C 90 140, 70 280, 120 470" fill="none" stroke="#F6F1E7" strokeOpacity="0.28" strokeWidth="3" />
                <path d="M300 -10 C 280 120, 320 260, 290 470" fill="none" stroke="#F6F1E7" strokeOpacity="0.28" strokeWidth="2" />
                <path d="M-10 230 C 140 250, 260 210, 410 244" fill="none" stroke="#C9A66B" strokeOpacity="0.6" strokeWidth="2" strokeDasharray="8 8" />
                {/* park */}
                <path d="M150 150 C 210 138, 250 178, 236 224 C 222 268, 160 268, 140 230 C 126 200, 128 162, 150 150 Z" fill="#1B4038" stroke="#C9A66B" strokeOpacity="0.4" />
                {/* the residence */}
                <g transform="translate(200 214)">
                  <circle r="26" fill="#C9A66B" opacity="0.16" />
                  <circle r="14" fill="#C9A66B" opacity="0.3" />
                  <path d="M0 -11 L10 8 L-10 8 Z" fill="#F6F1E7" stroke="#C9A66B" strokeWidth="1.5" />
                </g>
                {/* POIs */}
                {[
                  [78, 96, "School"],
                  [318, 168, "Marina"],
                  [126, 356, "Market"],
                  [330, 300, "Clinic"],
                  [214, 62, "Station"],
                ].map(([x, y, l]) => (
                  <g key={l as string} transform={`translate(${x} ${y})`}>
                    <circle r="7" fill="#0A1F1B" stroke="#C9A66B" strokeWidth="1.5" />
                    <circle r="2.5" fill="#C9A66B" />
                    <text
                      y="24"
                      textAnchor="middle"
                      fill="#F6F1E7"
                      opacity="0.72"
                      style={{ font: "400 11px var(--font-mono, monospace)", letterSpacing: "0.12em" }}
                    >
                      {l as string}
                    </text>
                  </g>
                ))}
                {/* rings */}
                {[70, 130].map((r) => (
                  <circle key={r} cx="200" cy="214" r={r} fill="none" stroke="#C9A66B" strokeOpacity="0.3" strokeDasharray="4 7" />
                ))}
              </svg>
              <div className="mt-3 flex items-center justify-between px-1">
                <span className="label-sm text-ivory/45">District plan · schematic</span>
                <span className="label-sm text-gold-soft">10 / 20 min</span>
              </div>
            </div>
          </Reveal>

          {/* Tabs */}
          <div>
            <div
              role="tablist"
              aria-label="Neighbourhood categories"
              className="flex flex-wrap gap-1 border-b border-line"
            >
              {neighborhoodGuide.map((t) => {
                const on = t.id === tab;
                return (
                  <button
                    key={t.id}
                    role="tab"
                    aria-selected={on}
                    aria-controls={`panel-${t.id}`}
                    id={`tab-${t.id}`}
                    onClick={() => setTab(t.id)}
                    className={`label relative px-4 py-3.5 transition-colors duration-300 ${
                      on ? "text-ink" : "text-ink-mute hover:text-ink"
                    }`}
                  >
                    {t.label}
                    <span
                      className="absolute inset-x-2 -bottom-px h-px origin-left bg-gold transition-transform duration-500 ease-[cubic-bezier(.22,.68,.16,1)]"
                      style={{ transform: on ? "scaleX(1)" : "scaleX(0)" }}
                    />
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                id={`panel-${active.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${active.id}`}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="pt-7"
              >
                <p className="max-w-[62ch] font-display text-[clamp(1.1rem,2vw,1.4rem)] italic leading-[1.55] text-ink">
                  {active.intro}
                </p>

                <ul className="mt-8">
                  {active.items.map((it, i) => (
                    <motion.li
                      key={it.name}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + i * 0.06, duration: 0.5, ease: EASE }}
                      className="group flex items-baseline gap-4 border-b border-line py-4"
                    >
                      <span className="num w-8 shrink-0 text-[12px] text-gold-deep">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15.5px] text-ink transition-colors group-hover:text-gold-deep">
                          {it.name}
                        </span>
                        <span className="label-sm mt-1 block text-ink-mute">{it.detail}</span>
                      </span>
                      <span className="num shrink-0 text-[13px] text-ink">{it.dist}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
