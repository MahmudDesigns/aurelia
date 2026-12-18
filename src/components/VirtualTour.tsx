"use client";

/**
 * Pseudo-360 virtual tour: four rooms, each a layered SVG/CSS scene that
 * pans under a drag (or arrow keys). Hotspots jump between rooms.
 */
import { AnimatePresence, motion } from "framer-motion";
import { MoveHorizontal } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as RPointerEvent,
  type ReactNode,
} from "react";
import { EASE, SectionHead } from "./ui";

type Room = {
  id: string;
  name: string;
  note: string;
  /** horizon offset, so each room pans at its own depth */
  depth: number;
  render: (shift: number) => ReactNode;
};

/* --- Scene builders: everything drawn, nothing photographed --- */
function LivingRoom({ shift }: { shift: number }) {
  return (
    <svg viewBox="0 0 1200 620" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="livingWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F6F1E7" />
          <stop offset="100%" stopColor="#EBE3D4" />
        </linearGradient>
      </defs>
      <rect width="1200" height="620" fill="url(#livingWall)" />
      <g transform={`translate(${-shift * 0.35} 0)`}>
        <rect x="-200" y="0" width="1600" height="620" fill="#EFE7D8" />
        {/* window wall */}
        <rect x="-200" y="60" width="1600" height="330" fill="#163a33" />
        <rect x="-200" y="60" width="1600" height="330" fill="url(#glass)" opacity="0.5" />
        <defs>
          <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C9A66B" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#0F2B26" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#F0E2C6" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D8CDB9" />
            <stop offset="100%" stopColor="#C4B79F" />
          </linearGradient>
        </defs>
        {/* mullions */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect key={i} x={-160 + i * 230} y="60" width="7" height="330" fill="#0F2B26" opacity="0.85" />
        ))}
        <rect x="-200" y="386" width="1600" height="8" fill="#0F2B26" />
        {/* sea band */}
        <rect x="-200" y="300" width="1600" height="88" fill="#1B4038" opacity="0.65" />
        {/* floor */}
        <rect x="-200" y="394" width="1600" height="230" fill="url(#floor)" />
        {/* rug */}
        <rect x="180" y="470" width="700" height="120" fill="#0F2B26" opacity="0.14" />
        {/* sofa */}
        <rect x="240" y="418" width="420" height="78" rx="6" fill="#0F2B26" opacity="0.9" />
        <rect x="240" y="396" width="420" height="34" rx="8" fill="#1B4038" />
        <rect x="264" y="386" width="86" height="30" rx="6" fill="#C9A66B" opacity="0.85" />
        <rect x="366" y="386" width="86" height="30" rx="6" fill="#EBE3D4" />
        <rect x="468" y="386" width="86" height="30" rx="6" fill="#C9A66B" opacity="0.55" />
        {/* coffee table */}
        <rect x="700" y="470" width="190" height="14" rx="3" fill="#0F2B26" />
        <rect x="716" y="484" width="8" height="52" fill="#0F2B26" />
        <rect x="866" y="484" width="8" height="52" fill="#0F2B26" />
        {/* floor lamp */}
        <rect x="980" y="300" width="6" height="220" fill="#0F2B26" />
        <path d="M956 300 h56 l-12 -56 h-32 Z" fill="#C9A66B" opacity="0.9" />
        {/* art */}
        <rect x="60" y="140" width="150" height="190" fill="none" stroke="#C9A66B" strokeWidth="4" />
        <rect x="76" y="156" width="118" height="158" fill="#0F2B26" opacity="0.75" />
      </g>
    </svg>
  );
}

