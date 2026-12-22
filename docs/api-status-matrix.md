# Endpoint Status Matrix

| Endpoint | Success | Common errors |
|---|---:|---|
| GET /api/events | 200 | 500 |
| POST /api/events | 201 | 400, 500 |
| POST /api/events/:id/register | 201 | 400, 404, 409, 500 |
| DELETE /api/events/:id | 200 | 404, 500 |

The matrix is a quick reference for client developers. Update it whenever route behaviour changes.
