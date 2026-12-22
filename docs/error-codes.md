# API Error Codes

| Status | Meaning | Client action |
|---|---|---|
| 400 | Invalid request fields | Show validation message and let the user correct input |
| 404 | Event ID does not exist | Refresh the event list |
| 409 | Duplicate registration or event full | Explain the conflict without retrying unchanged input |
| 500 | Unexpected server error | Show a generic message and allow a later retry |

The API returns a JSON object with an `error` field for expected validation and lookup failures. Avoid exposing stack traces or internal filesystem paths to clients.
