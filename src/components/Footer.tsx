"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { scrollToTop } from "@/lib/smooth";
import { useCompare } from "@/lib/store";
import { press } from "@/data/listings";
import { EASE, Magnetic, Reveal, SplitHeading } from "./ui";
import { motion, AnimatePresence } from "framer-motion";

const COLUMNS = [
  {
    head: "Plate",
    links: ["Residences", "The Atlas", "Virtual Tour", "Before & After", "Compare"],
  },
  { head: "Desk", links: ["Private Viewing", "Valuation Model", "Neighbourhood Guide", "FAQ"] },
  { head: "Offices", links: ["Monaco · 14 Quai Antoine 1er", "London · 6 Bruton Place", "Dubai · DIFC Gate Village 4", "New York · 590 Madison"] },
];

export default function Footer() {
  const [show, setShow] = useState(false);
  const { ids } = useCompare();

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Back to top */}
      <AnimatePresence>
        {show && (
          <motion.button
            initial={{ opacity: 0, scale: 0.7, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 14 }}
            transition={{ duration: 0.35, ease: EASE }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="glass fixed right-5 z-40 grid h-12 w-12 place-items-center border-gold-hair text-ink transition-[bottom] duration-500 hover:text-gold-deep sm:right-8"
            style={{ bottom: ids.length > 0 ? 92 : 24 }}
          >
            <ArrowUp className="h-4.5 w-4.5" strokeWidth={1.5} />
          </motion.button>
        )}
      </AnimatePresence>

      <footer className="relative overflow-hidden bg-forest-900 pt-20 text-ivory grain">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 70% at 15% 0%, rgba(201,166,107,0.2), transparent 70%), radial-gradient(50% 60% at 95% 90%, rgba(201,166,107,0.14), transparent 72%)",
          }}
        />

        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 xl:pl-[96px]">
          {/* CTA band */}
          <div className="grid gap-8 border-b border-ivory/15 pb-16 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <span className="label text-gold-soft">The next plate closes 31 March</span>
              <SplitHeading
                text="Register the ~brief~ before it is listed."
                className="mt-5 max-w-[16ch] text-[clamp(2rem,5vw,3.6rem)] leading-[1.04] text-ivory"
              />
            </div>
            <div className="flex flex-wrap gap-4 lg:justify-end">
              <Magnetic>
                <a href="#viewing" className="btn-gold label block px-7 py-4">
                  Send the brief
                </a>
              </Magnetic>
              <a href="tel:+37793182460" className="btn-outline label px-7 py-4 text-ivory">
                +377 93 18 24 60
              </a>
            </div>
          </div>

          {/* Directory */}
          <div className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center border border-gold/60 text-gold">
                  <svg viewBox="0 0 64 64" className="h-5 w-5" aria-hidden>
                    <path
                      fill="currentColor"
                      fillRule="evenodd"
                      d="M32 12 51 52 43.2 52 39.3 43.6 24.7 43.6 20.8 52 13 52 Z M27.5 36.9 36.5 36.9 32 26.4 Z"
                    />
                  </svg>
                </span>
                <span className="font-display text-[19px]">Aurelia Estates</span>
              </div>
              <p className="mt-5 max-w-[34ch] text-[14px] leading-[1.8] text-ivory/60">
                A private brokerage for villas, penthouses and waterfront homes. Founded in Monaco
                in 2004; fourteen countries on retainer; six in ten sales never advertised.
              </p>
              <div className="mt-6 flex gap-3">
                {["IG", "LI", "X"].map((s) => (
                  <a
                    key={s}
                    href="#"
                    aria-label={s}
                    className="label-sm grid h-9 w-9 place-items-center border border-ivory/25 text-ivory/70 transition-colors hover:border-gold hover:text-gold"
                  >
                    {s}
                  </a>
                ))}
              </div>
            </div>

            {COLUMNS.map((c) => (
              <div key={c.head}>
                <span className="label text-gold-soft">{c.head}</span>
                <div className="mt-5 space-y-3">
                  {c.links.map((l) => (
                    <a
                      key={l}
                      href="#"
                      className="block text-[14px] leading-snug text-ivory/60 transition-colors duration-300 hover:text-gold-soft"
                    >
                      {l}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Press strip */}
          <div className="border-t border-ivory/15 pt-8">
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
              <span className="label text-ivory/40">Featured in</span>
              {press.slice(0, 6).map((p) => (
                <span key={p} className="font-display text-[15px] italic text-ivory/55">
                  {p}
                </span>
              ))}
            </div>
          </div>

          {/* Legal */}
          <div className="mt-10 flex flex-col gap-4 border-t border-ivory/15 py-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="label text-ivory/55">
              © 2026 MahmudDesigns. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {["Privacy", "Terms of engagement", "AML & KYC policy", "Cookies"].map((l) => (
                <a
                  key={l}
                  href="#"
                  className="label-sm text-ivory/45 transition-colors hover:text-gold-soft"
                >
                  {l}
                </a>
              ))}
            </div>
          </div>

          <div className="relative pb-8">
            <span
              aria-hidden
              className="block select-none text-center font-display text-[clamp(3rem,13vw,11rem)] leading-[0.8] text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(201,166,107,0.45), rgba(201,166,107,0.04))",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
              }}
            >
              AURELIA
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
