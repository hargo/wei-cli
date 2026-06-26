#!/usr/bin/env node
import { convert, UNITS } from "./convert.mjs";

function usage() {
  return [
    "wei - convert between Ethereum units",
    "",
    "usage: wei <amount> <fromUnit> [to] <toUnit>",
    "  examples:",
    "    wei 1 ether wei",
    "    wei 1.5 gwei to wei",
    "    wei 21000000000 wei gwei",
    "",
    `units: ${Object.keys(UNITS).join(", ")}`,
  ].join("\n");
}

const raw = process.argv.slice(2);
if (raw.includes("-h") || raw.includes("--help")) {
  console.log(usage());
  process.exit(0);
}

// Allow an optional "to" connector word: `wei 1 ether to wei`.
const args = raw.filter((a) => a.toLowerCase() !== "to");
if (args.length !== 3) {
  console.error(usage());
  process.exit(1);
}

const [amount, from, to] = args;
try {
  console.log(convert(amount, from, to));
} catch (e) {
  console.error(`error: ${e.message}`);
  process.exit(1);
}
