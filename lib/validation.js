function cleanText(value, maxLength) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function isValidCalendarDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const parsed = new Date(value + "T00:00:00.000Z");
  return !Number.isNaN(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === value;
}

function validateEventInput(body = {}) {
  const title = cleanText(body.title, 100);
  const date = cleanText(body.date, 10);
  const venue = cleanText(body.venue, 120);
  const description = cleanText(body.description, 500);
  const capacity = Number(body.capacity ?? 100);

  if (!title || !isValidCalendarDate(date) || !venue ||
      !Number.isInteger(capacity) || capacity < 1 || capacity > 10000) {
    return { valid: false, error: "Enter a title, valid date, venue and capacity (1-10000)." };
  }

  return {
    valid: true,
    value: { title, date, venue, description, capacity }
  };
}

function validateRegistrationInput(body = {}) {
  const name = cleanText(body.name, 80);
  const email = cleanText(body.email, 120).toLowerCase();
  if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
    return { valid: false, error: "Name and valid email are required." };
  }
  return { valid: true, value: { name, email } };
}

module.exports = {
  cleanText,
  isValidCalendarDate,
  validateEventInput,
  validateRegistrationInput
};
