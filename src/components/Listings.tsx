"use client";

/**
 * The catalogue plate: filter bar + grid of residences.
 * Cards behave like printed lots — hairline gold rules, mono lot numbers,
 * caption below the plate rather than floating on it.
 */
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Plus, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import {
  AMENITIES,
  listings,
  type Amenity,
  type PropertyType,
  type Region,
} from "@/data/listings";
import { toggleCompare, toggleSaved, useCompare, useSaved } from "@/lib/store";
import { usd } from "@/lib/format";
import { EASE, Reveal, SectionHead, useRipple, useTilt } from "./ui";
import PropertyModal from "./PropertyModal";

const REGIONS: (Region | "All")[] = ["All", "Europe", "Middle East", "Asia", "Americas", "Africa"];
const TYPES: (PropertyType | "All")[] = [
  "All",
  "Waterfront Villa",
  "Estate",
  "Penthouse",
  "Villa",
  "Chalet",
];
const SORTS = [
  { id: "price-desc", label: "Price · high to low" },
  { id: "price-asc", label: "Price · low to high" },
  { id: "size", label: "Largest first" },
  { id: "newest", label: "Most recent build" },
] as const;

const MAX_PRICE = 30_000_000;
const BED_OPTS = [0, 3, 4, 5, 6];
const BATH_OPTS = [0, 3, 5, 7];

