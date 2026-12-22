const express = require("express");
const { randomUUID } = require("crypto");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const DATA = path.join(__dirname, "data", "events.json");

app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

function readEvents() {
  try {
    const parsed = JSON.parse(fs.readFileSync(DATA, "utf8"));
    if (!Array.isArray(parsed)) throw new Error("Event data must be an array.");
    return parsed;
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

function saveEvents(events) {
  const temporaryFile = DATA + ".tmp";
  fs.writeFileSync(temporaryFile, JSON.stringify(events, null, 2));
  fs.renameSync(temporaryFile, DATA);
}

function cleanText(value, maxLength) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

app.get("/api/events", (req, res, next) => {
  try {
    res.json(readEvents());
  } catch (error) {
    next(error);
  }
});

app.post("/api/events", (req, res, next) => {
  try {
    const title = cleanText(req.body.title, 100);
    const date = cleanText(req.body.date, 10);
    const venue = cleanText(req.body.venue, 120);
    const description = cleanText(req.body.description, 500);
    const capacity = Number(req.body.capacity ?? 100);

    if (!title || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        Number.isNaN(Date.parse(date)) || !venue ||
        !Number.isInteger(capacity) || capacity < 1 || capacity > 10000) {
      return res.status(400).json({ error: "Enter a title, valid date, venue and capacity (1-10000)." });
    }

    const events = readEvents();
    const event = {
      id: randomUUID(),
      title,
      date,
      venue,
      description,
      capacity,
      registrations: []
    };
    events.push(event);
    saveEvents(events);
    res.status(201).json(event);
  } catch (error) {
    next(error);
  }
});

app.post("/api/events/:id/register", (req, res, next) => {
  try {
    const name = cleanText(req.body.name, 80);
    const email = cleanText(req.body.email, 120).toLowerCase();
    if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ error: "Name and valid email are required." });
    }

    const events = readEvents();
    const event = events.find(item => item.id === req.params.id);
    if (!event) return res.status(404).json({ error: "Event not found." });
    if (!Array.isArray(event.registrations)) event.registrations = [];
    if (event.registrations.some(item => item.email.toLowerCase() === email)) {
      return res.status(409).json({ error: "Already registered." });
    }
    if (event.registrations.length >= event.capacity) {
      return res.status(409).json({ error: "Event is full." });
    }

    event.registrations.push({
      name,
      email,
      registeredAt: new Date().toISOString()
    });
    saveEvents(events);
    res.status(201).json({ message: "Registration successful." });
  } catch (error) {
    next(error);
  }
});

app.delete("/api/events/:id", (req, res, next) => {
  try {
    const events = readEvents();
    const remaining = events.filter(item => item.id !== req.params.id);
    if (remaining.length === events.length) {
      return res.status(404).json({ error: "Event not found." });
    }
    saveEvents(remaining);
    res.json({ message: "Event deleted." });
  } catch (error) {
    next(error);
  }
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: "Something went wrong while processing the request." });
});

app.listen(PORT, () => console.log(`Campus Event Management running on http://localhost:${PORT}`));
