# Input Validation Reference

## Event input
- Title is trimmed and limited to 100 characters.
- Date must be a real calendar date in YYYY-MM-DD format.
- Venue is trimmed and limited to 120 characters.
- Description is trimmed and limited to 500 characters.
- Capacity must be an integer from 1 through 10,000; the default is 100.

## Registration input
- Name is trimmed and limited to 80 characters.
- Email is trimmed, lowercased and limited to 120 characters.
- A basic email-format check is applied.

These rules provide basic request hygiene. They do not replace authentication, abuse prevention or robust email verification.
