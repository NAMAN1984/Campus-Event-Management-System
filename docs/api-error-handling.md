# API Error Handling

Clients should handle API responses by status code rather than assuming every request succeeds.

- 400: request data did not pass validation.
- 404: the requested event identifier does not exist.
- 409: the participant is already registered or the event is full.
- 500: the server could not complete the operation.

Display concise messages to users. Do not expose stack traces, filesystem paths or internal error details in the browser.
