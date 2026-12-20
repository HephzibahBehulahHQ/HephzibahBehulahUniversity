# EE101 portfolio review test record

The design is inactive. Nothing here authorizes enrolment, submission, review assignments, academic credit or certificate issuance.

## Repeat the synthetic journey

Use a built University page, a disposable Playwright Chromium browser and the PGlite 0.3.14 constructor. From the repository root in an environment that already provides the test dependencies, pass those objects to the CommonJS helper.

```js
const check = require('./scripts/check-ee101-device-receipts.cjs')
const { PGlite } = await import('@electric-sql/pglite')
console.log(await check(browser, campusURL, PGlite))
```

The check creates an isolated browser context and allows only same-origin read requests. The portfolio journey generates two synthetic downloads. No student file, account, connection string or existing database is accepted. The SQL runner checks the base schema and the review fixture, verifies rollback, then runs the device test in another transaction.

## Evidence and limits

On 20 December 2026 the coordinator ran the browser journey and receipt assertions with the SQL runner from bd61146 in isolated Edge and PGlite PostgreSQL 17.5. The first draft contained two divider readings. The revision retained both and added a third. The same attempt returned the same receipt. A changed payload at that attempt returned a conflict. Each version read back the submitted JSON values, and the latest receipt pointed to the revision. No attempts remained after rollback. SQL compares JSON values without requiring identical whitespace or key order.

The initial fixture failed on an unclosed dollar quote. Commit 0a6921e fixed the delimiter. Both SQL fixtures then passed. This checks a single temporary connection with synthetic identity and role definitions. Before deployment verify concurrent submissions and reviews, hosted permissions, identity verification, assignment authority, consent, retention, recovery, assessment policy and the learner-facing workflow. Send no student records through these tests.
