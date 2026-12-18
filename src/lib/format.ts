/** Currency + number formatting shared by cards, filters and the calculator. */

export const usd = (n: number, compact = false): string => {
  if (compact) {
    if (n >= 1_000_000_000) return `$${(n / 1_000_000_000).toFixed(2)}B`;
    if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(n >= 10_000_000 ? 1 : 2)}M`;
    if (n >= 1_000) return `$${Math.round(n / 1_000)}K`;
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
};

export const whole = (n: number): string => new Intl.NumberFormat("en-US").format(Math.round(n));

/** Animated counters ease toward the target; this keeps them legible. */
export const countTo = (n: number): string =>
  n >= 1_000_000 ? `${(n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 1)}M` : whole(n);
