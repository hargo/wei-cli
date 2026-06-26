import { test } from "node:test";
import assert from "node:assert/strict";
import { convert, decimalsFor, formatUnits, parseUnits } from "../src/convert.mjs";

test("parseUnits: whole number", () => {
  assert.equal(parseUnits("1", 18), 10n ** 18n);
});

test("parseUnits: fractional", () => {
  assert.equal(parseUnits("1.5", 9), 1_500_000_000n);
});

test("formatUnits: whole", () => {
  assert.equal(formatUnits(10n ** 18n, 18), "1");
});

test("formatUnits: fractional strips trailing zeros", () => {
  assert.equal(formatUnits(1_500_000_000n, 9), "1.5");
});

test("convert: 1 ether -> wei", () => {
  assert.equal(convert("1", "ether", "wei"), "1000000000000000000");
});

test("convert: 1 ether -> gwei", () => {
  assert.equal(convert("1", "ether", "gwei"), "1000000000");
});

test("convert: 1e9 gwei -> ether", () => {
  assert.equal(convert("1000000000", "gwei", "ether"), "1");
});

test("convert: 1.5 gwei -> wei", () => {
  assert.equal(convert("1.5", "gwei", "wei"), "1500000000");
});

test("convert: round trip ether<->wei preserves value", () => {
  assert.equal(convert(convert("1.234567", "ether", "wei"), "wei", "ether"), "1.234567");
});

test("eth alias equals ether", () => {
  assert.equal(convert("2", "eth", "wei"), convert("2", "ether", "wei"));
});

test("parseUnits: too many decimals throws", () => {
  assert.throws(() => parseUnits("1.5", 0));
});

test("decimalsFor: unknown unit throws", () => {
  assert.throws(() => decimalsFor("doge"));
});

test("parseUnits: invalid amount throws", () => {
  assert.throws(() => parseUnits("abc", 18));
});
