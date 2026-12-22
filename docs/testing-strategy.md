# Testing Strategy

## Unit tests
The `node:test` suite covers shared input validation, including date boundaries, capacity limits and email normalisation.

## API tests
When adding API integration tests, use a temporary data file and an isolated server port. Cover successful creation, invalid payloads, duplicate registrations, full capacity, unknown event IDs and deletion.

## Browser tests
Verify keyboard navigation, event search, dialog open/close behaviour, loading failures and registration feedback at desktop and mobile widths.

## CI
The GitHub Actions workflow installs dependencies, checks JavaScript syntax and runs the unit tests.

Do not describe manual scenarios as passed until they have been executed in a test environment.
