# Security Boundaries

This project is a learning prototype, not a production-ready event platform.

Before public use, add:
- Authentication and organiser authorisation for create and delete operations.
- Rate limiting and abuse controls.
- CSRF protections appropriate to the chosen authentication model.
- Database transactions for capacity and duplicate-registration checks.
- Secure handling and retention rules for participant data.
- Structured logs that exclude personal information.

The current API does not authenticate administrative actions. Do not deploy it as-is with real participant data.