function Kitchen({ shift }: { shift: number }) {
  return (
    <svg viewBox="0 0 1200 620" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="kitWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EBE3D4" />
          <stop offset="100%" stopColor="#DED3C0" />
        </linearGradient>
        <linearGradient id="kitFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0F2B26" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#0A1F1B" />
        </linearGradient>
      </defs>
      <rect width="1200" height="620" fill="url(#kitWall)" />
      <g transform={`translate(${-shift * 0.35} 0)`}>
        <rect x="-200" y="440" width="1600" height="180" fill="url(#kitFloor)" opacity="0.9" />
        {/* tall units */}
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect x={-140 + i * 300} y="80" width="286" height="360" fill="#F6F1E7" stroke="#D8CDB9" />
            <rect x={-140 + i * 300} y="80" width="286" height="8" fill="#C9A66B" opacity="0.7" />
            <rect x={-140 + i * 300 + 132} y="180" width="22" height="4" fill="#0F2B26" opacity="0.5" />
            <rect x={-140 + i * 300 + 132} y="320" width="22" height="4" fill="#0F2B26" opacity="0.5" />
          </g>
        ))}
        {/* island */}
        <rect x="230" y="330" width="740" height="130" fill="#0F2B26" />
        <rect x="216" y="316" width="768" height="20" fill="#C9A66B" opacity="0.9" />
        <rect x="300" y="360" width="150" height="76" fill="#163a33" />
        <rect x="500" y="360" width="150" height="76" fill="#163a33" />
        <rect x="700" y="360" width="150" height="76" fill="#163a33" />
        {/* pendants */}
        {[360, 600, 840].map((x) => (
          <g key={x}>
            <rect x={x} y="0" width="3" height="120" fill="#0F2B26" />
            <path d={`M${x - 34} 120 h70 l-16 46 h-38 Z`} fill="#C9A66B" />
            <circle cx={x + 1} cy="176" r="16" fill="#F0E2C6" opacity="0.85" />
          </g>
        ))}
        {/* window slot */}
        <rect x="1000" y="120" width="420" height="240" fill="#1B4038" />
        <rect x="1000" y="120" width="420" height="240" fill="none" stroke="#C9A66B" strokeWidth="5" />
      </g>
    </svg>
  );
}

function Bedroom({ shift }: { shift: number }) {
  return (
    <svg viewBox="0 0 1200 620" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="bedWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0F2B26" />
          <stop offset="100%" stopColor="#163a33" />
        </linearGradient>
        <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C9A66B" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#0F2B26" />
        </linearGradient>
      </defs>
      <rect width="1200" height="620" fill="url(#bedWall)" />
      <g transform={`translate(${-shift * 0.35} 0)`}>
        {/* headboard wall */}
        <rect x="-200" y="40" width="1600" height="420" fill="#14332d" />
        <rect x="120" y="120" width="620" height="300" rx="6" fill="#0F2B26" stroke="#C9A66B" strokeWidth="3" />
        {/* bed */}
        <rect x="150" y="330" width="560" height="60" rx="4" fill="#EBE3D4" />
        <rect x="150" y="360" width="560" height="120" rx="6" fill="#F6F1E7" />
        <rect x="170" y="330" width="240" height="60" rx="8" fill="#D8CDB9" />
        <rect x="430" y="330" width="240" height="60" rx="8" fill="#D8CDB9" />
        <rect x="150" y="440" width="560" height="46" fill="#C9A66B" opacity="0.55" />
        {/* windows with dusk */}
        <rect x="800" y="110" width="360" height="330" fill="url(#dusk)" />
        <rect x="800" y="110" width="360" height="330" fill="none" stroke="#0F2B26" strokeWidth="7" />
        <rect x="976" y="110" width="7" height="330" fill="#0F2B26" />
        <rect x="800" y="300" width="360" height="6" fill="#0F2B26" opacity="0.7" />
        {/* floor + runners */}
        <rect x="-200" y="470" width="1600" height="160" fill="#0A1F1B" />
        <rect x="150" y="500" width="560" height="90" fill="#C9A66B" opacity="0.18" />
        {/* bedside lamps */}
        {[110, 700].map((x) => (
          <g key={x}>
            <rect x={x} y="404" width="90" height="46" fill="#0F2B26" stroke="#C9A66B" strokeWidth="2" />
            <path d={`M${x + 18} 404 h54 l-12 -40 h-30 Z`} fill="#F0E2C6" opacity="0.9" />
          </g>
        ))}
      </g>
    </svg>
  );
}

