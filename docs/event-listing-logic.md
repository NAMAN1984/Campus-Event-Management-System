# Event Listing Logic

The browser uses shared helpers from `lib/event-utils.js`:

- Search checks title, venue and description without case sensitivity.
- Registration count safely handles events without a registration array.
- Capacity checks compare the registration count with the event capacity.
- Date sorting returns a new array and does not mutate the input.

The helpers are covered by Node's built-in test runner. Keep browser and server assumptions aligned when changing event fields.
