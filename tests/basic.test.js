const test = require("node:test");
const assert = require("node:assert");
// tests run against compiled dist; run `npm run build` first
const { wordsToDigits } = require("../dist/numbers");
const { normalizePhone, isValidPhone } = require("../dist/phone");
const { normalizeZip, isValidZip } = require("../dist/zip");
const { stripFillers } = require("../dist/fillers");
const { parseSpokenDate } = require("../dist/dates");

test("spoken digits with oh/naught", () => {
  assert.strictEqual(wordsToDigits("nine oh two one oh", { aggressive: true }), "90210");
  assert.strictEqual(wordsToDigits("naught seven six", { aggressive: true }), "076");
});

test("double/triple expansion", () => {
  assert.strictEqual(wordsToDigits("double five nine", { aggressive: true }), "559");
  assert.strictEqual(wordsToDigits("triple eight", { aggressive: true }), "888");
});

test("phone normalization", () => {
  const p = normalizePhone("my number is eight eight two five four eight six six one two");
  assert.strictEqual(p, "8825486612");
  assert.ok(isValidPhone(p));
});

test("zip normalization", () => {
  const z = normalizeZip("oh seven six three oh");
  assert.strictEqual(z, "07630");
  assert.ok(isValidZip(z));
});

test("filler stripping", () => {
  assert.strictEqual(stripFillers("um I want to uh cancel my appointment"), "i want to cancel my appointment");
});

test("spoken dates", () => {
  assert.deepStrictEqual(parseSpokenDate("march fifth"), { month: 3, day: 5 });
  assert.deepStrictEqual(parseSpokenDate("the fifth of march"), { month: 3, day: 5 });
});
