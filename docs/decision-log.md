# Architecture Decision Log

## ADR 001: JSON file storage for the learning prototype
**Decision:** Store demo events and registrations in a JSON file.

**Reason:** It keeps the initial project easy to run without configuring a database.

**Trade-offs:** File writes are not transaction-safe under concurrent requests or multiple server processes. A database should replace this approach before production use.

## ADR 002: Shared validation module
**Decision:** Keep event and registration validation in `lib/validation.js`.

**Reason:** The API routes and automated tests can use the same validation rules, reducing duplicated logic.
