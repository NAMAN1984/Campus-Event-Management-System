# Release Readiness Checklist

Before tagging a demonstration release:

- [ ] Install dependencies from a clean checkout.
- [ ] Run `npm run check`.
- [ ] Run `npm test`.
- [ ] Verify event listing and search in a browser.
- [ ] Create an event with valid data.
- [ ] Reject an impossible calendar date.
- [ ] Register once and reject a duplicate registration.
- [ ] Verify event capacity is enforced.
- [ ] Delete a test event and verify it is absent.
- [ ] Confirm no private or real participant data is committed.
- [ ] Update README and API documentation for changed behaviour.

Only mark a step complete after executing it.
