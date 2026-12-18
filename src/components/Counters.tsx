"use client";

import { Counter, Reveal, SectionHead } from "./ui";

const STATS = [
  { k: "Residences sold", to: 412, suffix: "", note: "since the first file in 2004" },
  { k: "Aggregate value", to: 9.6, suffix: "B", prefix: "$", note: "transacted across five regions" },
  { k: "Years advising", to: 22, suffix: "", note: "one desk, one partner per file" },
  { k: "Countries", to: 14, suffix: "", note: "with local counsel on retainer" },
];

export default function Counters() {
  return (
    <section className="relative overflow-hidden bg-forest-900 py-20 text-ivory grain md:py-24">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 70% at 20% 0%, rgba(201,166,107,0.24), transparent 70%), radial-gradient(45% 60% at 88% 100%, rgba(201,166,107,0.16), transparent 72%)",
        }}
      />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 xl:pl-[96px]">
        <div className="flex items-baseline gap-4">
          <span className="label text-gold-soft">VIII — The Record</span>
          <span className="h-px flex-1 bg-ivory/15" />
        </div>

        <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.k} delay={i * 0.09}>
              <div className="border-t border-ivory/20 pt-6">
                <p className="num text-[clamp(2.6rem,6vw,4.4rem)] leading-none text-gold-gradient">
                  <span className="num">{s.prefix ?? ""}</span>
                  <Counter
                    to={s.to}
                    duration={2.2}
                    format={(n) =>
                      s.to % 1 !== 0 ? n.toFixed(1) : Math.round(n).toLocaleString("en-US")
                    }
                  />
                  <span className="num">{s.suffix}</span>
                </p>
                <p className="label mt-4 text-ivory">{s.k}</p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-ivory/55">{s.note}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-ivory/15 pt-6">
          <span className="label text-ivory/50">Ratios we hold ourselves to</span>
          <span className="num text-[14px] text-gold-soft">94% repeat & referral</span>
          <span className="num text-[14px] text-gold-soft">38 days median to offer</span>
          <span className="num text-[14px] text-gold-soft">1 : 6 partner to active files</span>
        </div>
      </div>
    </section>
  );
}