function Terrace({ shift }: { shift: number }) {
  return (
    <svg viewBox="0 0 1200 620" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="tSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F0E2C6" />
          <stop offset="55%" stopColor="#C9A66B" />
          <stop offset="100%" stopColor="#1B4038" />
        </linearGradient>
        <linearGradient id="tPool" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B4038" />
          <stop offset="100%" stopColor="#0A1F1B" />
        </linearGradient>
      </defs>
      <rect width="1200" height="620" fill="url(#tSky)" />
      <g transform={`translate(${-shift * 0.5} 0)`}>
        {/* sun */}
        <circle cx="880" cy="300" r="72" fill="#F6F1E7" opacity="0.85" />
        {/* distant ridge */}
        <path
          d="M-200 380 L60 330 L220 366 L380 318 L540 362 L700 326 L860 368 L1020 332 L1200 372 L1400 344 L1400 420 L-200 420 Z"
          fill="#0F2B26"
          opacity="0.75"
        />
        {/* sea */}
        <rect x="-200" y="400" width="1600" height="90" fill="#163a33" />
        <rect x="-200" y="400" width="1600" height="4" fill="#C9A66B" opacity="0.7" />
        {/* deck */}
        <rect x="-200" y="490" width="1600" height="140" fill="#EBE3D4" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
          <rect key={i} x={-200 + i * 140} y="490" width="2" height="140" fill="#D8CDB9" />
        ))}
        {/* pool */}
        <rect x="120" y="500" width="700" height="110" fill="url(#tPool)" />
        <rect x="120" y="500" width="700" height="5" fill="#C9A66B" opacity="0.8" />
        {/* loungers */}
        {[160, 340].map((x) => (
          <g key={x}>
            <rect x={x} y="466" width="140" height="14" rx="4" fill="#0F2B26" />
            <rect x={x} y="452" width="52" height="16" rx="4" fill="#0F2B26" transform={`rotate(-18 ${x} 452)`} />
            <rect x={x + 14} y="480" width="6" height="20" fill="#0F2B26" />
            <rect x={x + 120} y="480" width="6" height="20" fill="#0F2B26" />
          </g>
        ))}
        {/* planter */}
        <rect x="940" y="420" width="120" height="80" fill="#0F2B26" />
        <path d="M1000 420 C 960 360, 1040 356, 1004 300 C 1060 344, 1050 404, 1000 420 Z" fill="#1B4038" />
        <path d="M1000 420 C 1046 372, 1076 420, 1092 386 C 1064 434, 1026 440, 1000 420 Z" fill="#14332d" />
        {/* railing */}
        <rect x="-200" y="472" width="1600" height="4" fill="#0F2B26" opacity="0.55" />
      </g>
    </svg>
  );
}

const ROOMS: Room[] = [
  {
    id: "living",
    name: "Living Room",
    note: "Double-height, west facing · Casa Lumare",
    depth: 1,
    render: (s) => <LivingRoom shift={s} />,
  },
  {
    id: "kitchen",
    name: "Kitchen",
    note: "Travertine island, 7.4 m · Villa Serenità",
    depth: 1,
    render: (s) => <Kitchen shift={s} />,
  },
  {
    id: "bedroom",
    name: "Principal Bedroom",
    note: "Dusk elevation, east wing · Marsa House",
    depth: 1,
    render: (s) => <Bedroom shift={s} />,
  },
  {
    id: "terrace",
    name: "Terrace",
    note: "Pool deck at last light · Casa Tramuntana",
    depth: 1,
    render: (s) => <Terrace shift={s} />,
  },
];

