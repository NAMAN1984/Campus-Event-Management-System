const eventsEl = document.querySelector("#events");
const dialog = document.querySelector("#registration");
const form = document.querySelector("#form");
const message = document.querySelector("#message");
let selectedEvent = null;

async function loadEvents() {
  const response = await fetch("/api/events");
  const events = await response.json();
  document.querySelector("#count").textContent = events.length + " events listed";
  eventsEl.replaceChildren();
  events.forEach(event => {
    const card = document.createElement("article");
    card.className = "card";
    const date = document.createElement("div");
    date.className = "date";
    date.textContent = new Date(event.date + "T00:00:00").toLocaleDateString("en-IN", {day:"numeric",month:"short",year:"numeric"});
    const title = document.createElement("h3"); title.textContent = event.title;
    const desc = document.createElement("p"); desc.textContent = event.description;
    const venue = document.createElement("p"); venue.textContent = event.venue + " · " + event.registrations.length + "/" + event.capacity + " registered";
    const button = document.createElement("button"); button.textContent = "Register";
    button.disabled = event.registrations.length >= event.capacity;
    button.addEventListener("click", () => {
      selectedEvent = event;
      document.querySelector("#event-title").textContent = "Register for " + event.title;
      message.textContent = "";
      dialog.showModal();
    });
    card.append(date,title,desc,venue,button);
    eventsEl.append(card);
  });
}
document.querySelector("#close").addEventListener("click", () => dialog.close());
form.addEventListener("submit", async e => {
  e.preventDefault();
  if (!selectedEvent) return;
  const payload = Object.fromEntries(new FormData(form));
  const response = await fetch("/api/events/" + selectedEvent.id + "/register", {
    method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(payload)
  });
  const result = await response.json();
  message.textContent = result.message || result.error;
  if (response.ok) { form.reset(); await loadEvents(); setTimeout(() => dialog.close(), 800); }
});
loadEvents().catch(() => { eventsEl.textContent = "Unable to load events. Please refresh."; });
