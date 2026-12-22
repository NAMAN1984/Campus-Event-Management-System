# Manual Test Plan

Use a local copy of the application with test data. These checks cover the main browser and API workflows.

## Event listing

1. Start the server with `npm start`.
2. Open `http://localhost:3000`.
3. Confirm existing events are displayed.
4. Search by event title, venue and description.
5. Search for text that does not exist and confirm the empty state is shown.

## Event creation

| Test | Expected result |
|---|---|
| Submit a complete event | Event is created and appears in the list |
| Leave title blank | Request is rejected with HTTP 400 |
| Use an invalid date | Request is rejected with HTTP 400 |
| Set capacity to zero | Request is rejected with HTTP 400 |
| Set capacity above 10000 | Request is rejected with HTTP 400 |

## Registration

| Test | Expected result |
|---|---|
| Register with a valid name and email | Registration succeeds |
| Submit an invalid email | Request is rejected with HTTP 400 |
| Register the same email twice | Duplicate is rejected with HTTP 409 |
| Register after capacity is reached | Registration is rejected with HTTP 409 |
| Use an unknown event ID | Request returns HTTP 404 |

## Event deletion

1. Delete an existing event using its ID.
2. Confirm it is no longer returned by `GET /api/events`.
3. Try deleting the same ID again and confirm HTTP 404.

## Persistence

Restart the server and confirm that saved event data remains available in `data/events.json`.

Record the date, environment, test result and any issue found when executing this plan. These are manual test cases, not evidence that the application has already passed them.
