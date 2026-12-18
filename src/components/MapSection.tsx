"use client";

/**
 * The Aurelia Atlas — a code-built chart (no map API): hand-drawn continent
 * silhouettes, a gold graticule, and pins that highlight the matching lot
 * and scroll its card into view.
 */
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { listings } from "@/data/listings";
import { EASE, Reveal, SectionHead } from "./ui";
import { scrollToId } from "@/lib/smooth";

/* Stylised landmasses, drawn as flat catalogue silhouettes. */
const LAND = [
  // North America
  "M55 95 L120 70 L200 78 L250 95 L275 120 L262 150 L240 165 L225 195 L205 205 L190 185 L165 175 L140 160 L110 145 L80 130 L60 115 Z",
  // Greenland
  "M300 45 L342 40 L352 70 L320 86 L296 64 Z",
  // South America
  "M245 225 L275 214 L296 240 L288 286 L272 331 L258 376 L243 396 L231 360 L227 310 L235 264 Z",
  // Europe
  "M468 96 L505 82 L546 85 L576 95 L592 116 L570 136 L545 141 L520 151 L495 146 L474 130 L460 112 Z",
  // British Isles
  "M455 88 L472 82 L476 104 L462 110 Z",
  // Africa
  "M480 166 L526 155 L571 161 L596 186 L590 236 L565 286 L540 331 L515 346 L497 315 L484 265 L471 214 Z",
  // Asia
  "M576 90 L640 74 L720 71 L801 85 L861 105 L881 136 L855 166 L810 181 L775 206 L745 236 L716 241 L690 215 L655 196 L620 176 L596 150 L586 120 Z",
  // India
  "M686 198 L716 194 L713 236 L698 256 L684 230 Z",
  // Malay archipelago
  "M742 244 L792 239 L824 256 L800 277 L756 269 Z",
  // Australia
  "M790 300 L851 291 L886 316 L875 351 L830 363 L794 340 Z",
  // Japan
  "M854 130 L873 117 L881 141 L865 156 Z",
];

