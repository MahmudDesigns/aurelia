"use client";

/** Testimonial carousel: autoplay, pause on hover, drag/swipe, dots and arrows. */
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { testimonials } from "@/data/listings";
import { EASE } from "./ui";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [drag, setDrag] = useState(0);
  const startX = useRef(0);
  const n = testimonials.length;

  const go = useCallback((next: number) => setI((next + n) % n), [n]);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => go(i + 1), 6000);
    return () => window.clearInterval(id);
  }, [i, paused, go]);

  return (
    <section className="relative overflow-hidden bg-forest-900 py-24 text-ivory grain md:py-32">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 60% at 80% 15%, rgba(201,166,107,0.22), transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 xl:pl-[96px]">
        <div className="flex items-baseline gap-4">
          <span className="label text-gold-soft">XI — In Their Words</span>
          <span className="h-px flex-1 bg-ivory/15" />
          <span className="num text-[12px] text-ivory/50">
            {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
          </span>
        </div>

        <div
          className="relative mt-10 cursor-grab active:cursor-grabbing"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => {
            setPaused(false);
            setDrag(0);
          }}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          onPointerDown={(e) => {
            startX.current = e.clientX;
          }}
          onPointerMove={(e) => {
            if (e.buttons === 1) setDrag(e.clientX - startX.current);
          }}
          onPointerUp={(e) => {
            if (Math.abs(drag) > 70) go(drag < 0 ? i + 1 : i - 1);
            setDrag(0);
            startX.current = e.clientX;
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") go(i - 1);
            if (e.key === "ArrowRight") go(i + 1);
          }}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
        >
          <div className="relative min-h-[430px] sm:min-h-[360px] lg:min-h-[330px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={i}
                initial={{ opacity: 0, x: 60 + drag * 0.4 }}
                animate={{ opacity: 1, x: drag * 0.4 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.55, ease: EASE }}
              >
                <Quote className="h-8 w-8 text-gold/70" strokeWidth={1.2} />
                <blockquote className="mt-5 max-w-[30ch] font-display text-[clamp(1.5rem,3.6vw,2.9rem)] leading-[1.22] text-ivory sm:max-w-[24ch]">
                  “{testimonials[i].quote}”
                </blockquote>
                <figcaption className="mt-8 flex flex-wrap items-center gap-4">
                  <span className="h-px w-10 bg-gold" />
                  <span className="label text-gold-soft">{testimonials[i].name}</span>
                  <span className="label-sm text-ivory/50">{testimonials[i].detail}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-10 flex items-center gap-5">
            <button
              onClick={() => go(i - 1)}
              aria-label="Previous testimonial"
              className="grid h-11 w-11 place-items-center border border-ivory/25 text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <button
              onClick={() => go(i + 1)}
              aria-label="Next testimonial"
              className="grid h-11 w-11 place-items-center border border-ivory/25 text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </button>

            <div className="ml-2 flex items-center gap-2.5" role="tablist" aria-label="Choose testimonial">
              {testimonials.map((t, k) => (
                <button
                  key={t.name}
                  role="tab"
                  aria-selected={k === i}
                  aria-label={`Testimonial ${k + 1}`}
                  onClick={() => go(k)}
                  className="group relative h-6 w-6"
                >
                  <span
                    className={`absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rotate-45 transition-all duration-500 ${
                      k === i ? "scale-150 bg-gold" : "bg-ivory/35 group-hover:bg-ivory/70"
                    }`}
                  />
                </button>
              ))}
            </div>

            <span className="label-sm ml-auto hidden text-ivory/40 sm:block">
              {paused ? "Paused" : "Autoplaying · hover to pause"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
