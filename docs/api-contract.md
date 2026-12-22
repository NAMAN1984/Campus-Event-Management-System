# API Contract

## GET /api/events
Returns an array of event objects.

## POST /api/events
Accepts JSON fields: `title`, `date`, `venue`, optional `description` and optional `capacity`. A successful request returns the created event with status 201.

## POST /api/events/:id/register
Accepts `name` and `email`. A successful request returns a confirmation message with status 201. Invalid input returns 400; unknown event returns 404; duplicate or full event returns 409.

## DELETE /api/events/:id
Deletes the matching event and returns a confirmation. Unknown IDs return 404.

All request and response examples should be kept in sync with the implementation and Postman collection.