/* ---------------- Card ---------------- */
function Plate({
  item,
  onOpen,
  index,
}: {
  item: (typeof listings)[number];
  onOpen: () => void;
  index: number;
}) {
  const saved = useSaved();
  const compare = useCompare();
  const ripple = useRipple();
  const tilt = useTilt(3.5);
  const isSaved = saved.ids.includes(item.id);
  const inCompare = compare.ids.includes(item.id);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14, scale: 0.98 }}
      transition={{ duration: 0.6, ease: EASE, delay: Math.min(index * 0.05, 0.3) }}
      id={`plate-${item.id}`}
      className="group relative flex scroll-mt-28 flex-col"
      data-cursor="view"
    >
      <div
        ref={tilt.ref}
        onMouseMove={tilt.onMove}
        onMouseLeave={tilt.reset}
        className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(.22,.68,.16,1)] will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
      {/* Plate */}
      <button
        onClick={onOpen}
        className="border-gold-hair relative block w-full overflow-hidden bg-surface-3 text-left"
        style={{ aspectRatio: "4 / 3" }}
        aria-label={`Open details for ${item.title}`}
      >
        <img
          src={item.image}
          alt={`${item.title}, ${item.location}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(.22,.68,.16,1)] group-hover:scale-[1.06]"
        />
        {/* gradient overlay on the property visual */}
        <span
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,31,27,0.42) 0%, rgba(10,31,27,0) 34%, rgba(10,31,27,0.08) 62%, rgba(10,31,27,0.72) 100%)",
          }}
        />
        <span
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(70% 60% at 70% 30%, rgba(201,166,107,0.34), transparent 70%)",
          }}
        />
        <span className="label-sm absolute left-4 top-4 bg-forest-900/70 px-2.5 py-1.5 text-gold-soft backdrop-blur-sm">
          {item.lot}
        </span>
        <span className="label-sm absolute right-4 top-4 text-ivory/75">{item.ref}</span>
        <span className="label-sm absolute bottom-4 left-4 text-ivory/80">{item.type}</span>
      </button>

      {/* Caption — the catalogue grammar: information sits below the plate */}
      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="font-display text-[clamp(1.25rem,1.8vw,1.6rem)] leading-tight text-ink">
            {item.title}
          </h3>
          <p className="label mt-2 truncate text-ink-mute">{item.location}</p>
        </div>
        <button
          onClick={(e) => {
            ripple(e);
            toggleSaved(item.id);
          }}
          aria-pressed={isSaved}
          aria-label={isSaved ? `Remove ${item.title} from saved` : `Save ${item.title}`}
          className={`relative grid h-9 w-9 shrink-0 place-items-center overflow-hidden border transition-all duration-300 ${
            isSaved
              ? "border-gold bg-gold/15 text-gold-deep"
              : "border-line text-ink-mute hover:border-gold hover:text-gold-deep"
          }`}
        >
          <Heart className="h-4 w-4" strokeWidth={1.5} fill={isSaved ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="rule mt-4 origin-left opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="mt-3 flex items-center justify-between gap-3">
        <span className="num text-[15px] tracking-tight text-ink">{item.priceLabel}</span>
        <span className="label-sm text-ink-mute">
          {item.beds} bd · {item.baths} ba · {item.sqft.toLocaleString("en-US")} sq ft
        </span>
      </div>

      <p className="mt-3 text-[13.5px] leading-[1.7] text-ink-soft/90">{item.blurb}</p>

      <div className="mt-4 flex items-center gap-3 opacity-100 transition-opacity duration-300 lg:opacity-0 lg:group-hover:opacity-100 lg:focus-within:opacity-100">
        <button
          onClick={onOpen}
          className="label flex-1 border border-line py-2.5 text-ink transition-colors duration-300 hover:border-gold hover:text-gold-deep"
          data-cursor="link"
        >
          Full plate
        </button>
        <button
          onClick={() => toggleCompare(item.id)}
          aria-pressed={inCompare}
          className={`label flex items-center gap-1.5 border px-3 py-2.5 transition-colors duration-300 ${
            inCompare ? "border-gold bg-gold/15 text-gold-deep" : "border-line text-ink-mute hover:border-gold"
          }`}
        >
          {inCompare ? <X className="h-3.5 w-3.5" strokeWidth={1.8} /> : <Plus className="h-3.5 w-3.5" strokeWidth={1.8} />}
          <span className="hidden sm:inline">{inCompare ? "Added" : "Compare"}</span>
        </button>
      </div>
      </div>
    </motion.article>
  );
}

/* ---------------- Section ---------------- */
export default function Listings() {
  const [region, setRegion] = useState<Region | "All">("All");
  const [type, setType] = useState<PropertyType | "All">("All");
  const [price, setPrice] = useState<[number, number]>([0, MAX_PRICE]);
  const [beds, setBeds] = useState(0);
  const [baths, setBaths] = useState(0);
  const [amenities, setAmenities] = useState<Amenity[]>([]);
  const [sort, setSort] = useState<(typeof SORTS)[number]["id"]>("price-desc");
  const [q, setQ] = useState("");
  const [savedOnly, setSavedOnly] = useState(false);
  const [panel, setPanel] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const saved = useSaved();
  const ripple = useRipple();

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const out = listings.filter((l) => {
      if (region !== "All" && l.region !== region) return false;
      if (type !== "All" && l.type !== type) return false;
      if (l.price < price[0] || l.price > price[1]) return false;
      if (beds && l.beds < beds) return false;
      if (baths && l.baths < baths) return false;
      if (amenities.length && !amenities.every((a) => l.amenities.includes(a))) return false;
      if (savedOnly && !saved.ids.includes(l.id)) return false;
      if (
        needle &&
        !`${l.title} ${l.location} ${l.country} ${l.type}`.toLowerCase().includes(needle)
      )
        return false;
      return true;
    });
    out.sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "size") return b.sqft - a.sqft;
      if (sort === "newest") return b.built - a.built;
      return b.price - a.price;
    });
    return out;
  }, [region, type, price, beds, baths, amenities, sort, q, savedOnly, saved.ids]);

  const reset = () => {
    setRegion("All");
    setType("All");
    setPrice([0, MAX_PRICE]);
    setBeds(0);
    setBaths(0);
    setAmenities([]);
    setQ("");
    setSavedOnly(false);
    setSort("price-desc");
  };

  const activeCount =
    (region !== "All" ? 1 : 0) +
    (type !== "All" ? 1 : 0) +
    (price[0] > 0 || price[1] < MAX_PRICE ? 1 : 0) +
    (beds ? 1 : 0) +
    (baths ? 1 : 0) +
    amenities.length +
    (savedOnly ? 1 : 0) +
    (q ? 1 : 0);

  const lo = (price[0] / MAX_PRICE) * 100;
  const hi = (price[1] / MAX_PRICE) * 100;

  const filters = (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {/* Search */}
      <label className="block sm:col-span-2 lg:col-span-1">
        <span className="label block text-ink-mute">Search</span>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Villa, Como, penthouse…"
          className="mt-2 w-full border-b border-line bg-transparent pb-2 text-[15px] outline-none transition-colors placeholder:text-ink-mute/60 focus:border-gold"
        />
      </label>

      {/* Location */}
      <label className="block">
        <span className="label block text-ink-mute">Location</span>
        <select
          value={region}
          onChange={(e) => setRegion(e.target.value as Region | "All")}
          className="mt-2 w-full appearance-none border-b border-line bg-transparent pb-2 text-[15px] outline-none transition-colors focus:border-gold"
        >
          {REGIONS.map((r) => (
            <option key={r} value={r} className="bg-surface text-ink">
              {r === "All" ? "All regions" : r}
            </option>
          ))}
        </select>
      </label>

      {/* Type */}
      <label className="block">
        <span className="label block text-ink-mute">Property type</span>
        <select
          value={type}
          onChange={(e) => setType(e.target.value as PropertyType | "All")}
          className="mt-2 w-full appearance-none border-b border-line bg-transparent pb-2 text-[15px] outline-none transition-colors focus:border-gold"
        >
          {TYPES.map((t) => (
            <option key={t} value={t} className="bg-surface text-ink">
              {t === "All" ? "All types" : t}
            </option>
          ))}
        </select>
      </label>

      {/* Sort */}
      <label className="block">
        <span className="label block text-ink-mute">Sort</span>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as (typeof SORTS)[number]["id"])}
          className="mt-2 w-full appearance-none border-b border-line bg-transparent pb-2 text-[15px] outline-none transition-colors focus:border-gold"
        >
          {SORTS.map((s) => (
            <option key={s.id} value={s.id} className="bg-surface text-ink">
              {s.label}
            </option>
          ))}
        </select>
      </label>

      {/* Price range — dual thumb */}
      <div className="sm:col-span-2">
        <div className="flex items-baseline justify-between">
          <span className="label text-ink-mute">Price range</span>
          <span className="num text-[13px] text-ink">
            {usd(price[0], true)} — {price[1] >= MAX_PRICE ? "Any" : usd(price[1], true)}
          </span>
        </div>
        <div className="relative mt-4 h-5">
          <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-line" />
          <div
            className="absolute top-1/2 h-px -translate-y-1/2 bg-gold"
            style={{ left: `${lo}%`, right: `${100 - hi}%` }}
          />
          <input
            type="range"
            min={0}
            max={MAX_PRICE}
            step={100_000}
            value={price[0]}
            aria-label="Minimum price"
            onChange={(e) =>
              setPrice(([, b]) => [Math.min(Number(e.target.value), b - 100_000), b])
            }
            className="range-dual absolute inset-0 w-full"
          />
          <input
            type="range"
            min={0}
            max={MAX_PRICE}
            step={100_000}
            value={price[1]}
            aria-label="Maximum price"
            onChange={(e) =>
              setPrice(([a]) => [a, Math.max(Number(e.target.value), a + 100_000)])
            }
            className="range-dual absolute inset-0 w-full"
          />
        </div>
      </div>

      {/* Beds */}
      <div>
        <span className="label block text-ink-mute">Bedrooms</span>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {BED_OPTS.map((b) => (
            <button
              key={b}
              onClick={() => setBeds(b)}
              aria-pressed={beds === b}
              className={`label-sm border px-2.5 py-1.5 transition-colors duration-300 ${
                beds === b
                  ? "border-gold bg-gold/15 text-gold-deep"
                  : "border-line text-ink-mute hover:border-gold"
              }`}
            >
              {b === 0 ? "Any" : `${b}+`}
            </button>
          ))}
        </div>
      </div>

      {/* Baths */}
      <div>
        <span className="label block text-ink-mute">Bathrooms</span>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {BATH_OPTS.map((b) => (
            <button
              key={b}
              onClick={() => setBaths(b)}
              aria-pressed={baths === b}
              className={`label-sm border px-2.5 py-1.5 transition-colors duration-300 ${
                baths === b
                  ? "border-gold bg-gold/15 text-gold-deep"
                  : "border-line text-ink-mute hover:border-gold"
              }`}
            >
              {b === 0 ? "Any" : `${b}+`}
            </button>
          ))}
        </div>
      </div>

      {/* Amenities */}
      <div className="sm:col-span-2 lg:col-span-4">
        <span className="label block text-ink-mute">Amenities</span>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {AMENITIES.map((a) => {
            const on = amenities.includes(a);
            return (
              <button
                key={a}
                onClick={() =>
                  setAmenities((prev) => (on ? prev.filter((x) => x !== a) : [...prev, a]))
                }
                aria-pressed={on}
                className={`label-sm border px-3 py-1.5 transition-all duration-300 ${
                  on
                    ? "border-gold bg-gold/15 text-gold-deep"
                    : "border-line text-ink-mute hover:border-gold hover:text-ink"
                }`}
              >
                {a}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <section id="residences" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:pl-[96px]">
        <SectionHead
          index="I"
          eyebrow="The Plate"
          title="Nine residences, ~currently~ held."
          lede="Every address below has been surveyed, title-checked and photographed in natural light. Six of the nine are off-market: the plate shows what the owner has agreed you may see."
        />

        {/* Filter bar */}
        <div className="glass mt-12 border-gold-hair p-5 md:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <SlidersHorizontal className="h-4 w-4 text-gold-deep" strokeWidth={1.5} />
              <span className="label text-ink">Refine the plate</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSavedOnly((v) => !v)}
                aria-pressed={savedOnly}
                className={`label flex items-center gap-2 border px-3 py-2 transition-colors duration-300 ${
                  savedOnly
                    ? "border-gold bg-gold/15 text-gold-deep"
                    : "border-line text-ink-mute hover:border-gold hover:text-ink"
                }`}
              >
                <Heart className="h-3.5 w-3.5" strokeWidth={1.6} fill={savedOnly ? "currentColor" : "none"} />
                Saved {saved.ids.length > 0 && `(${saved.ids.length})`}
              </button>
              {activeCount > 0 && (
                <button onClick={reset} className="label text-ink-mute underline-offset-4 hover:text-gold-deep hover:underline">
                  Reset {activeCount}
                </button>
              )}
              <button
                onClick={() => setPanel((v) => !v)}
                aria-expanded={panel}
                className="label border border-line px-3 py-2 text-ink lg:hidden"
              >
                {panel ? "Hide" : "Filters"}
              </button>
            </div>
          </div>

          <div className={`${panel ? "block" : "hidden"} lg:block`}>{filters}</div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <p className="label text-ink-mute" aria-live="polite">
              {results.length} {results.length === 1 ? "residence" : "residences"} match
            </p>
            <p className="label-sm text-ink-mute">Prices in USD · indicative</p>
          </div>
        </div>

        {/* Grid */}
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {results.map((l, i) => (
              <Plate
                key={l.id}
                item={l}
                index={i}
                onOpen={() => setOpenId(l.id)}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Empty state */}
        <AnimatePresence>
          {results.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="border-gold-hair mt-14 flex flex-col items-center bg-surface-2/60 px-6 py-20 text-center"
            >
              <svg viewBox="0 0 64 64" className="h-12 w-12 text-gold" aria-hidden>
                <path
                  d="M8 56 32 8 56 56 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <path d="M22 40h20" stroke="currentColor" strokeWidth="1.2" />
              </svg>
              <h3 className="mt-6 font-display text-[clamp(1.5rem,3vw,2.2rem)] text-ink">
                Nothing on the plate matches that.
              </h3>
              <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-ink-soft">
                Most of what we sell never reaches this page. Tell us the brief and we will
                search the register directly.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <button onClick={reset} className="btn-gold label px-6 py-3.5" data-cursor="link">
                  Clear all filters
                </button>
                <button
                  onClick={() => document.getElementById("viewing")?.scrollIntoView({ behavior: "smooth" })}
                  className="btn-outline label px-6 py-3.5 text-ink"
                  data-cursor="link"
                >
                  Send a brief
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <PropertyModal
        listing={openId ? listings.find((l) => l.id === openId) ?? null : null}
        onClose={() => setOpenId(null)}
      />
    </section>
  );
}
