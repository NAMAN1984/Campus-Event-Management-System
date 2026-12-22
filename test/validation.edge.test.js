const test = require("node:test");
const assert = require("node:assert/strict");
const { isValidCalendarDate, validateEventInput, validateRegistrationInput } =
  require("../lib/validation");

test("date validator accepts leap day only in leap years", () => {
  assert.equal(isValidCalendarDate("2024-02-29"), true);
  assert.equal(isValidCalendarDate("2025-02-29"), false);
});

test("date validator rejects timestamps and whitespace", () => {
  assert.equal(isValidCalendarDate("2027-03-15T00:00:00Z"), false);
  assert.equal(isValidCalendarDate(" 2027-03-15"), false);
});

test("event validator rejects capacity over maximum", () => {
  const result = validateEventInput({
    title: "Workshop", date: "2027-03-15", venue: "Lab", capacity: 10001
  });
  assert.equal(result.valid, false);
});

test("registration validator rejects missing participant name", () => {
  assert.equal(validateRegistrationInput({
    name: " ", email: "person@example.com"
  }).valid, false);
});
