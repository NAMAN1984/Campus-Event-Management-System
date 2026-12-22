function matchesSearch(event, query) {
  const needle = String(query || "").trim().toLowerCase();
  if (!needle) return true;
  return [event.title, event.venue, event.description]
    .some(value => String(value || "").toLowerCase().includes(needle));
}

function registrationCount(event) {
  return Array.isArray(event.registrations) ? event.registrations.length : 0;
}

function isEventFull(event) {
  return registrationCount(event) >= Number(event.capacity || 0);
}

function sortEventsByDate(events) {
  return [...events].sort((a, b) => String(a.date).localeCompare(String(b.date)));
}

if (typeof module !== "undefined") {
  module.exports = { matchesSearch, registrationCount, isEventFull, sortEventsByDate };
}
