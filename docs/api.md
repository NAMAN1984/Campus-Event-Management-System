# API Reference

The Express server exposes a small JSON API. Start it with `npm install` and `npm start`; by default it listens on port 3000.

## Events

### List events

`GET /api/events`

Returns an array of event objects.

### Create an event

`POST /api/events`

JSON body:

```json
{
  "title": "Tech Fest",
  "date": "2027-03-15",
  "venue": "Main Auditorium",
  "description": "A student technology event",
  "capacity": 100
}
```

The title and venue are required. Date must use YYYY-MM-DD. Capacity is an integer from 1 to 10000 and defaults to 100.

Success: `201 Created` with the created event.
Invalid input: `400 Bad Request`.

### Register for an event

`POST /api/events/:id/register`

JSON body:

```json
{
  "name": "Aarav",
  "email": "aarav@example.com"
}
```

Success: `201 Created`.
Possible errors: `400` for invalid details, `404` for an unknown event, and `409` for a duplicate registration or a full event.

### Delete an event

`DELETE /api/events/:id`

Success: `200 OK`. Returns `404` when the event does not exist.

## Error format

Errors are returned as JSON:

```json
{ "error": "Human-readable explanation" }
```

## Storage note

The current prototype stores events in `data/events.json`. This is suitable for a local demonstration, not concurrent production workloads. A database and authentication should be added before public deployment.
