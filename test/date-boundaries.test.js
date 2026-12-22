const test = require("node:test");
const assert = require("node:assert/strict");
const { isValidCalendarDate } = require("../lib/validation");

test("accepts the first and last valid day of a month", () => {
  assert.equal(isValidCalendarDate("2027-01-01"), true);
  assert.equal(isValidCalendarDate("2027-01-31"), true);
});

test("rejects day zero and day beyond month length", () => {
  assert.equal(isValidCalendarDate("2027-01-00"), false);
  assert.equal(isValidCalendarDate("2027-04-31"), false);
});

test("rejects non-string date values", () => {
  assert.equal(isValidCalendarDate(null), false);
  assert.equal(isValidCalendarDate(20270315), false);
});
