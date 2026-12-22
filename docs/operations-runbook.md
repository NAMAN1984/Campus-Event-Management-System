# Operations Runbook

## Start
Run `npm install` once, then `npm start`. The default port is 3000; override it with the `PORT` environment variable.

## Verify
Open the home page and request `GET /api/events`. Confirm the response is a JSON array.

## Data backup
Stop the server before manually copying `data/events.json`. Keep backups outside the public directory and restrict access.

## Recovery
If the JSON file is malformed, restore a known-good backup. Do not replace it with an empty array unless intentionally resetting demo data.

## Known limitation
The file-based persistence layer is intended for a single-process demonstration. Multiple concurrent server processes can overwrite each other's changes.
