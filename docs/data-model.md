# Data Model

## Event
| Field | Type | Purpose |
|---|---|---|
| id | string | Unique event identifier |
| title | string | Event title |
| date | ISO date | Event date in YYYY-MM-DD |
| venue | string | Event location |
| description | string | Short event details |
| capacity | integer | Maximum registrations |
| registrations | array | Registrations associated with the event |

## Registration
| Field | Type | Purpose |
|---|---|---|
| name | string | Participant display name |
| email | string | Participant contact address |
| registeredAt | ISO timestamp | Registration creation time |

The current implementation embeds registrations inside each event in a JSON file. A relational database design could split events and registrations into separate tables with a unique constraint on event ID and normalised email.
