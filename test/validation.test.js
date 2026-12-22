const test = require("node:test");
const assert = require("node:assert/strict");
const {
  cleanText,
  isValidCalendarDate,
  validateEventInput,
  validateRegistrationInput
} = require("../lib/validation");

test("cleanText trims whitespace and enforces maximum length", () => {
  assert.equal(cleanText("  Campus Fest  ", 20), "Campus Fest");
  assert.equal(cleanText("abcdef", 3), "abc");
  assert.equal(cleanText(42, 10), "");
});

test("calendar date validation rejects impossible dates", () => {
  assert.equal(isValidCalendarDate("2028-02-29"), true);
  assert.equal(isValidCalendarDate("2027-02-29"), false);
  assert.equal(isValidCalendarDate("2027-13-01"), false);
  assert.equal(isValidCalendarDate("15-03-2027"), false);
});

test("event validation accepts a valid event and applies default capacity", () => {
  const result = validateEventInput({
    title: "Tech Fest",
    date: "2027-03-15",
    venue: "Main Hall"
  });
  assert.equal(result.valid, true);
  assert.equal(result.value.capacity, 100);
});

test("event validation rejects missing title and invalid capacity", () => {
  assert.equal(validateEventInput({ date: "2027-03-15", venue: "Hall" }).valid, false);
  assert.equal(validateEventInput({
    title: "Fest", date: "2027-03-15", venue: "Hall", capacity: 0
  }).valid, false);
});

test("registration validation normalises email addresses", () => {
  const result = validateRegistrationInput({ name: "  Riya ", email: "RIYA@example.com " });
  assert.equal(result.valid, true);
  assert.deepEqual(result.value, { name: "Riya", email: "riya@example.com" });
});

test("registration validation rejects invalid email addresses", () => {
  assert.equal(validateRegistrationInput({ name: "Riya", email: "not-an-email" }).valid, false);
});
