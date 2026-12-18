"use client";

/** Full-plate detail modal: gallery, specs, features and the agent panel. */
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart, Mail, MapPin, Phone, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { agents, type Listing } from "@/data/listings";
import { toggleSaved, useSaved } from "@/lib/store";
import { getLenis, scrollToId } from "@/lib/smooth";
import { EASE, useFocusTrap } from "./ui";

export default function PropertyModal({
  listing,
  onClose,
}: {
  listing: Listing | null;
  onClose: () => void;
}) {
  const [frame, setFrame] = useState(0);
  const saved = useSaved();
  const trapRef = useFocusTrap(!!listing, onClose);

  useEffect(() => {
    if (!listing) return;
    setFrame(0);
    document.body.style.overflow = "hidden";
    getLenis()?.stop();
    return () => {
      document.body.style.overflow = "";
      getLenis()?.start();
    };
  }, [listing]);

  const step = useCallback(
    (dir: number) => {
      if (!listing) return;
      setFrame((f) => (f + dir + listing.gallery.length) % listing.gallery.length);
    },
    [listing],
  );

  // Arrow keys drive the gallery.
  useEffect(() => {
    if (!listing) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [listing, step]);

  const agent = listing ? agents.find((a) => a.id === listing.agentId)! : null;
  const isSaved = listing ? saved.ids.includes(listing.id) : false;

  return (
    <AnimatePresence>
      {listing && (
        <motion.div
          key="modal"
          data-lenis-prevent
          className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto overscroll-contain p-0 sm:p-6 md:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${listing.title} — full plate`}
        >
          <div
            className="fixed inset-0 bg-forest-900/80 backdrop-blur-lg"
            onClick={onClose}
            aria-hidden
          />

          <motion.div
            ref={trapRef}
            initial={{ y: 46, opacity: 0, scale: 0.985 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="glass relative my-0 w-full max-w-[1180px] border-gold-hair sm:my-2"
          >
            {/* Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-line bg-surface/85 px-5 py-4 backdrop-blur-xl md:px-8">
              <div className="min-w-0">
                <span className="label text-gold-deep">
                  {listing.lot} · {listing.ref}
                </span>
                <h2 className="mt-1 truncate font-display text-[clamp(1.2rem,2.6vw,1.75rem)] text-ink">
                  {listing.title}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleSaved(listing.id)}
                  aria-pressed={isSaved}
                  aria-label="Save this residence"
                  className={`grid h-10 w-10 place-items-center border transition-colors ${
                    isSaved ? "border-gold bg-gold/15 text-gold-deep" : "border-line text-ink-mute hover:border-gold"
                  }`}
                >
                  <Heart className="h-4 w-4" strokeWidth={1.5} fill={isSaved ? "currentColor" : "none"} />
                </button>
                <button
                  onClick={onClose}
                  aria-label="Close"
                  className="grid h-10 w-10 place-items-center border border-line text-ink transition-colors hover:border-gold hover:text-gold-deep"
                >
                  <X className="h-4.5 w-4.5" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            <div className="grid gap-0 lg:grid-cols-[1.55fr_1fr]">
              {/* Gallery */}
              <div className="border-b border-line lg:border-b-0 lg:border-r">
                <div className="relative overflow-hidden bg-forest-900" style={{ aspectRatio: "16 / 10" }}>
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={frame}
                      src={listing.gallery[frame].image ?? listing.image}
                      alt={`${listing.title} — ${listing.gallery[frame].caption}`}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.99 }}
                      transition={{ duration: 0.65, ease: EASE }}
                      className="absolute inset-0 h-full w-full object-cover"
                      style={{ objectPosition: listing.gallery[frame].pos }}
                    />
                  </AnimatePresence>
                  <span
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(10,31,27,0.3), rgba(10,31,27,0) 40%, rgba(10,31,27,0.78))",
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 md:p-6">
                    <p className="label text-ivory/90">{listing.gallery[frame].caption}</p>
                    <span className="num text-[12px] text-gold-soft">
                      {String(frame + 1).padStart(2, "0")} / {String(listing.gallery.length).padStart(2, "0")}
                    </span>
                  </div>
                  <button
                    onClick={() => step(-1)}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center border border-ivory/25 bg-forest-900/50 text-ivory backdrop-blur transition-colors hover:border-gold hover:text-gold"
                  >
                    <ChevronLeft className="h-5 w-5" strokeWidth={1.4} />
                  </button>
                  <button
                    onClick={() => step(1)}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center border border-ivory/25 bg-forest-900/50 text-ivory backdrop-blur transition-colors hover:border-gold hover:text-gold"
                  >
                    <ChevronRight className="h-5 w-5" strokeWidth={1.4} />
                  </button>
                </div>

                {/* Thumbnails */}
                <div className="grid grid-cols-4 gap-2 p-3 md:p-4">
                  {listing.gallery.map((g, i) => (
                    <button
                      key={g.caption}
                      onClick={() => setFrame(i)}
                      aria-label={g.caption}
                      aria-current={i === frame}
                      className={`relative overflow-hidden border transition-all duration-300 ${
                        i === frame ? "border-gold opacity-100" : "border-transparent opacity-55 hover:opacity-90"
                      }`}
                      style={{ aspectRatio: "4 / 3" }}
                    >
                      <img
                        src={g.image ?? listing.image}
                        alt=""
                        className="h-full w-full object-cover"
                        style={{ objectPosition: g.pos }}
                        loading="lazy"
                      />
                    </button>
                  ))}
                </div>

                {/* Description + specs */}
                <div className="border-t border-line px-5 py-6 md:px-8">
                  <p className="max-w-[68ch] text-[15px] leading-[1.8] text-ink-soft">
                    {listing.description}
                  </p>

                  <div className="rule my-6" />

                  <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
                    {[
                      ["Bedrooms", String(listing.beds)],
                      ["Bathrooms", String(listing.baths)],
                      ["Interior", `${listing.sqft.toLocaleString("en-US")} sq ft`],
                      ["Plot", `${listing.sqm.toLocaleString("en-US")} m²`],
                      ["Built", String(listing.built)],
                      ["Tenure", listing.tenure],
                      ["Region", listing.region],
                      ["Reference", listing.ref],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <dt className="label-sm text-ink-mute">{k}</dt>
                        <dd className="num mt-1.5 text-[14.5px] text-ink">{v}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="rule my-6" />

                  <span className="label text-gold-deep">Particulars</span>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {listing.features.map((f) => (
                      <li key={f} className="flex gap-3 text-[14px] leading-relaxed text-ink-soft">
                        <span className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-gold" aria-hidden />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {listing.amenities.map((a) => (
                      <span key={a} className="label-sm border border-line px-2.5 py-1.5 text-ink-mute">
                        {a}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Agent panel */}
              <aside className="bg-surface-2/70 px-5 py-6 md:px-8">
                <div className="flex items-baseline justify-between">
                  <span className="label text-ink-mute">Guide price</span>
                  <span className="label-sm text-ink-mute">{listing.currencyNote ?? "USD"}</span>
                </div>
                <p className="num mt-2 text-[clamp(1.6rem,3vw,2.1rem)] leading-none text-ink">
                  {listing.priceLabel}
                </p>
                <p className="label-sm mt-3 text-ink-mute">
                  ≈ {usdEstimate(listing.price)} · {listing.tenure}
                </p>

                <div className="rule my-6" />

                <div className="flex items-start gap-4">
                  <div className="relative grid h-16 w-16 shrink-0 place-items-center border border-gold/60">
                    <span className="font-display text-[20px] text-gold-deep">{agent?.initials}</span>
                    <span className="absolute -bottom-px left-1/2 h-px w-8 -translate-x-1/2 bg-gold" />
                  </div>
                  <div>
                    <p className="font-display text-[19px] leading-tight text-ink">{agent?.name}</p>
                    <p className="label-sm mt-1.5 text-ink-mute">{agent?.role}</p>
                    <p className="label-sm mt-1 text-ink-mute">{agent?.base}</p>
                  </div>
                </div>

                <p className="mt-5 text-[14px] leading-[1.75] text-ink-soft">{agent?.bio}</p>

                <div className="rule my-6" />

                <dl className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-gold-deep" strokeWidth={1.5} />
                    <dd className="truncate text-[14px] text-ink-soft">{agent?.email}</dd>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-gold-deep" strokeWidth={1.5} />
                    <dd className="num text-[14px] text-ink-soft">+377 93 18 24 60</dd>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 shrink-0 text-gold-deep" strokeWidth={1.5} />
                    <dd className="text-[14px] text-ink-soft">
                      {listing.location}, {listing.country}
                    </dd>
                  </div>
                </dl>

                <div className="mt-7 space-y-2.5">
                  <button
                    onClick={() => {
                      onClose();
                      window.setTimeout(() => scrollToId("viewing"), 240);
                    }}
                    className="btn-gold label w-full py-4"
                    data-cursor="link"
                  >
                    Arrange a private viewing
                  </button>
                  <button
                    onClick={() => {
                      onClose();
                      window.setTimeout(() => scrollToId("calculator"), 240);
                    }}
                    className="btn-outline label w-full py-4 text-ink"
                    data-cursor="link"
                  >
                    Model the financing
                  </button>
                </div>

                <p className="mt-5 text-[12.5px] leading-relaxed text-ink-mute">
                  Viewings are arranged Monday to Saturday. Proof of funds is required before an
                  address is released.
                </p>
              </aside>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Rough monthly repayment on a 25-year interest-only basis, for context only. */
function usdEstimate(price: number) {
  const monthly = (price * 0.052) / 12;
  return `≈ $${Math.round(monthly).toLocaleString("en-US")}/mo interest-only`;
}
