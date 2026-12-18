"use client";

import { press } from "@/data/listings";

function Row() {
  return (
    <div className="flex shrink-0 items-center">
      {press.map((p) => (
        <span key={p} className="flex items-center">
          <span className="whitespace-nowrap px-7 font-display text-[clamp(1rem,1.6vw,1.35rem)] italic text-ink/45 transition-colors duration-300 hover:text-ink">
            {p}
          </span>
          <span className="h-1.5 w-1.5 rotate-45 bg-gold/70" aria-hidden />
        </span>
      ))}
    </div>
  );
}

/** Infinite press marquee — pauses on hover, and for reduced-motion users. */
export default function PressMarquee() {
  return (
    <section id="press" className="relative border-y border-line bg-surface-2/60 py-7">
      <div className="mx-auto mb-6 max-w-[1440px] px-5 sm:px-8 xl:pl-[96px]">
        <span className="label text-ink-mute">As seen in</span>
      </div>
      <div className="marquee-group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)]">
        <div className="marquee-track">
          <Row />
          <Row />
        </div>
      </div>
    </section>
  );
}
