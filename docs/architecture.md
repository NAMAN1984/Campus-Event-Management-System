# Architecture

The application has three main layers:

1. **Browser interface** — static HTML, CSS and JavaScript under `public/`.
2. **Express API** — routes in `server.js` expose event listing, creation, registration and deletion.
3. **Persistence** — `data/events.json` stores the prototype's event records.

The browser loads events from `GET /api/events`, renders cards and sends registration details to the matching event route. The server validates requests, updates the stored JSON and returns a JSON response.

The current storage approach is intentionally simple and is not suitable for multiple server instances or high-concurrency production use.
