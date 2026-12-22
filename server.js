const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const DATA = path.join(__dirname, "data", "events.json");
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const readEvents = () => JSON.parse(fs.readFileSync(DATA, "utf8"));
const saveEvents = events => fs.writeFileSync(DATA, JSON.stringify(events, null, 2));

app.get("/api/events", (req, res) => res.json(readEvents()));

app.post("/api/events", (req, res) => {
  const { title, date, venue, description = "", capacity = 100 } = req.body;
  if (!title || !date || !venue || !Number.isInteger(Number(capacity)) || Number(capacity) < 1)
    return res.status(400).json({ error: "Valid title, date, venue and capacity are required." });
  const events = readEvents();
  const event = { id: "EV" + Date.now(), title, date, venue, description,
    capacity: Number(capacity), registrations: [] };
  events.push(event);
  saveEvents(events);
  res.status(201).json(event);
});

app.post("/api/events/:id/register", (req, res) => {
  const { name, email } = req.body;
  if (!name || !email || !/^\S+@\S+\.\S+$/.test(email))
    return res.status(400).json({ error: "Name and valid email are required." });
  const events = readEvents();
  const event = events.find(item => item.id === req.params.id);
  if (!event) return res.status(404).json({ error: "Event not found." });
  if (event.registrations.some(item => item.email === email.toLowerCase()))
    return res.status(409).json({ error: "Already registered." });
  if (event.registrations.length >= event.capacity)
    return res.status(409).json({ error: "Event is full." });
  event.registrations.push({ name, email: email.toLowerCase(), registeredAt: new Date().toISOString() });
  saveEvents(events);
  res.status(201).json({ message: "Registration successful." });
});

app.delete("/api/events/:id", (req, res) => {
  const events = readEvents();
  const remaining = events.filter(item => item.id !== req.params.id);
  if (remaining.length === events.length) return res.status(404).json({ error: "Event not found." });
  saveEvents(remaining);
  res.json({ message: "Event deleted." });
});

app.listen(PORT, () => console.log(`Campus Event Management running on http://localhost:${PORT}`));
