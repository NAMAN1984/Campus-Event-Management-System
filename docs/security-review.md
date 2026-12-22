# Security Review Checklist

The current application is a learning prototype. Before public deployment:

- Add authentication and role-based authorization to create and delete events.
- Apply rate limiting to registration and event-creation routes.
- Validate and normalise all user input on the server.
- Use a database with transactions for capacity enforcement.
- Avoid logging email addresses or other personal data.
- Configure HTTPS and secure deployment headers.
- Add CSRF protection if cookie-based authentication is introduced.
- Define data-retention and deletion procedures.
- Keep dependencies updated and review security advisories.

The current JSON file store is not safe for concurrent production writes.
