# Frequently Asked Questions

## How do I start the project?
Run `npm install`, then `npm start`, and open `http://localhost:3000`.

## How do I add an event?
Send a JSON request to `POST /api/events`. See [API examples](api-examples.md).

## Why was my registration rejected?
Check that the event exists, the email has not already registered and the event has remaining capacity.

## Where is the data stored?
The prototype stores events and registrations in `data/events.json`.

## Is this production ready?
No. Authentication, database transactions, rate limiting, deployment security and privacy controls are still required.
