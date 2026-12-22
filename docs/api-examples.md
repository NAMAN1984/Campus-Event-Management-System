# API Examples

Start the local server before running these examples.

## List events
```bash
curl http://localhost:3000/api/events
```

## Create an event
```bash
curl -X POST http://localhost:3000/api/events \
  -H "Content-Type: application/json" \
  -d '{"title":"Design Meetup","date":"2027-04-12","venue":"Seminar Hall","description":"Student design talks","capacity":60}'
```

Copy the returned event ID for the registration request.

## Register
```bash
curl -X POST http://localhost:3000/api/events/EVENT_ID/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Aarav","email":"aarav@example.com"}'
```

## Delete
```bash
curl -X DELETE http://localhost:3000/api/events/EVENT_ID
```

These examples use local demo data. Do not send real participant information to an unprotected public instance.
