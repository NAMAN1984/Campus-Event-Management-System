# Deployment Notes

## Local setup

1. Install a supported Node.js release.
2. Clone the repository.
3. Run `npm install`.
4. Run `npm start`.
5. Open `http://localhost:3000`.

The server uses port 3000 by default. Set the `PORT` environment variable to use another port.

## Data storage

Events are stored in `data/events.json`. The application creates or updates this file when event data changes. Keep a backup before replacing or resetting it.

## Before production deployment

This repository is a learning prototype. Complete the following work before exposing it to public users:

- Replace JSON-file storage with a transactional database.
- Add authentication and role-based authorization for event creation and deletion.
- Add rate limiting and stronger request validation.
- Use HTTPS and secure environment configuration.
- Add automated API integration tests and operational logging.
- Define backup, restore and data-retention procedures.

Do not treat the current prototype's event-management endpoints as an authenticated production service.
