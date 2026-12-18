"use client";

/**
 * Horizontal scroll-scrubbed storytelling band — "The Aurelia Standard".
 * The track pins and translates with scroll progress; a gold rule tracks it.
 */
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

const CHAPTERS = [
  {
    n: "01",
    t: "Survey before story",
    b: "Every residence is measured, photographed in natural light and title-checked before it appears on this plate. Where a survey is more than three years old, we commission a new one at our cost.",
    k: "214 pts",
    s: "checked per listing",
  },
  {
    n: "02",
    t: "One desk, one owner",
    b: "A single partner carries a file from first call to completion. No handovers, no rotating account managers, no re-explaining the brief to a stranger on a Tuesday.",
    k: "1 : 1",
    s: "partner to client",
  },
  {
    n: "03",
    t: "Numbers you can hold",
    b: "Each dossier carries a five-year hold model: acquisition costs by jurisdiction, realistic running costs, achieved comparables and a sensitivity table at three rates.",
    k: "5 yr",
    s: "hold model included",
  },
  {
    n: "04",
    t: "Silence where it matters",
    b: "No signboards, no open days, no photographing a house while you are in residence. Addresses are released under NCE only after proof of funds.",
    k: "0",
    s: "listings published without consent",
  },
  {
    n: "05",
    t: "After the keys",
    b: "We stay on the file for twelve months: utility transfers, permits, household payroll, the local architect who answers on a Sunday. Nine in ten clients come back.",
    k: "12 mo",
    s: "aftercare included",
  },
];

export default function StoryScrub() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  /* The track must travel exactly far enough to reveal the last card,
     whatever the viewport — measured rather than guessed. */
  const trackRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef(-68);
  useEffect(() => {
    const measure = () => {
      const w = trackRef.current?.scrollWidth ?? 0;
      if (w > window.innerWidth) pctRef.current = -((w - window.innerWidth) / w) * 100;
      else pctRef.current = 0;
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const linear = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const trackX = useTransform(linear, (v) =>
    reduce ? "0%" : `${((pctRef.current * v) / 100).toFixed(3)}%`,
  );

  return (
    <section
      id="standard"
      ref={ref}
      className="relative bg-forest-900 text-ivory grain"
      style={{ height: reduce ? "auto" : "420vh" }}
    >
      <div
        className={`${
          reduce
            ? "relative py-24"
            : "sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden py-8"
        }`}
      >
        {/* light leak */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(55% 60% at 12% 20%, rgba(201,166,107,0.22), transparent 70%), radial-gradient(50% 55% at 88% 85%, rgba(201,166,107,0.16), transparent 72%)",
          }}
        />

        <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 xl:pl-[96px]">
          <div className="flex items-baseline gap-4">
            <span className="label text-gold-soft">II — The Standard</span>
            <span className="h-px flex-1 bg-ivory/15" />
            <span className="label-sm text-ivory/45">Scroll to advance</span>
          </div>
          <h2 className="mt-6 max-w-[18ch] text-[clamp(2rem,4.6vw,3.8rem)] leading-[1.04] text-ivory">
            Five things we refuse to <span className="italic text-gold-gradient">compromise</span>.
          </h2>
        </div>

        <motion.div
          ref={trackRef}
          style={{ x: trackX }}
          className={`relative mt-8 ${
            reduce ? "flex flex-col gap-6 overflow-visible" : "flex gap-6 pl-5 sm:pl-8 xl:pl-[96px]"
          }`}
        >
          {CHAPTERS.map((c) => (
            <article
              key={c.n}
              className={`group relative shrink-0 border border-ivory/12 bg-forest-900/50 p-7 backdrop-blur-sm transition-colors duration-500 hover:border-gold/50 ${
                reduce ? "w-full max-w-[640px]" : "w-[80vw] max-w-[430px] sm:w-[62vw]"
              }`}
            >
              <div className="flex items-baseline justify-between">
                <span className="num text-[13px] tracking-[0.2em] text-gold">{c.n}</span>
                <span className="label-sm text-ivory/40">Aurelia</span>
              </div>
              <div className="rule my-5" />
              <h3 className="font-display text-[clamp(1.4rem,2.4vw,1.9rem)] leading-tight text-ivory">
                {c.t}
              </h3>
              <p className="mt-4 text-[14.5px] leading-[1.8] text-ivory/65">{c.b}</p>
              <div className="mt-8 flex items-baseline gap-3">
                <span className="num text-[26px] text-gold-soft">{c.k}</span>
                <span className="label-sm text-ivory/45">{c.s}</span>
              </div>
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-700 ease-[cubic-bezier(.22,.68,.16,1)] group-hover:scale-x-100" />
            </article>
          ))}
          <div className="w-8 shrink-0" aria-hidden />
        </motion.div>

        {/* progress rule */}
        <div className="relative mx-auto mt-9 w-full max-w-[1440px] px-5 sm:px-8 xl:pl-[96px]">
          <div className="h-px w-full bg-ivory/15">
            <motion.div
              className="h-px origin-left"
              style={{
                scaleX: progress,
                background: "linear-gradient(90deg,#A8874F,#C9A66B,#F0E2C6)",
              }}
            />
          </div>
          <div className="mt-3 flex justify-between">
            <span className="label-sm text-ivory/40">Aurelia Estates</span>
            <span className="label-sm text-ivory/40">Est. 2004 · Monaco</span>
          </div>
        </div>
      </div>
    </section>
  );
}
