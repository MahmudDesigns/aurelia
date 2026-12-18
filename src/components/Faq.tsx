"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { faqs } from "@/data/listings";
import { AccordionPanel, EASE, SectionHead } from "./ui";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:pl-[96px]">
        <SectionHead
          index="XIII"
          eyebrow="Questions"
          title="Before you ~ask~."
          lede="The six things every buyer raises in the first hour, answered the way we would answer them across a table."
        />

        <div className="mt-12 grid gap-x-12 lg:grid-cols-[1fr_1.6fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="border-gold-hair bg-surface-2/60 p-6">
              <span className="label text-gold-deep">Still unresolved?</span>
              <div className="rule my-4" />
              <p className="text-[14.5px] leading-[1.75] text-ink-soft">
                Send the question to a partner directly. We answer plainly, including when the
                answer is “not that house”.
              </p>
              <a
                href="mailto:desk@aurelia-estates.com"
                className="label mt-5 inline-block text-ink underline decoration-gold underline-offset-4 transition-colors hover:text-gold-deep"
              >
                desk@aurelia-estates.com
              </a>
            </div>
          </div>

          <dl className="mt-8 lg:mt-0">
            {faqs.map((f, i) => {
              const on = open === i;
              return (
                <div key={f.q} className="border-b border-line">
                  <dt>
                    <button
                      onClick={() => setOpen(on ? null : i)}
                      aria-expanded={on}
                      aria-controls={`faq-${i}`}
                      className="group flex w-full items-start gap-5 py-6 text-left"
                    >
                      <span className="num mt-1.5 shrink-0 text-[12px] text-gold-deep">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`flex-1 font-display text-[clamp(1.1rem,2.2vw,1.5rem)] leading-snug transition-colors duration-300 ${
                          on ? "text-ink" : "text-ink/85 group-hover:text-gold-deep"
                        }`}
                      >
                        {f.q}
                      </span>
                      <span
                        className={`mt-1 grid h-8 w-8 shrink-0 place-items-center border transition-all duration-500 ${
                          on ? "border-gold bg-gold/15 text-gold-deep" : "border-line text-ink-mute group-hover:border-gold"
                        }`}
                      >
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.span
                            key={on ? "minus" : "plus"}
                            initial={{ rotate: -90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: 90, opacity: 0 }}
                            transition={{ duration: 0.25, ease: EASE }}
                          >
                            {on ? (
                              <Minus className="h-4 w-4" strokeWidth={1.6} />
                            ) : (
                              <Plus className="h-4 w-4" strokeWidth={1.6} />
                            )}
                          </motion.span>
                        </AnimatePresence>
                      </span>
                    </button>
                  </dt>
                  <dd>
                    <AccordionPanel open={on} id={`faq-${i}`}>
                      <p className="max-w-[68ch] pl-10 text-[15px] leading-[1.85] text-ink-soft">
                        {f.a}
                      </p>
                    </AccordionPanel>
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}
