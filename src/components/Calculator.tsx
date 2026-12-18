"use client";

/** Mortgage & investment calculator with live donut and area chart. */
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { usd, whole } from "@/lib/format";
import { Counter, SectionHead } from "./ui";

const MAX = 30_000_000;

function Slider({
  id,
  label,
  value,
  min,
  max,
  step,
  onChange,
  display,
}: {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (n: number) => void;
  display: string;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="label text-ink-mute">
          {label}
        </label>
        <span className="num text-[15px] text-ink">{display}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="range-dual mt-3 w-full"
        style={{ pointerEvents: "auto" }}
      />
    </div>
  );
}

export default function Calculator() {
  const [price, setPrice] = useState(6_500_000);
  const [down, setDown] = useState(30);
  const [rate, setRate] = useState(4.85);
  const [term, setTerm] = useState(25);
  const reduce = useReducedMotion();

  // keep the deposit within sensible bounds as price moves
  useEffect(() => {
    if (down > 80) setDown(80);
  }, [price, down]);

  const calc = useMemo(() => {
    const principal = price * (1 - down / 100);
    const r = rate / 100 / 12;
    const n = term * 12;
    const monthly = r === 0 ? principal / n : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = monthly * n;
    const interest = Math.max(0, total - principal);
    const deposit = price - principal;
    const acquisition = price * 0.055; // notary, transfer, legal, roughly
    const grossYield = 0.034; // assumed long-let
    const annualRent = price * grossYield;
    const cashFlow = annualRent / 12 - monthly - price * 0.012 / 12;
    return { principal, monthly, total, interest, deposit, acquisition, annualRent, cashFlow };
  }, [price, down, rate, term]);

  /* Donut: deposit / principal / interest */
  const R = 78;
  const C = 2 * Math.PI * R;
  const parts = [
    { key: "Deposit", v: calc.deposit, c: "#0F2B26" },
    { key: "Principal", v: calc.principal, c: "#C9A66B" },
    { key: "Interest", v: calc.interest, c: "#E4D3AE" },
  ];
  const sum = parts.reduce((a, b) => a + b.v, 0) || 1;
  let acc = 0;

  /* Area chart: balance over the term */
  const pts = useMemo(() => {
    const r = rate / 100 / 12;
    const n = term * 12;
    const out: { x: number; y: number }[] = [];
    let bal = calc.principal;
    for (let m = 0; m <= n; m++) {
      out.push({ x: m / n, y: bal / (price || 1) });
      const int = bal * r;
      bal = Math.max(0, bal + int - calc.monthly);
    }
    return out;
  }, [calc.principal, calc.monthly, rate, term, price]);

  const path = pts
    .map((p, i) => `${i === 0 ? "M" : "L"}${(p.x * 600).toFixed(1)} ${(180 - p.y * 170).toFixed(1)}`)
    .join(" ");
  const area = `${path} L600 180 L0 180 Z`;

  return (
    <section id="calculator" className="relative bg-surface-2/70 py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:pl-[96px]">
        <SectionHead
          index="VI"
          eyebrow="Valuation"
          title="Model the hold, ~not~ the headline."
          lede="Move the four inputs and the whole page agrees with you: monthly repayment, total interest, the shape of the balance, and what the asset nets after running costs."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.15fr]">
          {/* Controls */}
          <div className="border-gold-hair bg-surface p-6 md:p-8">
            <div className="flex items-baseline justify-between">
              <span className="label text-gold-deep">Inputs</span>
              <span className="label-sm text-ink-mute">Illustrative only</span>
            </div>
            <div className="rule my-6" />

            <div className="space-y-8">
              <Slider
                id="c-price"
                label="Purchase price"
                value={price}
                min={500_000}
                max={MAX}
                step={50_000}
                onChange={setPrice}
                display={usd(price)}
              />
              <Slider
                id="c-down"
                label="Down payment"
                value={down}
                min={5}
                max={80}
                step={1}
                onChange={setDown}
                display={`${down}% · ${usd(price * (down / 100), true)}`}
              />
              <Slider
                id="c-rate"
                label="Interest rate"
                value={rate}
                min={1}
                max={9}
                step={0.05}
                onChange={setRate}
                display={`${rate.toFixed(2)} %`}
              />
              <Slider
                id="c-term"
                label="Term"
                value={term}
                min={5}
                max={35}
                step={1}
                onChange={setTerm}
                display={`${term} years`}
              />
            </div>

            <div className="rule my-7" />

            <dl className="space-y-3.5">
              {[
                ["Loan amount", usd(calc.principal)],
                ["Acquisition costs (~5.5%)", usd(calc.acquisition)],
                ["Assumed gross yield", "3.40 %"],
                ["Est. annual rent", usd(calc.annualRent)],
              ].map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-4">
                  <dt className="label-sm text-ink-mute">{k}</dt>
                  <dd className="num text-[14px] text-ink">{v}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-6 border-l border-gold pl-4 text-[12.5px] leading-relaxed text-ink-mute">
              Figures assume a 25-year amortising mortgage, 1.2% annual running costs and a
              long-let tenancy. Not an offer of finance.
            </p>
          </div>

          {/* Outputs */}
          <div className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="border-gold-hair bg-forest-900 p-6 text-ivory">
                <span className="label text-gold-soft">Monthly repayment</span>
                <p className="num mt-3 text-[clamp(1.9rem,4vw,2.8rem)] leading-none text-ivory">
                  <Counter to={calc.monthly} duration={0.7} format={(n) => usd(n)} />
                </p>
                <div className="rule my-4 opacity-50" />
                <p className="text-[13px] leading-relaxed text-ivory/60">
                  Principal & interest, {term} years at {rate.toFixed(2)}%.
                </p>
              </div>
              <div className="border-gold-hair bg-surface p-6">
                <span className="label text-gold-deep">Total interest</span>
                <p className="num mt-3 text-[clamp(1.9rem,4vw,2.8rem)] leading-none text-ink">
                  <Counter to={calc.interest} duration={0.9} format={(n) => usd(n, true)} />
                </p>
                <div className="rule my-4" />
                <p className="text-[13px] leading-relaxed text-ink-soft">
                  Over the full {term}-year term.
                </p>
              </div>
            </div>

            {/* Donut + legend */}
            <div className="border-gold-hair bg-surface p-6">
              <div className="flex items-baseline justify-between">
                <span className="label text-gold-deep">Where the money goes</span>
                <span className="label-sm text-ink-mute">{usd(price + calc.interest, true)} lifetime</span>
              </div>
              <div className="mt-5 flex flex-col items-center gap-6 sm:flex-row">
                <svg viewBox="0 0 200 200" className="h-[180px] w-[180px] shrink-0 -rotate-90">
                  <circle cx="100" cy="100" r={R} fill="none" stroke="var(--surface-3)" strokeWidth="26" />
                  {parts.map((p) => {
                    const frac = p.v / sum;
                    const dash = frac * C;
                    const el = (
                      <motion.circle
                        key={p.key}
                        cx="100"
                        cy="100"
                        r={R}
                        fill="none"
                        stroke={p.c}
                        strokeWidth="26"
                        strokeDasharray={`${dash} ${C - dash}`}
                        initial={{ strokeDashoffset: reduce ? 0 : -acc * C }}
                        animate={{ strokeDashoffset: -acc * C }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                      />
                    );
                    acc += frac;
                    return el;
                  })}
                  <circle cx="100" cy="100" r="52" fill="var(--surface)" />
                </svg>
                <ul className="w-full space-y-3">
                  {parts.map((p) => (
                    <li key={p.key} className="flex items-center justify-between gap-4">
                      <span className="flex items-center gap-3">
                        <span className="h-2.5 w-2.5" style={{ background: p.c }} />
                        <span className="label text-ink-mute">{p.key}</span>
                      </span>
                      <span className="num text-[13.5px] text-ink">
                        {usd(p.v, true)} · {Math.round((p.v / sum) * 100)}%
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Balance area chart */}
            <div className="border-gold-hair bg-surface p-6">
              <div className="flex items-baseline justify-between">
                <span className="label text-gold-deep">Balance over the term</span>
                <span className="label-sm text-ink-mute">Ends at {usd(0)}</span>
              </div>
              <svg viewBox="0 0 600 190" className="mt-4 w-full" role="img" aria-label="Loan balance declining over the term">
                <defs>
                  <linearGradient id="balFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#C9A66B" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#C9A66B" stopOpacity="0.04" />
                  </linearGradient>
                  <linearGradient id="balLine" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#A8874F" />
                    <stop offset="100%" stopColor="#C9A66B" />
                  </linearGradient>
                </defs>
                {[0, 1, 2, 3].map((i) => (
                  <line key={i} x1="0" y1={10 + i * 56} x2="600" y2={10 + i * 56} stroke="var(--line)" strokeWidth="1" />
                ))}
                <motion.path
                  d={area}
                  fill="url(#balFill)"
                  initial={false}
                  animate={{ d: area }}
                  transition={{ duration: 0.4 }}
                />
                <motion.path
                  d={path}
                  fill="none"
                  stroke="url(#balLine)"
                  strokeWidth="2.5"
                  initial={false}
                  animate={{ d: path }}
                  transition={{ duration: 0.4 }}
                />
              </svg>
              <div className="mt-2 flex justify-between">
                <span className="label-sm text-ink-mute">Today</span>
                <span className="label-sm text-ink-mute">Year {Math.round(term / 2)}</span>
                <span className="label-sm text-ink-mute">Year {term}</span>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="border border-line p-6">
                <span className="label text-ink-mute">Est. net monthly cash flow</span>
                <p
                  className={`num mt-3 text-[26px] ${
                    calc.cashFlow >= 0 ? "text-ink" : "text-gold-deep"
                  }`}
                >
                  {calc.cashFlow >= 0 ? "+" : "−"}
                  {usd(Math.abs(calc.cashFlow))}
                </p>
                <p className="mt-2 text-[12.5px] text-ink-mute">Rent less repayment & running costs</p>
              </div>
              <div className="border border-line p-6">
                <span className="label text-ink-mute">Cash required at completion</span>
                <p className="num mt-3 text-[26px] text-ink">{usd(calc.deposit + calc.acquisition, true)}</p>
                <p className="mt-2 text-[12.5px] text-ink-mute">Deposit plus acquisition costs</p>
              </div>
            </div>
          </div>
        </div>

        <p className="label mt-8 text-ink-mute">
          Loan amount {whole(calc.principal)} USD · modelled to {whole(term * 12)} payments
        </p>
      </div>
    </section>
  );
}
