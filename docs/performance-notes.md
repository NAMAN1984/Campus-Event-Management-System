# Performance Notes

The current prototype loads the full JSON event file for API operations and renders the event listing in the browser. This is suitable only for a small demonstration dataset.

For larger deployments, consider:
- Database indexes on event date and registration email.
- Pagination for event listings.
- Server-side search and filtering.
- Transactional capacity checks.
- Caching only where invalidation is well defined.
- Monitoring request latency and error rates.

Do not optimise prematurely; measure representative workloads first.
