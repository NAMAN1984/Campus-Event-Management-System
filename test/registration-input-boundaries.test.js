const test = require("node:test");
const assert = require("node:assert/strict");
const { validateRegistrationInput } = require("../lib/validation");

test("trims participant name and normalises email case", () => {
  const result = validateRegistrationInput({
    name: "  Dev  ",
    email: "  DEV@EXAMPLE.COM "
  });
  assert.equal(result.valid, true);
  assert.deepEqual(result.value, {
    name: "Dev",
    email: "dev@example.com"
  });
});

test("rejects blank participant name", () => {
  assert.equal(validateRegistrationInput({
    name: "   ",
    email: "dev@example.com"
  }).valid, false);
});

test("rejects missing registration body", () => {
  assert.equal(validateRegistrationInput().valid, false);
});
