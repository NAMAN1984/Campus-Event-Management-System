# Event Storage Format

The prototype stores events as a JSON array. Each event contains:

- `id`: generated identifier.
- `title`: event title.
- `date`: calendar date in YYYY-MM-DD format.
- `venue`: event location.
- `description`: optional short description.
- `capacity`: maximum registration count.
- `registrations`: array of participant name, email and registration timestamp.

Treat this as a prototype format. A database migration should define explicit schema constraints and preserve a backup before conversion.
