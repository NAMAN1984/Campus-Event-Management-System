# Backup and Restore

## Backup
1. Stop the server.
2. Copy `data/events.json` to a private backup location.
3. Record the backup date and application revision.
4. Restrict access because registrations may contain personal contact information.

## Restore
1. Stop the server.
2. Validate that the backup is valid JSON and contains an array.
3. Copy it back to `data/events.json`.
4. Start the server and verify `GET /api/events`.

Never store production backups in the public web directory or commit participant data to Git.
