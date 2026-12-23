// Unit tests for the payload-derived public-copy truth rules.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import {
  BAN_FAMILIES,
  buildPayloadTruth,
  copyTruthFailures,
  domText,
} from "./copy-truth.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const passes = JSON.parse(
  readFileSync(join(ROOT, "src/data/game-passes.json"), "utf8"),
);
const codes = JSON.parse(readFileSync(join(ROOT, "src/data/codes.json"), "utf8"));
const truth = buildPayloadTruth(codes, passes);

test("payload truth: seven pass records, two priced at 149, cheapest tie resolves to x2 Range", () => {
  assert.equal(truth.passCount, passes.passes.length);
  assert.equal(truth.passCount, 7);
  const purchasable = passes.passes.filter(
    (p) => p.isForSale && typeof p.price_robux === "number",
  );
  assert.equal(purchasable.length, 2);
  assert.ok(purchasable.every((p) => p.price_robux === 149));
  assert.equal(truth.cheapestPass, "x2 Range");
  assert.equal(truth.cheapestPrice, 149);
  const expected = [...new Set(purchasable.map((p) => p.price_robux))];
  const total = purchasable.reduce((a, b) => a + b.price_robux, 0);
  assert.equal(total, 298);
  assert.deepEqual(
    [...truth.robuxAmounts].sort((a, b) => a - b),
    [...new Set([...expected, total])].sort((a, b) => a - b),
  );
});

test("dom text does not insert a separator between inline elements", () => {
  const html = `<main><p>we will not <span>invent</span> numbers</p></main>`;
  assert.equal(domText(html), "we will not invent numbers");
});

test("research-process denial family catches invent phrasing", () => {
  const html = `<main><p>we will not invent numbers for this guide</p></main>`;
  const failures = copyTruthFailures(html, truth, "/");
  assert.ok(failures.some((f) => /research-process denial/i.test(f)));
});

test("code count claim must match payload active rows", () => {
  const html = `<main><p>There are nine reported working codes listed below.</p></main>`;
  const failures = copyTruthFailures(html, truth, "/");
  assert.ok(
    failures.some((f) => /code count/i.test(f)),
    failures.join("; "),
  );
});

test("ban families are non-empty", () => {
  assert.ok(BAN_FAMILIES.length > 0);
});