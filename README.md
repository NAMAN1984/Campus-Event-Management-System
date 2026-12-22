# Campus Event Management System

A student project prototype for browsing campus events and registering participants.

## Stack
Node.js, Express, HTML, CSS and JavaScript

## Features
- View upcoming events
- Register with name and email
- Prevent duplicate registrations
- Enforce event capacity
- JSON-file persistence
- REST API to list, create and delete events

## Run locally
```bash
npm install
npm start
```
Open http://localhost:3000

## API
- GET /api/events
- POST /api/events
- POST /api/events/:id/register
- DELETE /api/events/:id

This is a learning prototype. Authentication and role-based authorization should be added before real deployment.

## Documentation and API testing

- [API endpoint reference](docs/api.md)
- [Manual test plan](docs/manual-test-plan.md)
- [Deployment notes and production checklist](docs/deployment-notes.md)
- [Postman collection](postman/Campus-Event-Management-API.postman_collection.json)

Import the Postman collection, start the local server, and use the `baseUrl` variable to send requests. Set `eventId` to an ID returned by the create-event endpoint before testing registration or deletion.

GitHub Actions checks JavaScript syntax on pushes and pull requests to `main`.
