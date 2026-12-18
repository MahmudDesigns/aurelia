"use client";

/**
 * Before / after staging showcase — a draggable divider over two code-built
 * renderings of the same room: bare shell vs. the Aurelia staging.
 */
import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useRef, useState } from "react";
import { SectionHead } from "./ui";

function Scene({ staged }: { staged: boolean }) {
  return (
    <svg viewBox="0 0 1200 700" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`wall-${staged}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={staged ? "#F6F1E7" : "#E2DACB"} />
          <stop offset="100%" stopColor={staged ? "#EBE3D4" : "#D3CAB8"} />
        </linearGradient>
        <linearGradient id={`floor-${staged}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={staged ? "#C9BBA1" : "#BFB5A0"} />
          <stop offset="100%" stopColor={staged ? "#B3A488" : "#A99E88"} />
        </linearGradient>
        <linearGradient id={`win-${staged}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={staged ? "#C9A66B" : "#CFC7B4"} />
          <stop offset="100%" stopColor={staged ? "#1B4038" : "#9E9788"} />
        </linearGradient>
      </defs>

      <rect width="1200" height="700" fill={`url(#wall-${staged})`} />
      {/* window */}
      <rect x="700" y="90" width="420" height="360" fill={`url(#win-${staged})`} />
      <rect x="700" y="90" width="420" height="360" fill="none" stroke="#0F2B26" strokeWidth="9" />
      <rect x="906" y="90" width="9" height="360" fill="#0F2B26" />
      <rect x="700" y="266" width="420" height="8" fill="#0F2B26" opacity="0.8" />
      {/* floor */}
      <rect x="0" y="450" width="1200" height="250" fill={`url(#floor-${staged})`} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect key={i} x={i * 160} y="450" width="2" height="250" fill="#0F2B26" opacity="0.12" />
      ))}
      <rect x="0" y="446" width="1200" height="6" fill="#0F2B26" opacity="0.35" />

      {staged ? (
        <g>
          {/* rug */}
          <rect x="130" y="510" width="620" height="150" fill="#0F2B26" opacity="0.16" />
          <rect x="150" y="528" width="580" height="114" fill="none" stroke="#C9A66B" strokeWidth="3" opacity="0.8" />
          {/* sofa */}
          <rect x="170" y="418" width="440" height="96" rx="8" fill="#0F2B26" />
          <rect x="170" y="392" width="440" height="42" rx="12" fill="#1B4038" />
          <rect x="196" y="374" width="96" height="38" rx="8" fill="#C9A66B" />
          <rect x="308" y="374" width="96" height="38" rx="8" fill="#F6F1E7" />
          <rect x="420" y="374" width="96" height="38" rx="8" fill="#C9A66B" opacity="0.55" />
          {/* table */}
          <rect x="650" y="520" width="210" height="16" rx="3" fill="#0F2B26" />
          <rect x="668" y="536" width="9" height="64" fill="#0F2B26" />
          <rect x="836" y="536" width="9" height="64" fill="#0F2B26" />
          <circle cx="756" cy="512" r="14" fill="#C9A66B" />
          {/* lamp */}
          <rect x="60" y="330" width="7" height="240" fill="#0F2B26" />
          <path d="M34 330 h60 l-14 -62 h-32 Z" fill="#C9A66B" />
          {/* art */}
          <rect x="240" y="130" width="200" height="240" fill="none" stroke="#C9A66B" strokeWidth="5" />
          <rect x="258" y="148" width="164" height="204" fill="#0F2B26" opacity="0.8" />
          <path d="M258 300 L340 210 L422 300 Z" fill="#C9A66B" opacity="0.7" />
          {/* plant */}
          <rect x="1000" y="500" width="96" height="120" fill="#0F2B26" />
          <path d="M1048 500 C 1000 430, 1096 420, 1052 350 C 1116 402, 1104 476, 1048 500 Z" fill="#1B4038" />
          <path d="M1048 500 C 1104 444, 1140 500, 1160 458 C 1124 520, 1080 528, 1048 500 Z" fill="#14332d" />
        </g>
      ) : (
        <g>
          {/* bare shell: one chair, a cable, patchy light */}
          <rect x="420" y="470" width="150" height="90" fill="#0F2B26" opacity="0.35" />
          <rect x="430" y="452" width="130" height="24" fill="#0F2B26" opacity="0.45" />
          <path d="M60 640 C 220 600, 320 660, 470 620" fill="none" stroke="#0F2B26" strokeWidth="4" opacity="0.5" />
          <rect x="240" y="130" width="200" height="240" fill="none" stroke="#0F2B26" strokeWidth="3" opacity="0.3" />
          <rect x="80" y="560" width="140" height="70" fill="#0F2B26" opacity="0.2" />
          <rect x="900" y="600" width="180" height="46" fill="#0F2B26" opacity="0.22" />
        </g>
      )}
    </svg>
  );
}

export default function BeforeAfter() {
  const [pos, setPos] = useState(52);
  const [dragging, setDragging] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const setFrom = useCallback((clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.max(2, Math.min(98, ((clientX - r.left) / r.width) * 100)));
  }, []);

  return (
    <section id="staging" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:pl-[96px]">
        <SectionHead
          index="V"
          eyebrow="Before / After"
          title="A shell, then a ~home~."
          lede="Lot 06 arrived as a stripped concrete box with the services still on the wall. Eleven weeks of staging and a single lighting pass took it to first viewing — where it went to offer in nine days."
        />

        <div
          ref={box}
          className="relative mt-12 aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden border-gold-hair bg-forest-900 touch-none"
          onPointerDown={(e) => {
            setDragging(true);
            e.currentTarget.setPointerCapture(e.pointerId);
            setFrom(e.clientX);
          }}
          onPointerMove={(e) => dragging && setFrom(e.clientX)}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          role="slider"
          tabIndex={0}
          aria-label="Before and after comparison"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setPos((p) => Math.max(2, p - 4));
            if (e.key === "ArrowRight") setPos((p) => Math.min(98, p + 4));
          }}
        >
          {/* AFTER (base) */}
          <div className="absolute inset-0">
            <Scene staged />
          </div>
          {/* BEFORE (clipped) */}
          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            aria-hidden
          >
            <Scene staged={false} />
          </div>

          {/* labels */}
          <span className="label-sm absolute left-4 top-4 border border-ivory/25 bg-forest-900/70 px-3 py-2 text-ivory/85 backdrop-blur">
            Before · bare shell
          </span>
          <span className="label-sm absolute right-4 top-4 border border-gold/50 bg-forest-900/70 px-3 py-2 text-gold-soft backdrop-blur">
            After · staged by Aurelia
          </span>

          {/* handle */}
          <motion.div
            className="absolute inset-y-0 w-px bg-gold"
            style={{ left: `${pos}%` }}
            transition={reduce ? { duration: 0 } : undefined}
          >
            <div className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-gold bg-forest-900/85 backdrop-blur">
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-gold" aria-hidden>
                <path
                  d="M9 6 4 12l5 6M15 6l5 6-5 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-forest-900/50 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-forest-900/50 to-transparent" />
          </motion.div>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {[
            ["11 weeks", "shell to first viewing"],
            ["9 days", "first viewing to offer"],
            ["+34%", "against the street average"],
          ].map(([k, v]) => (
            <div key={k} className="border-t border-line pt-4">
              <p className="num text-[clamp(1.4rem,2.6vw,1.9rem)] text-ink">{k}</p>
              <p className="label mt-2 text-ink-mute">{v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
