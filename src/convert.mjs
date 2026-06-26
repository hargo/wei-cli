// Ethereum unit conversion, BigInt-based, no dependencies.
// A unit's value is the number of decimal places it has relative to wei.

export const UNITS = {
  wei: 0,
  kwei: 3,
  mwei: 6,
  gwei: 9,
  szabo: 12,
  finney: 15,
  ether: 18,
  eth: 18,
};

/** Decimal places for a unit (relative to wei). Throws on unknown units. */
export function decimalsFor(unit) {
  const d = UNITS[String(unit).toLowerCase()];
  if (d === undefined) throw new Error(`unknown unit: ${unit}`);
  return d;
}

/** Parse a decimal `amount` of a unit with `decimals` places into wei (BigInt). */
export function parseUnits(amount, decimals) {
  const s = String(amount);
  if (!/^\d+(\.\d+)?$/.test(s)) throw new Error(`invalid amount: ${amount}`);
  const [whole, frac = ""] = s.split(".");
  if (frac.length > decimals) {
    throw new Error(`too many decimal places for this unit (max ${decimals})`);
  }
  const fracPadded = (frac + "0".repeat(decimals)).slice(0, decimals);
  return BigInt(whole) * 10n ** BigInt(decimals) + BigInt(fracPadded || "0");
}

/** Format a wei `value` (BigInt) as a decimal string in a unit with `decimals`. */
export function formatUnits(value, decimals) {
  const v = BigInt(value);
  if (v < 0n) throw new Error("negative value");
  const base = 10n ** BigInt(decimals);
  const whole = v / base;
  const frac = v % base;
  if (frac === 0n) return whole.toString();
  const fracStr = frac.toString().padStart(decimals, "0").replace(/0+$/, "");
  return `${whole}.${fracStr}`;
}

/** Convert `amount` expressed in `from` to a string expressed in `to`. */
export function convert(amount, from, to) {
  const wei = parseUnits(amount, decimalsFor(from));
  return formatUnits(wei, decimalsFor(to));
}
