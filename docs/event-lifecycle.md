# Event Lifecycle

1. An organiser creates an event with a title, date, venue and capacity.
2. The event appears in the public listing.
3. A participant searches and selects an event.
4. The participant submits a name and email address.
5. The server checks the event, duplicate email and remaining capacity.
6. A successful registration is persisted with a timestamp.
7. An organiser may remove an event.

The current prototype does not implement organiser accounts, waitlists, cancellation by participants or email confirmations. Those features should be added with appropriate authorisation and data handling.
