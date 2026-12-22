# Organiser Workflow

The current prototype exposes event creation and deletion through its API. A real deployment should place these actions behind an authenticated organiser interface.

Suggested organiser workflow:
1. Confirm the event title, date, venue and capacity.
2. Create the event and record its returned identifier.
3. Review the public event listing for accuracy.
4. Monitor registrations and capacity.
5. Communicate changes through an approved institutional channel.
6. Archive or remove the event when appropriate.

Do not expose administrative API routes to unauthenticated users in a public deployment.