export default function MapSection() {
  const [hover, setHover] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const active = listings.find((l) => l.id === (hover ?? selected)) ?? null;

  const go = (id: string) => {
    setSelected(id);
    const card = document.getElementById(`plate-${id}`);
    if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
    else scrollToId("residences");
  };

  return (
    <section id="atlas" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:pl-[96px]">
        <SectionHead
          index="III"
          eyebrow="The Atlas"
          title="Fourteen countries, ~one~ register."
          lede="A chart of where our clients actually live. Select a marker to jump to the residence on the plate; the register updates as holdings change."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          {/* Chart */}
          <div className="border-gold-hair relative overflow-hidden bg-forest-900 p-3 sm:p-5">
            <svg viewBox="0 0 1000 500" className="w-full" role="img" aria-label="Chart of featured locations">
              <defs>
                <radialGradient id="seaGlow" cx="50%" cy="42%" r="70%">
                  <stop offset="0%" stopColor="#163a33" />
                  <stop offset="100%" stopColor="#0a1f1b" />
                </radialGradient>
                <linearGradient id="landFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1e4b41" />
                  <stop offset="100%" stopColor="#14332d" />
                </linearGradient>
                <pattern id="grat" width="50" height="50" patternUnits="userSpaceOnUse">
                  <path d="M50 0H0V50" fill="none" stroke="#C9A66B" strokeWidth="0.5" opacity="0.14" />
                </pattern>
              </defs>

              <rect width="1000" height="500" fill="url(#seaGlow)" />
              <rect width="1000" height="500" fill="url(#grat)" />

              {/* equator + prime meridian */}
              <path d="M0 250H1000" stroke="#C9A66B" strokeWidth="0.8" opacity="0.35" strokeDasharray="6 8" />
              <path d="M500 0V500" stroke="#C9A66B" strokeWidth="0.8" opacity="0.35" strokeDasharray="6 8" />

              {LAND.map((d, i) => (
                <path
                  key={i}
                  d={d}
                  fill="url(#landFill)"
                  stroke="#C9A66B"
                  strokeOpacity="0.35"
                  strokeWidth="0.9"
                />
              ))}

              {/* Pins */}
              {listings.map((l) => {
                const on = (hover ?? selected) === l.id;
                return (
                  <g
                    key={l.id}
                    transform={`translate(${l.map.x} ${l.map.y})`}
                    className="cursor-pointer"
                    onClick={() => go(l.id)}
                    onMouseEnter={() => setHover(l.id)}
                    onMouseLeave={() => setHover(null)}
                    tabIndex={0}
                    role="button"
                    aria-label={`${l.title}, ${l.location}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        go(l.id);
                      }
                    }}
                  >
                    <circle r="22" fill="transparent" />
                    <circle
                      r={on ? 16 : 0}
                      fill="#C9A66B"
                      opacity="0.18"
                      style={{ transition: "r .35s cubic-bezier(.22,.68,.16,1)" }}
                    />
                    <circle
                      r={on ? 7 : 5}
                      fill={on ? "#C9A66B" : "#F6F1E7"}
                      stroke="#0A1F1B"
                      strokeWidth="1.5"
                      style={{ transition: "all .3s ease" }}
                    />
                    <line
                      x1="0"
                      y1={on ? -26 : -16}
                      x2="0"
                      y2="0"
                      stroke="#C9A66B"
                      strokeWidth="1"
                      opacity={on ? 0.9 : 0.45}
                      style={{ transition: "all .3s ease" }}
                    />
                    <text
                      y={on ? -34 : -24}
                      textAnchor="middle"
                      fill={on ? "#F0E2C6" : "#F6F1E7"}
                      opacity={on ? 1 : 0.6}
                      style={{
                        font: "500 13px var(--font-mono, monospace)",
                        letterSpacing: "0.08em",
                        transition: "all .3s ease",
                      }}
                    >
                      {l.lot.replace("Lot ", "")}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-1">
              <span className="label-sm text-ivory/45">Aurelia Atlas · equirectangular, schematic</span>
              <span className="label-sm text-gold-soft">Select a marker</span>
            </div>
          </div>

          {/* Readout */}
          <div className="flex flex-col">
            <AnimatePresence mode="wait">
              {active ? (
                <motion.article
                  key={active.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="flex h-full flex-col border border-line bg-surface-2/70 p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="label text-gold-deep">{active.lot}</span>
                    <span className="label-sm text-ink-mute">{active.ref}</span>
                  </div>
                  <div className="rule my-4" />
                  <div className="relative mb-5 overflow-hidden" style={{ aspectRatio: "16 / 9" }}>
                    <img
                      src={active.image}
                      alt={active.title}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                    <span
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(10,31,27,0.1), rgba(10,31,27,0.7))",
                      }}
                    />
                    <span className="label-sm absolute bottom-3 left-3 text-ivory/90">
                      {active.location}
                    </span>
                  </div>
                  <h3 className="font-display text-[26px] leading-tight text-ink">{active.title}</h3>
                  <p className="mt-3 text-[14.5px] leading-[1.75] text-ink-soft">{active.blurb}</p>
                  <div className="rule my-5" />
                  <dl className="grid grid-cols-3 gap-3">
                    {[
                      ["Guide", active.priceLabel],
                      ["Beds", String(active.beds)],
                      ["Sq ft", active.sqft.toLocaleString("en-US")],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <dt className="label-sm text-ink-mute">{k}</dt>
                        <dd className="num mt-1 text-[14px] text-ink">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <button
                    onClick={() => go(active.id)}
                    className="btn-gold label mt-6 w-full py-3.5"
                    data-cursor="link"
                  >
                    Open on the plate
                  </button>
                </motion.article>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex h-full flex-col justify-between border border-dashed border-line p-6"
                >
                  <div>
                    <span className="label text-ink-mute">Readout</span>
                    <div className="rule my-4" />
                    <p className="font-display text-[clamp(1.3rem,2.4vw,1.8rem)] leading-snug text-ink">
                      Hover a marker to read the holding behind it.
                    </p>
                    <p className="mt-4 text-[14.5px] leading-[1.75] text-ink-soft">
                      Nine residences across five regions, each with a partner on the ground and a
                      notary we have worked with for a decade.
                    </p>
                  </div>
                  <ul className="mt-8 space-y-2.5">
                    {listings.slice(0, 5).map((l) => (
                      <li key={l.id}>
                        <button
                          onMouseEnter={() => setHover(l.id)}
                          onMouseLeave={() => setHover(null)}
                          onClick={() => go(l.id)}
                          className="flex w-full items-center justify-between border-b border-line pb-2 text-left transition-colors hover:border-gold"
                        >
                          <span className="text-[14.5px] text-ink">{l.title}</span>
                          <span className="label-sm text-ink-mute">{l.location}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            {["Europe", "Middle East", "Asia", "Americas", "Africa"].map((r) => (
              <span key={r} className="label flex items-center gap-2 text-ink-mute">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                {r}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
