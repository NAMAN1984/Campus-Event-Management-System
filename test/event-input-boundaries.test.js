const test = require("node:test");
const assert = require("node:assert/strict");
const { validateEventInput } = require("../lib/validation");

const base = {
  title: "Campus Workshop",
  date: "2027-05-20",
  venue: "Innovation Lab",
  capacity: 1
};

test("accepts minimum capacity", () => {
  assert.equal(validateEventInput(base).valid, true);
});

test("accepts maximum supported capacity", () => {
  assert.equal(validateEventInput({ ...base, capacity: 10000 }).valid, true);
});

test("rejects capacity above maximum", () => {
  assert.equal(validateEventInput({ ...base, capacity: 10001 }).valid, false);
});

test("trims surrounding whitespace from event text", () => {
  const result = validateEventInput({ ...base, title: "  Workshop  " });
  assert.equal(result.valid, true);
  assert.equal(result.value.title, "Workshop");
});
