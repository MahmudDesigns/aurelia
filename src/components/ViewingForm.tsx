"use client";

/**
 * Schedule a private viewing — real-time validation, loading state and an
 * animated confirmation. Submits to /api/viewing (mocked server side).
 */
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Calendar, Clock, Loader2, Check } from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";
import { listings } from "@/data/listings";
import { EASE, SectionHead, useRipple } from "./ui";

type Fields = {
  name: string;
  email: string;
  phone: string;
  interest: string;
  date: string;
  time: string;
  party: string;
  message: string;
};

const EMPTY: Fields = {
  name: "",
  email: "",
  phone: "",
  interest: "",
  date: "",
  time: "",
  party: "2",
  message: "",
};

const TIMES = ["09:00", "10:30", "12:00", "14:00", "15:30", "17:00", "18:30"];

function validate(f: Fields): Partial<Record<keyof Fields, string>> {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (!f.name.trim()) e.name = "We need a name for the appointment.";
  else if (f.name.trim().length < 2) e.name = "That looks too short.";
  if (!f.email.trim()) e.email = "An email address is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(f.email.trim())) e.email = "Check the address format.";
  if (f.phone.trim() && !/^[+()\d\s-]{7,20}$/.test(f.phone.trim()))
    e.phone = "Use digits, spaces and + only.";
  if (!f.interest) e.interest = "Choose the residence you would like to see.";
  if (!f.date) e.date = "Pick a date.";
  else {
    const chosen = new Date(`${f.date}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (chosen < today) e.date = "That date has already passed.";
    if (chosen.getDay() === 0) e.date = "The desk is closed on Sundays.";
  }
  if (!f.time) e.time = "Choose a time.";
  if (Number(f.party) < 1 || Number(f.party) > 8) e.party = "Between 1 and 8 guests.";
  if (f.message.length > 600) e.message = "Keep the brief under 600 characters.";
  return e;
}

export default function ViewingForm() {
  const [f, setF] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [ref, setRef] = useState("");
  const ripple = useRipple();

  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const show = (k: keyof Fields) => (touched[k] ? errors[k] : undefined);

  const set = (k: keyof Fields, v: string) => {
    const next = { ...f, [k]: v };
    setF(next);
    // live re-validation once a field has been touched
    if (touched[k]) {
      const errs = validate(next);
      setErrors((prev) => ({ ...prev, [k]: errs[k] }));
    }
  };
  const blur = (k: keyof Fields) => {
    setTouched((t) => ({ ...t, [k]: true }));
    const errs = validate(f);
    setErrors((prev) => ({ ...prev, [k]: errs[k] }));
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(f);
    setErrors(errs);
    setTouched(Object.fromEntries(Object.keys(f).map((k) => [k, true])) as typeof touched);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(`v-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/viewing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(f),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Request failed");
      setRef(data.reference as string);
      setStatus("done");
    } catch {
      setStatus("idle");
      setErrors({ email: "Something went wrong — please email desk@aurelia-estates.com." });
    }
  };

  const field =
    "mt-2 w-full border-b border-line bg-transparent pb-2.5 text-[15px] outline-none transition-colors duration-300 placeholder:text-ink-mute/55 focus:border-gold";

  return (
    <section id="viewing" className="relative bg-surface-2/70 py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:pl-[96px]">
        <SectionHead
          index="X"
          eyebrow="Private Viewing"
          title="Tell us the ~brief~."
          lede="One form, one partner, one working day. We will confirm by email with a proposed time, the survey pack and directions — never with a signboard outside the house."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div className="border-gold-hair bg-surface p-6 md:p-9">
            <AnimatePresence mode="wait">
              {status === "done" ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="flex min-h-[420px] flex-col items-start justify-center"
                  role="status"
                  aria-live="polite"
                >
                  <motion.svg
                    viewBox="0 0 64 64"
                    className="h-16 w-16 text-gold"
                    initial="hidden"
                    animate="show"
                  >
                    <motion.circle
                      cx="32"
                      cy="32"
                      r="29"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      variants={{ hidden: { pathLength: 0, opacity: 0 }, show: { pathLength: 1, opacity: 1 } }}
                      transition={{ duration: 0.9, ease: EASE }}
                    />
                    <motion.path
                      d="M20 33 L28.5 41.5 L45 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1 } }}
                      transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
                    />
                  </motion.svg>

                  <h3 className="mt-7 font-display text-[clamp(1.7rem,3.6vw,2.6rem)] leading-tight text-ink">
                    Your viewing is pencilled in.
                  </h3>
                  <p className="mt-4 max-w-[52ch] text-[15.5px] leading-[1.8] text-ink-soft">
                    Thank you, {f.name.split(" ")[0]}. A partner will confirm{" "}
                    <span className="text-gold-deep">
                      {f.date} at {f.time}
                    </span>{" "}
                    for {f.party} {Number(f.party) === 1 ? "guest" : "guests"} within one working
                    day. The survey pack and directions arrive with the confirmation.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-line pt-6">
                    <span className="label text-ink-mute">Reference</span>
                    <span className="num text-[15px] text-ink">{ref}</span>
                    <span className="hidden h-4 w-px bg-line sm:block" />
                    <span className="label text-ink-mute">Enquiry</span>
                    <span className="num text-[15px] text-ink">
                      {listings.find((l) => l.id === f.interest)?.title ?? "Open brief"}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      setF(EMPTY);
                      setTouched({});
                      setErrors({});
                      setStatus("idle");
                    }}
                    className="btn-outline label mt-8 px-6 py-3.5 text-ink"
                  >
                    Send another request
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={submit}
                  noValidate
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                    {/* Name */}
                    <div>
                      <label htmlFor="v-name" className="label block text-ink-mute">
                        Full name *
                      </label>
                      <input
                        id="v-name"
                        value={f.name}
                        onChange={(e) => set("name", e.target.value)}
                        onBlur={() => blur("name")}
                        placeholder="Helena van der Meer"
                        aria-invalid={!!show("name")}
                        aria-describedby={show("name") ? "e-name" : undefined}
                        className={field}
                      />
                      <FieldError msg={show("name")} id="e-name" />
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="v-email" className="label block text-ink-mute">
                        Email *
                      </label>
                      <input
                        id="v-email"
                        type="email"
                        value={f.email}
                        onChange={(e) => set("email", e.target.value)}
                        onBlur={() => blur("email")}
                        placeholder="you@familyoffice.com"
                        aria-invalid={!!show("email")}
                        aria-describedby={show("email") ? "e-email" : undefined}
                        className={field}
                      />
                      <FieldError msg={show("email")} id="e-email" />
                    </div>

                    {/* Phone */}
                    <div>
                      <label htmlFor="v-phone" className="label block text-ink-mute">
                        Telephone
                      </label>
                      <input
                        id="v-phone"
                        type="tel"
                        value={f.phone}
                        onChange={(e) => set("phone", e.target.value)}
                        onBlur={() => blur("phone")}
                        placeholder="+377 93 00 00 00"
                        aria-invalid={!!show("phone")}
                        className={field}
                      />
                      <FieldError msg={show("phone")} id="e-phone" />
                    </div>

                    {/* Party */}
                    <div>
                      <label htmlFor="v-party" className="label block text-ink-mute">
                        Guests
                      </label>
                      <input
                        id="v-party"
                        type="number"
                        min={1}
                        max={8}
                        value={f.party}
                        onChange={(e) => set("party", e.target.value)}
                        onBlur={() => blur("party")}
                        aria-invalid={!!show("party")}
                        className={`${field} num`}
                      />
                      <FieldError msg={show("party")} id="e-party" />
                    </div>

                    {/* Interest */}
                    <div className="sm:col-span-2">
                      <label htmlFor="v-interest" className="label block text-ink-mute">
                        Residence of interest *
                      </label>
                      <select
                        id="v-interest"
                        value={f.interest}
                        onChange={(e) => set("interest", e.target.value)}
                        onBlur={() => blur("interest")}
                        aria-invalid={!!show("interest")}
                        className={`${field} appearance-none`}
                      >
                        <option value="">Select from the plate…</option>
                        <option value="open">Open brief — advise me</option>
                        {listings.map((l) => (
                          <option key={l.id} value={l.id}>
                            {l.lot} — {l.title}, {l.location}
                          </option>
                        ))}
                      </select>
                      <FieldError msg={show("interest")} id="e-interest" />
                    </div>

                    {/* Date */}
                    <div>
                      <label htmlFor="v-date" className="label flex items-center gap-2 text-ink-mute">
                        <Calendar className="h-3.5 w-3.5" strokeWidth={1.6} /> Preferred date *
                      </label>
                      <input
                        id="v-date"
                        type="date"
                        min={today}
                        value={f.date}
                        onChange={(e) => set("date", e.target.value)}
                        onBlur={() => blur("date")}
                        aria-invalid={!!show("date")}
                        className={`${field} num`}
                      />
                      <FieldError msg={show("date")} id="e-date" />
                    </div>

                    {/* Time */}
                    <div>
                      <span className="label flex items-center gap-2 text-ink-mute">
                        <Clock className="h-3.5 w-3.5" strokeWidth={1.6} /> Preferred time *
                      </span>
                      <div className="mt-3 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Preferred time">
                        {TIMES.map((t) => (
                          <button
                            key={t}
                            type="button"
                            role="radio"
                            aria-checked={f.time === t}
                            onClick={() => {
                              set("time", t);
                              setTouched((x) => ({ ...x, time: true }));
                            }}
                            className={`num border px-3 py-2 text-[13px] transition-colors duration-300 ${
                              f.time === t
                                ? "border-gold bg-gold/15 text-gold-deep"
                                : "border-line text-ink-mute hover:border-gold hover:text-ink"
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                      <FieldError msg={show("time")} id="e-time" />
                    </div>

                    {/* Message */}
                    <div className="sm:col-span-2">
                      <label htmlFor="v-message" className="label block text-ink-mute">
                        The brief <span className="text-ink-mute/60">({600 - f.message.length} left)</span>
                      </label>
                      <textarea
                        id="v-message"
                        rows={4}
                        value={f.message}
                        onChange={(e) => set("message", e.target.value)}
                        onBlur={() => blur("message")}
                        placeholder="Water frontage, a jetty, and a school run under twenty minutes…"
                        aria-invalid={!!show("message")}
                        className={`${field} resize-none`}
                      />
                      <FieldError msg={show("message")} id="e-message" />
                    </div>
                  </div>

                  <div className="mt-9 flex flex-wrap items-center gap-5">
                    <button
                      type="submit"
                      onClick={(e) => ripple(e)}
                      disabled={status === "sending"}
                      data-cursor="link"
                      className="btn-gold label relative flex min-w-[220px] items-center justify-center gap-3 px-8 py-4 disabled:cursor-wait disabled:opacity-70"
                    >
                      {status === "sending" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
                          Sending…
                        </>
                      ) : (
                        "Request the viewing"
                      )}
                    </button>
                    <p className="max-w-[38ch] text-[12.5px] leading-relaxed text-ink-mute">
                      No mailing list, no third parties. We reply from a partner's inbox within one
                      working day.
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* What happens next */}
          <aside className="border border-line bg-surface p-6 md:p-8">
            <span className="label text-gold-deep">What happens next</span>
            <div className="rule my-5" />
            <ol className="space-y-6">
              {[
                ["01", "A partner reads it", "Not a coordinator. The person who will attend the viewing."],
                ["02", "Confirmation within a day", "Time, address under NCE, survey pack and directions."],
                ["03", "The viewing day", "Two hours on site, plus the neighbourhood and the school run."],
                ["04", "The model", "A five-year hold model on your own financing terms, inside 24 hours."],
              ].map(([n, t, b]) => (
                <li key={n} className="flex gap-4">
                  <span className="num shrink-0 text-[12px] text-gold-deep">{n}</span>
                  <span>
                    <span className="block text-[15px] text-ink">{t}</span>
                    <span className="mt-1 block text-[13.5px] leading-relaxed text-ink-soft">{b}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="rule my-6" />
            <p className="text-[13.5px] leading-[1.75] text-ink-soft">
              Prefer to write directly?{" "}
              <a href="mailto:desk@aurelia-estates.com" className="text-gold-deep underline-offset-4 hover:underline">
                desk@aurelia-estates.com
              </a>
            </p>
            <p className="label mt-5 text-ink-mute">Monaco · London · Dubai · New York</p>
          </aside>
        </div>
      </div>
    </section>
  );
}

function FieldError({ msg, id }: { msg?: string; id: string }) {
  return (
    <AnimatePresence>
      {msg && (
        <motion.p
          id={id}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3, ease: EASE }}
          className="flex items-start gap-2 overflow-hidden pt-2 text-[12.5px] text-gold-deep"
          role="alert"
        >
          <AlertCircle className="mt-px h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
          {msg}
        </motion.p>
      )}
    </AnimatePresence>
  );
}
