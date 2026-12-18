"use client";

/** Compare: a floating tray (max 3) and an animated side-by-side spec table. */
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, Check, X } from "lucide-react";
import { listings } from "@/data/listings";
import { toggleCompare, useCompare } from "@/lib/store";
import { scrollToId } from "@/lib/smooth";
import { EASE, Reveal, SectionHead } from "./ui";

const ROWS: { label: string; get: (l: (typeof listings)[number]) => string }[] = [
  { label: "Guide price", get: (l) => l.priceLabel },
  { label: "Type", get: (l) => l.type },
  { label: "Location", get: (l) => `${l.location}, ${l.country}` },
  { label: "Bedrooms", get: (l) => String(l.beds) },
  { label: "Bathrooms", get: (l) => String(l.baths) },
  { label: "Interior", get: (l) => `${l.sqft.toLocaleString("en-US")} sq ft` },
  { label: "Plot / structure", get: (l) => `${l.sqm.toLocaleString("en-US")} m²` },
  { label: "Built", get: (l) => `${l.built}` },
  { label: "Tenure", get: (l) => l.tenure },
  { label: "Amenities", get: (l) => `${l.amenities.length} listed` },
  { label: "Reference", get: (l) => l.ref },
];

export default function CompareSection() {
  const { ids } = useCompare();
  const chosen = ids.map((id) => listings.find((l) => l.id === id)!).filter(Boolean);

  return (
    <>
      {/* Floating tray */}
      <AnimatePresence>
        {chosen.length > 0 && (
          <motion.div
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 120, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="glass fixed inset-x-0 bottom-0 z-45 border-t border-gold/40 px-4 py-3 sm:px-6"
            style={{ zIndex: 45 }}
            role="region"
            aria-label="Comparison tray"
          >
            <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-3">
              <span className="label hidden text-ink-mute sm:block">
                Comparing {chosen.length}/3
              </span>
              <div className="flex flex-1 flex-wrap gap-2">
                {chosen.map((l) => (
                  <motion.button
                    key={l.id}
                    layout
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    onClick={() => toggleCompare(l.id)}
                    aria-label={`Remove ${l.title} from comparison`}
                    className="group flex items-center gap-2 border border-line bg-surface px-2 py-1.5 transition-colors hover:border-gold"
                  >
                    <img src={l.image} alt="" className="h-7 w-9 object-cover" />
                    <span className="label-sm max-w-[110px] truncate text-ink">{l.title}</span>
                    <X className="h-3.5 w-3.5 text-ink-mute group-hover:text-gold-deep" strokeWidth={1.8} />
                  </motion.button>
                ))}
              </div>
              <button
                onClick={() => scrollToId("compare")}
                className="btn-gold label flex items-center gap-2 px-5 py-3"
                data-cursor="link"
              >
                Compare <ArrowDown className="h-3.5 w-3.5" strokeWidth={2} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <section id="compare" className="relative scroll-mt-24 py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:pl-[96px]">
          <SectionHead
            index="XII"
            eyebrow="Side by Side"
            title="Up to three, ~honestly~ compared."
            lede="Select up to three residences from the plate and the register will lay them out line by line — including the things that read less well in a brochure."
          />

          <div className="mt-12 overflow-x-auto">
            {chosen.length === 0 ? (
              <Reveal>
                <div className="border-gold-hair flex flex-col items-start bg-surface-2/60 p-8 md:p-12">
                  <svg viewBox="0 0 64 64" className="h-11 w-11 text-gold" aria-hidden>
                    <rect x="6" y="12" width="16" height="40" fill="none" stroke="currentColor" strokeWidth="1.4" />
                    <rect x="24" y="12" width="16" height="40" fill="none" stroke="currentColor" strokeWidth="1.4" opacity="0.6" />
                    <rect x="42" y="12" width="16" height="40" fill="none" stroke="currentColor" strokeWidth="1.4" opacity="0.3" />
                  </svg>
                  <h3 className="mt-6 font-display text-[clamp(1.4rem,3vw,2rem)] text-ink">
                    Nothing on the comparison yet.
                  </h3>
                  <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-ink-soft">
                    Press <strong className="font-medium text-ink">Compare</strong> on any card in the
                    plate — up to three — and the register fills in here.
                  </p>
                  <button
                    onClick={() => scrollToId("residences")}
                    className="btn-outline label mt-7 px-6 py-3.5 text-ink"
                  >
                    Back to the plate
                  </button>
                </div>
              </Reveal>
            ) : (
              <table className="w-full min-w-[640px] border-collapse text-left">
                <caption className="sr-only">Side-by-side specification of selected residences</caption>
                <thead>
                  <tr>
                    <th scope="col" className="label w-[190px] border-b border-line pb-4 pr-4 align-bottom text-ink-mute">
                      Specification
                    </th>
                    <AnimatePresence initial={false}>
                      {chosen.map((l) => (
                        <motion.th
                          key={l.id}
                          layout
                          initial={{ opacity: 0, y: -18 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -18 }}
                          transition={{ duration: 0.45, ease: EASE }}
                          scope="col"
                          className="border-b border-line pb-4 pr-4 align-bottom"
                        >
                          <div className="relative overflow-hidden" style={{ aspectRatio: "16/10" }}>
                            <img src={l.image} alt="" className="h-full w-full object-cover" />
                            <span
                              className="absolute inset-0"
                              style={{ background: "linear-gradient(180deg,transparent 45%,rgba(10,31,27,.82))" }}
                            />
                            <span className="label-sm absolute bottom-2 left-2 text-gold-soft">{l.lot}</span>
                            <button
                              onClick={() => toggleCompare(l.id)}
                              aria-label={`Remove ${l.title}`}
                              className="absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center bg-forest-900/70 text-ivory backdrop-blur transition-colors hover:bg-gold hover:text-forest"
                            >
                              <X className="h-3.5 w-3.5" strokeWidth={2} />
                            </button>
                          </div>
                          <span className="mt-3 block font-display text-[17px] leading-tight text-ink">
                            {l.title}
                          </span>
                          <span className="label-sm mt-1 block text-ink-mute">{l.location}</span>
                        </motion.th>
                      ))}
                    </AnimatePresence>
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((row, ri) => (
                    <tr key={row.label} className="group">
                      <th
                        scope="row"
                        className="label border-b border-line py-4 pr-4 align-top font-normal text-ink-mute"
                      >
                        {row.label}
                      </th>
                      {chosen.map((l) => (
                        <motion.td
                          key={l.id + row.label}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: ri * 0.045, duration: 0.5, ease: EASE }}
                          className="num border-b border-line py-4 pr-4 align-top text-[14.5px] text-ink transition-colors group-hover:bg-surface-2/60"
                        >
                          {row.get(l)}
                        </motion.td>
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <td className="py-5 pr-4" />
                    {chosen.map((l) => (
                      <td key={l.id} className="py-5 pr-4">
                        <button
                          onClick={() => {
                            const el = document.getElementById(`plate-${l.id}`);
                            el?.scrollIntoView({ behavior: "smooth", block: "center" });
                          }}
                          className="btn-gold label flex items-center gap-2 px-5 py-3"
                        >
                          <Check className="h-3.5 w-3.5" strokeWidth={2.4} /> Open plate
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
