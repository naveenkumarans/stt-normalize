const test = require("node:test");
const assert = require("node:assert");
const { buildBoostConfig, mergeBoostSets } = require("../dist/index");

test("dedupe keeps highest weight", () => {
  const c = buildBoostConfig(["Metformin", { phrase: "metformin", weight: 15 }]);
  assert.strictEqual(c.length, 1);
  assert.strictEqual(c[0].weight, 15);
});

test("default weight and clamping", () => {
  const c = buildBoostConfig(["cardiology", { phrase: "epic fhir", weight: 99 }]);
  assert.strictEqual(c.find(p => p.phrase === "cardiology").weight, 10);
  assert.strictEqual(c.find(p => p.phrase === "epic fhir").weight, 20);
});

test("merge golden set with overrides", () => {
  const golden = buildBoostConfig(["telehealth", "copay"]);
  const overrides = buildBoostConfig([{ phrase: "copay", weight: 18 }]);
  const merged = mergeBoostSets(golden, overrides);
  assert.strictEqual(merged.find(p => p.phrase === "copay").weight, 18);
});

test("maxPhrases guard", () => {
  const big = Array.from({ length: 501 }, (_, i) => "term" + i);
  assert.throws(() => buildBoostConfig(big));
});
