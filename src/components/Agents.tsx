"use client";

/** Agent team — hover-reveal profiles on a hairline catalogue grid. */
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { agents } from "@/data/listings";
import { EASE, SectionHead } from "./ui";
import { scrollToId } from "@/lib/smooth";

export default function Agents() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section id="agents" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:pl-[96px]">
        <SectionHead
          index="IX"
          eyebrow="The Desk"
          title="Four partners, ~no~ juniors."
          lede="The person who answers your first call is the person who stands beside you at completion. Hover a card to read the file they are proudest of."
        />

        <div className="mt-12 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {agents.map((a, i) => {
            const on = open === a.id;
            return (
              <motion.article
                key={a.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}
                onMouseEnter={() => setOpen(a.id)}
                onMouseLeave={() => setOpen(null)}
                onFocus={() => setOpen(a.id)}
                onBlur={() => setOpen(null)}
                tabIndex={0}
                className="group relative flex min-h-[340px] flex-col justify-between bg-surface p-6 outline-none transition-colors duration-500 hover:bg-surface-2 focus-visible:bg-surface-2"
                aria-label={`${a.name}, ${a.role}`}
              >
                {/* monogram plate */}
                <div className="relative">
                  <div className="flex items-start justify-between">
                    <div className="relative grid h-20 w-20 place-items-center border border-gold/60">
                      <span className="font-display text-[26px] text-gold-deep">{a.initials}</span>
                      <span className="absolute -bottom-px left-1/2 h-px w-10 -translate-x-1/2 bg-gold" />
                    </div>
                    <span className="num text-[12px] text-ink-mute">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-[clamp(1.3rem,2vw,1.6rem)] leading-tight text-ink">
                    {a.name}
                  </h3>
                  <p className="label mt-2.5 text-gold-deep">{a.role}</p>
                  <div className="rule my-4" />
                  <dl className="space-y-2">
                    <div className="flex justify-between gap-3">
                      <dt className="label-sm text-ink-mute">Based</dt>
                      <dd className="num text-[12.5px] text-ink">{a.base}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="label-sm text-ink-mute">Languages</dt>
                      <dd className="num text-[12.5px] text-ink">{a.languages}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="label-sm text-ink-mute">Record</dt>
                      <dd className="num text-[12.5px] text-ink">{a.deals}</dd>
                    </div>
                  </dl>
                </div>

                {/* hover-reveal profile */}
                <AnimatePresence>
                  {on && (
                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="pointer-events-none absolute inset-x-0 bottom-0 bg-forest-900 p-6 text-ivory"
                    >
                      <span className="label text-gold-soft">In their words</span>
                      <div className="rule my-3" />
                      <p className="text-[13.5px] leading-[1.75] text-ivory/75">{a.bio}</p>
                      <div className="mt-4 flex items-center gap-2 text-gold-soft">
                        <span className="label-sm">Request a call</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-700 ease-[cubic-bezier(.22,.68,.16,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100" />
              </motion.article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-6">
          <button onClick={() => scrollToId("viewing")} className="btn-gold label px-7 py-4" data-cursor="link">
            Schedule a private viewing
          </button>
          <p className="max-w-[46ch] text-[14px] leading-relaxed text-ink-soft">
            Or write directly:{" "}
            <a
              href="mailto:desk@aurelia-estates.com"
              className="text-gold-deep underline-offset-4 hover:underline"
            >
              desk@aurelia-estates.com
            </a>
            {" "}— answered within one working day, by a partner.
          </p>
        </div>
      </div>
    </section>
  );
}
