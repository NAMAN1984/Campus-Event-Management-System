const eventsEl = document.querySelector("#events");
const dialog = document.querySelector("#registration");
const form = document.querySelector("#form");
const message = document.querySelector("#message");
const searchInput = document.querySelector("#event-search");
const emptyState = document.querySelector("#empty-state");
let selectedEvent = null;
let allEvents = [];

function renderEvents() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = allEvents.filter(event =>
    [event.title, event.venue, event.description]
      .some(value => String(value || "").toLowerCase().includes(query))
  );

  document.querySelector("#count").textContent =
    filtered.length + " of " + allEvents.length + " events shown";
  emptyState.hidden = filtered.length !== 0;
  eventsEl.replaceChildren();

  filtered.forEach(event => {
    const card = document.createElement("article");
    card.className = "card";
    const date = document.createElement("div");
    date.className = "date";
    date.textContent = new Date(event.date + "T00:00:00").toLocaleDateString(
      "en-IN", { day: "numeric", month: "short", year: "numeric" }
    );
    const title = document.createElement("h3");
    title.textContent = event.title;
    const desc = document.createElement("p");
    desc.textContent = event.description || "More details coming soon.";
    const venue = document.createElement("p");
    const registered = Array.isArray(event.registrations) ? event.registrations.length : 0;
    venue.textContent = event.venue + " · " + registered + "/" + event.capacity + " registered";
    const button = document.createElement("button");
    button.textContent = registered >= event.capacity ? "Full" : "Register";
    button.disabled = registered >= event.capacity;
    button.addEventListener("click", () => {
      selectedEvent = event;
      document.querySelector("#event-title").textContent = "Register for " + event.title;
      message.textContent = "";
      dialog.showModal();
    });
    card.append(date, title, desc, venue, button);
    eventsEl.append(card);
  });
}

async function loadEvents() {
  const response = await fetch("/api/events");
  if (!response.ok) throw new Error("The events service returned an error.");
  const events = await response.json();
  if (!Array.isArray(events)) throw new Error("Unexpected event data.");
  allEvents = events;
  renderEvents();
}

searchInput.addEventListener("input", renderEvents);
document.querySelector("#close").addEventListener("click", () => dialog.close());

form.addEventListener("submit", async event => {
  event.preventDefault();
  if (!selectedEvent) return;
  const submitButton = form.querySelector('button[type="submit"], .primary');
  submitButton.disabled = true;
  message.textContent = "Submitting registration…";
  try {
    const payload = Object.fromEntries(new FormData(form));
    const response = await fetch("/api/events/" + encodeURIComponent(selectedEvent.id) + "/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    message.textContent = result.message || result.error || "Registration could not be completed.";
    if (response.ok) {
      form.reset();
      await loadEvents();
      setTimeout(() => dialog.close(), 800);
    }
  } catch (error) {
    message.textContent = "Unable to submit right now. Please try again.";
  } finally {
    submitButton.disabled = false;
  }
});

loadEvents().catch(() => {
  eventsEl.textContent = "Unable to load events. Please refresh.";
});