export default function VirtualTour() {
  const [idx, setIdx] = useState(0);
  const [shift, setShift] = useState(0);
  const dragging = useRef(false);
  const startX = useRef(0);
  const startShift = useRef(0);
  const stage = useRef<HTMLDivElement>(null);
  const room = ROOMS[idx];

  const PAN = 240;
  const clamp = (v: number) => Math.max(-PAN, Math.min(PAN, v));

  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    startX.current = e.clientX;
    startShift.current = shift;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* capture unsupported — dragging still works */
    }
  };
  const onMove = (clientX: number) => {
    if (!dragging.current) return;
    setShift(clamp(startShift.current + (clientX - startX.current) * 0.9));
  };
  const onUp = () => {
    dragging.current = false;
  };

  // Keyboard panning for accessibility
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (document.activeElement?.getAttribute("data-tour") !== "true") return;
      if (e.key === "ArrowLeft") setShift((s) => clamp(s - 40));
      if (e.key === "ArrowRight") setShift((s) => clamp(s + 40));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const jump = useCallback((i: number) => {
    setIdx(i);
    setShift(0);
  }, []);

  return (
    <section id="tour" className="relative overflow-hidden bg-forest-900 py-24 text-ivory grain md:py-32">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 55% at 82% 10%, rgba(201,166,107,0.24), transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 xl:pl-[96px]">
        <SectionHead
          index="IV"
          eyebrow="Virtual Tour"
          title="Walk the rooms ~before~ you fly."
          light
          lede="Drag the scene to look around. Four rooms from four residences, drawn to scale from the measured survey — no photography, no staging, no wide-angle lies."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.7fr_1fr]">
          {/* Viewer */}
          <div className="border-gold-hair relative overflow-hidden bg-forest-900">
            <div
              ref={stage}
              data-tour
              tabIndex={0}
              role="application"
              aria-label={`Virtual tour: ${room.name}. Drag or use arrow keys to look around.`}
              className="relative aspect-[16/10] w-full cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing"
              onPointerDown={onDown}
              onPointerMove={(e) => onMove(e.clientX)}
              onPointerUp={onUp}
              onPointerLeave={onUp}
              onPointerCancel={onUp}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={room.id}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="absolute inset-0"
                >
                  {room.render(shift)}
                </motion.div>
              </AnimatePresence>

              {/* vignette + parallax HUD */}
              <span
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(75% 70% at 50% 50%, transparent 40%, rgba(10,31,27,0.72))",
                }}
              />
              <span className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-forest-900/80 to-transparent" />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-forest-900/90 to-transparent" />

              <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-3">
                <span className="label-sm border border-ivory/25 bg-forest-900/60 px-2.5 py-1.5 text-gold-soft backdrop-blur">
                  360° · {String(idx + 1).padStart(2, "0")}/{String(ROOMS.length).padStart(2, "0")}
                </span>
              </div>
              <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                <div>
                  <p className="font-display text-[clamp(1.2rem,2.4vw,1.8rem)] text-ivory">
                    {room.name}
                  </p>
                  <p className="label-sm mt-1 text-ivory/60">{room.note}</p>
                </div>
                <span className="label-sm hidden items-center gap-2 border border-ivory/25 bg-forest-900/60 px-3 py-2 text-ivory/75 backdrop-blur sm:flex">
                  <MoveHorizontal className="h-3.5 w-3.5" strokeWidth={1.6} /> Drag to look
                </span>
              </div>

              {/* pan indicator */}
              <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2">
                <div
                  className="mx-auto h-px w-24 bg-gold/70 transition-transform duration-100"
                  style={{ transform: `translateX(${(shift / PAN) * 120}px)` }}
                />
              </div>
            </div>

            {/* Room hotspots */}
            <div className="grid grid-cols-2 gap-px bg-ivory/10 sm:grid-cols-4">
              {ROOMS.map((r, i) => (
                <button
                  key={r.id}
                  onClick={() => jump(i)}
                  aria-current={i === idx}
                  className={`group relative bg-forest-900 px-4 py-4 text-left transition-colors duration-500 ${
                    i === idx ? "bg-forest-700" : "hover:bg-forest-700/60"
                  }`}
                >
                  <span className="label-sm block text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <span
                    className={`mt-1.5 block text-[14px] transition-colors ${
                      i === idx ? "text-ivory" : "text-ivory/60 group-hover:text-ivory"
                    }`}
                  >
                    {r.name}
                  </span>
                  <span
                    className="absolute inset-x-0 bottom-0 h-px origin-left bg-gold transition-transform duration-500 ease-[cubic-bezier(.22,.68,.16,1)]"
                    style={{ transform: i === idx ? "scaleX(1)" : "scaleX(0)" }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Notes */}
          <aside className="flex flex-col justify-between border border-ivory/12 bg-forest-900/60 p-6 backdrop-blur-sm">
            <div>
              <span className="label text-gold-soft">How this was made</span>
              <div className="rule my-4" />
              <p className="text-[14.5px] leading-[1.8] text-ivory/70">
                Each room is reconstructed from the measured survey as a vector scene, then given a
                horizon you can drag. Depth layers move at different rates so the pan reads as space
                rather than a pan.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  ["Scale", "1 : 50 from the survey"],
                  ["Light", "True solar orientation"],
                  ["Furnishing", "As held, not staged"],
                  ["Angles", "No wide-angle distortion"],
                ].map(([k, v]) => (
                  <li key={k} className="flex items-baseline justify-between gap-4 border-b border-ivory/10 pb-2.5">
                    <span className="label-sm text-ivory/45">{k}</span>
                    <span className="num text-[13px] text-ivory/85">{v}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8">
              <button
                onClick={() => jump((idx + 1) % ROOMS.length)}
                className="btn-gold label w-full py-3.5"
                data-cursor="link"
              >
                Next room →
              </button>
              <p className="label-sm mt-4 text-ivory/45">
                Rooms rotate every 8 seconds of idle dragging
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
