"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { EASE } from "./ui";
import { getLenis, scrollToId } from "@/lib/smooth";
import { hydrateSaved, useSaved, useTheme, applyTheme } from "@/lib/store";

const LINKS = [
  { id: "residences", label: "Residences" },
  { id: "atlas", label: "Atlas" },
  { id: "tour", label: "Virtual Tour" },
  { id: "calculator", label: "Valuation" },
  { id: "guides", label: "Neighbourhood" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("cover");
  const [open, setOpen] = useState(false);
  const saved = useSaved();
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    hydrateSaved();
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const ids = ["cover", ...LINKS.map((l) => l.id), "viewing"];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.2, 0.6] },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  // Lock background scroll while the mobile sheet is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) getLenis()?.stop();
    else getLenis()?.start();
    return () => {
      document.body.style.overflow = "";
      getLenis()?.start();
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    window.setTimeout(() => scrollToId(id), open ? 260 : 0);
  };

  const count = mounted ? saved.ids.length : 0;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "glass border-b border-line py-2.5 shadow-[0_10px_40px_-30px_rgba(15,43,38,0.6)]"
            : "border-b border-transparent py-4"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center gap-4 px-5 sm:px-8 xl:pl-[96px]">
          {/* Wordmark */}
          <button
            onClick={() => go("cover")}
            className="group flex shrink-0 items-center gap-3"
            aria-label="Aurelia Estates — back to cover"
          >
            <span className="grid h-9 w-9 place-items-center border border-gold/60 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-forest">
              <svg viewBox="0 0 64 64" className="h-5 w-5" aria-hidden>
                <path
                  fill="currentColor"
                  fillRule="evenodd"
                  d="M32 12 51 52 43.2 52 39.3 43.6 24.7 43.6 20.8 52 13 52 Z M27.5 36.9 36.5 36.9 32 26.4 Z"
                />
              </svg>
            </span>
            <span className="hidden text-left leading-none sm:block">
              <span className="block font-display text-[17px] tracking-[0.02em] text-ink">
                Aurelia Estates
              </span>
              <span className="label-sm mt-1 block text-ink-mute">Private Brokerage</span>
            </span>
          </button>

          {/* Desktop links */}
          <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Primary">
            {LINKS.map((l) => {
              const on = active === l.id;
              return (
                <button
                  key={l.id}
                  onClick={() => go(l.id)}
                  aria-current={on ? "true" : undefined}
                  className={`label relative px-3.5 py-2 transition-colors duration-300 ${
                    on ? "text-ink" : "text-ink-mute hover:text-ink"
                  }`}
                >
                  {l.label}
                  <span
                    className="absolute inset-x-3 -bottom-0.5 h-px origin-left bg-gold transition-transform duration-500 ease-[cubic-bezier(.22,.68,.16,1)]"
                    style={{ transform: on ? "scaleX(1)" : "scaleX(0)" }}
                  />
                </button>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-1.5 lg:ml-4">
            {/* Saved */}
            <button
              onClick={() => go("residences")}
              aria-label={`Saved properties: ${count}`}
              className="group relative grid h-10 w-10 place-items-center text-ink transition-colors hover:text-gold-deep"
            >
              <Heart
                className="h-[18px] w-[18px] transition-transform duration-300 group-hover:scale-110"
                strokeWidth={1.4}
                fill={count ? "currentColor" : "none"}
                style={count ? { color: "#C9A66B" } : undefined}
              />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 22 }}
                    className="num absolute -right-0.5 -top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-gold px-1 text-[10px] font-medium text-forest"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Theme */}
            <button
              onClick={() => applyTheme(theme === "dark" ? "light" : "dark")}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              className="grid h-10 w-10 place-items-center text-ink transition-colors hover:text-gold-deep"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -70, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 70, opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  {theme === "dark" ? (
                    <Sun className="h-[18px] w-[18px]" strokeWidth={1.4} />
                  ) : (
                    <Moon className="h-[18px] w-[18px]" strokeWidth={1.4} />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>

            <button
              onClick={() => go("viewing")}
              className="btn-gold label ml-1 hidden px-5 py-3 sm:block"
            >
              Private Viewing
            </button>

            {/* Mobile menu trigger */}
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="grid h-10 w-10 place-items-center text-ink lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? "x" : "menu"}
                  initial={{ opacity: 0, rotate: -45 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 45 }}
                  transition={{ duration: 0.28, ease: EASE }}
                >
                  {open ? (
                    <X className="h-5 w-5" strokeWidth={1.4} />
                  ) : (
                    <Menu className="h-5 w-5" strokeWidth={1.4} />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
        <div className="mx-auto mt-2.5 max-w-[1440px] px-5 sm:px-8 xl:pl-[96px]">
          <div
            className="rule origin-left transition-transform duration-700 ease-[cubic-bezier(.22,.68,.16,1)]"
            style={{ transform: scrolled ? "scaleX(1)" : "scaleX(0)" }}
          />
        </div>
      </header>

      {/* Mobile sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="sheet"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[49] lg:hidden"
          >
            <div
              className="absolute inset-0 bg-forest-900/70 backdrop-blur-md"
              onClick={() => setOpen(false)}
            />
            <motion.nav
              aria-label="Mobile"
              initial={{ y: "-100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ duration: 0.55, ease: EASE }}
              className="glass absolute inset-x-0 top-0 pt-24 pb-10"
            >
              <div className="mx-auto max-w-[1440px] px-6">
                {[...LINKS, { id: "viewing", label: "Private Viewing" }].map((l, i) => (
                  <motion.button
                    key={l.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + i * 0.06, duration: 0.6, ease: EASE }}
                    onClick={() => go(l.id)}
                    className="flex w-full items-baseline justify-between border-b border-line py-4 text-left"
                  >
                    <span className="font-display text-[28px] leading-none text-ink">
                      {l.label}
                    </span>
                    <span className="label-sm text-gold-deep">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </motion.button>
                ))}
                <div className="mt-7 flex items-center gap-3">
                  <span className="label text-ink-mute">{count} saved</span>
                  <span className="h-px flex-1 bg-line" />
                  <span className="label text-ink-mute">Est. 2004</span>
                </div>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
