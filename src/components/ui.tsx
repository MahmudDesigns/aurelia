"use client";

/**
 * Shared editorial primitives — the catalogue's typographic grammar.
 */
import {
  motion,
  useInView,
  useReducedMotion,
  type Transition,
} from "framer-motion";
import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type MouseEvent,
  type KeyboardEvent,
} from "react";

export const EASE: [number, number, number, number] = [0.22, 0.68, 0.16, 1];
export const TRANS: Transition = { duration: 0.9, ease: EASE };

/* ---------------- Fade / slide on scroll ---------------- */
export function Reveal({
  children,
  delay = 0,
  y = 26,
  x = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      transition={{ duration: 0.85, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* ---------------- Word-split headline ----------------
   Wrap a word in ~tildes~ to set it in gold italic. */
export function SplitHeading({
  text,
  className,
  delay = 0,
  stagger = 0.055,
  as = "h2",
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: "h1" | "h2" | "h3";
}) {
  const reduce = useReducedMotion();
  const words = text.split(/\s+/);
  const Tag = motion[as];

  return (
    <Tag
      className={className}
      initial={reduce ? undefined : "hidden"}
      whileInView={reduce ? undefined : "show"}
      viewport={{ once: true, margin: "-8% 0px -8% 0px" }}
      variants={{ show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      aria-label={text.replace(/~/g, "")}
    >
      {words.map((w, i) => {
        const em = w.startsWith("~") && w.endsWith("~") && w.length > 2;
        const clean = em ? w.slice(1, -1) : w;
        return (
          <span
            key={`${clean}-${i}`}
            aria-hidden="true"
            className="mr-[0.24em] inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom"
          >
            <motion.span
              className={em ? "inline-block italic text-gold-gradient" : "inline-block"}
              variants={{
                hidden: { y: "112%", opacity: 0, filter: "blur(6px)" },
                show: { y: "0%", opacity: 1, filter: "blur(0px)" },
              }}
              transition={{ duration: 1, ease: EASE }}
            >
              {clean}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}

/* ---------------- Section header: eyebrow left, title right ---------------- */
export function SectionHead({
  index,
  eyebrow,
  title,
  lede,
  light = false,
}: {
  index: string;
  eyebrow: string;
  title: string;
  lede?: string;
  light?: boolean;
}) {
  return (
    <div className="grid grid-cols-12 gap-x-6 gap-y-6">
      <div className="col-span-12 md:col-span-3 lg:col-span-2">
        <Reveal>
          <div className="flex items-baseline gap-3 md:block">
            <span className="label text-gold-deep">{index}</span>
            <span
              className={`label mt-0 block md:mt-3 ${light ? "text-ivory/55" : "text-ink-mute"}`}
            >
              {eyebrow}
            </span>
          </div>
          <div className="rule-left mt-4 hidden md:block" />
        </Reveal>
      </div>
      <div className="col-span-12 md:col-span-9 lg:col-span-10">
        <SplitHeading
          text={title}
          className={`text-[clamp(2.1rem,5vw,4.25rem)] leading-[1.03] ${
            light ? "text-ivory" : "text-ink"
          }`}
        />
        {lede && (
          <Reveal delay={0.15}>
            <p
              className={`mt-6 max-w-[58ch] text-[15px] leading-[1.75] md:text-base ${
                light ? "text-ivory/70" : "text-ink-soft"
              }`}
            >
              {lede}
            </p>
          </Reveal>
        )}
      </div>
    </div>
  );
}

/* ---------------- Count-up numbers ---------------- */
export function Counter({
  to,
  duration = 2,
  format,
  className,
}: {
  to: number;
  duration?: number;
  format?: (n: number) => string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReducedMotion();
  const [v, setV] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setV(to);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / (duration * 1000));
      setV(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration, reduce]);

  return (
    <span ref={ref} className={className}>
      {format ? format(v) : Math.round(v).toLocaleString("en-US")}
    </span>
  );
}

/* ---------------- Magnetic wrapper ---------------- */
export function Magnetic({
  children,
  strength = 0.32,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const move = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    ref.current.style.transform = `translate3d(${dx * strength}px, ${dy * strength}px, 0)`;
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = "translate3d(0,0,0)";
  };

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={move}
      onMouseLeave={leave}
      style={{ transition: "transform .5s cubic-bezier(.22,.68,.16,1)" }}
    >
      {children}
    </div>
  );
}

/* ---------------- Ripple on press ---------------- */
export function useRipple() {
  return (e: MouseEvent<HTMLElement>) => {
    const host = e.currentTarget;
    const r = host.getBoundingClientRect();
    const dot = document.createElement("span");
    const size = Math.max(r.width, r.height) * 2;
    dot.className = "ripple-dot";
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.left = `${e.clientX - r.left}px`;
    dot.style.top = `${e.clientY - r.top}px`;
    host.appendChild(dot);
    window.setTimeout(() => dot.remove(), 700);
  };
}

/* ---------------- Card tilt ---------------- */
export function useTilt(max = 5) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(1100px) rotateX(${(-py * max).toFixed(
      2,
    )}deg) rotateY(${(px * max).toFixed(2)}deg)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = "perspective(1100px) rotateX(0) rotateY(0)";
  };
  return { ref, onMove, reset };
}

/* ---------------- Focus trap for modals ---------------- */
export function useFocusTrap(active: boolean, onClose: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  // Keep the latest close handler in a ref so the trap is installed exactly
  // once per open/close cycle instead of on every re-render.
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!active) return;
    const node = ref.current;
    if (!node) return;
    const prev = document.activeElement as HTMLElement | null;

    const focusables = () =>
      Array.from(
        node.querySelectorAll<HTMLElement>(
          'a[href],button:not([disabled]),textarea,input,select,[tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null);

    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        closeRef.current();
        return;
      }
      if (e.key !== "Tab") return;
      const list = focusables();
      if (!list.length) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const t = window.setTimeout(() => focusables()[0]?.focus(), 60);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
      prev?.focus?.();
    };
  }, [active]);
  return ref;
}

/* ---------------- Smooth accordion height ---------------- */
export function AccordionPanel({
  open,
  children,
  id,
}: {
  open: boolean;
  children: ReactNode;
  id: string;
}) {
  const inner = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(0);
  useEffect(() => {
    const measure = () => setH(inner.current?.scrollHeight ?? 0);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [children]);

  return (
    <div
      id={id}
      role="region"
      className="overflow-hidden transition-[height,opacity] duration-500 ease-[cubic-bezier(.22,.68,.16,1)]"
      style={{ height: open ? h : 0, opacity: open ? 1 : 0 }}
      aria-hidden={!open}
    >
      <div ref={inner} className="pb-7">
        {children}
      </div>
    </div>
  );
}

export const keyHandler = (fn: () => void) => (e: KeyboardEvent<HTMLElement>) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    fn();
  }
};
