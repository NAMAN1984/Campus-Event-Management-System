# QA Test Matrix

| Area | Current automated coverage | Additional recommended coverage |
|---|---|---|
| Event input | Validation unit tests | HTTP request integration |
| Registration input | Validation unit tests | Duplicate and capacity route tests |
| Date parsing | Boundary unit tests | Browser timezone checks |
| Event listing | Utility tests | Browser rendering tests |
| Persistence | Not covered end-to-end | Restart and concurrent-write tests |
| Access control | Not implemented | Authentication and authorisation tests |

Use this matrix to identify test gaps; do not treat unimplemented checks as passed.
