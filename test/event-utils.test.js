const test = require("node:test");
const assert = require("node:assert/strict");
const {
  matchesSearch,
  registrationCount,
  isEventFull,
  sortEventsByDate
} = require("../lib/event-utils");

test("search matches title, venue and description without case sensitivity", () => {
  const event = { title: "Tech Fest", venue: "Main Hall", description: "Coding workshop" };
  assert.equal(matchesSearch(event, "TECH"), true);
  assert.equal(matchesSearch(event, "main"), true);
  assert.equal(matchesSearch(event, "coding"), true);
  assert.equal(matchesSearch(event, "sports"), false);
});

test("registration count safely handles missing registration arrays", () => {
  assert.equal(registrationCount({}), 0);
  assert.equal(registrationCount({ registrations: [{}, {}] }), 2);
});

test("event capacity is calculated from registrations", () => {
  assert.equal(isEventFull({ capacity: 2, registrations: [{}, {}] }), true);
  assert.equal(isEventFull({ capacity: 2, registrations: [{}] }), false);
});

test("date sorting does not mutate the original array", () => {
  const events = [{ date: "2027-05-01" }, { date: "2027-01-01" }];
  const sorted = sortEventsByDate(events);
  assert.equal(sorted[0].date, "2027-01-01");
  assert.equal(events[0].date, "2027-05-01");
});
