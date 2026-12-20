# University data boundary

The owner selected the existing **HephzibahBehulahHQ** Supabase project and **hephzibah_university** schema. Reuse this schema. Do not create another project, change project-wide mail or Auth settings, repurpose another product’s data, or expose an administrative key to the browser.

## Installed state

The two remote changes were recorded as `hephzibah_university_private_learning_records` and `hephzibah_university_explicit_member_checks`. [The schema snapshot](../database/university-schema.sql) describes their combined result. It is for reference and isolated provisioning, not a script to rerun against the deployed tables.

- Membership refers to a project identity. Only an active University membership tied to a non-anonymous identity satisfies the student read policy. A deleted identity loses the association. Retention and deletion of disconnected records need an approved process before collecting real data.
- Enrolment is an independent per-course decision. The database does not grant enrolment based on successful login.
- Practice records hold optional EE101 module files up to 64 KiB in expanded JSON. The practice endpoint checks the file format and course, and the database enforces membership and revision checks.
- Submissions carry separate attempt numbers and receipt IDs. The service role receives select and insert privileges for this table. It must check active enrolment and validate the submission before inserting. The EE101 workflow below requires separate panel assignment.

No anonymous table grants or direct learner writes. A privileged backend can bypass RLS. Keep privileged operations server-side, verify the current user and active membership on every request, and never trust a member ID supplied by the browser. The schema shares a Supabase project with other products. Its namespace alone does not provide isolation.

## Checks and next work

[Transactional test](../database/check-university.sql) uses synthetic identities with deferred constraints, local authenticated role and rollback. Run the entire file in one transaction on a disposable test database. It exercises two active memberships, a suspended one, an unrelated identity and an anonymous identity across four tables. No real Auth accounts are created. The live checks passed 20 visibility cases and eight permission checks. Security and performance advisor output was filtered for this schema. Repeat after policy changes.

Follow [the account contract](ACCOUNT-AND-LEARNING-RECORDS.md) for user-facing work. Registration, a fresh login challenge, actual mail delivery, recovery, account separation, durable write/reopen, deletion, backup restore and review with real test accounts are outstanding. Website practice downloads continue to work independently.

## Private practice service

Migration `hephzibah_university_versioned_practice` matches [practice-file.sql](../database/practice-file.sql). The [Edge Function](../supabase/functions/hephzibah-university-practice/index.js) authenticates each bearer with Auth /user before using the internal service key. Deploy with gateway verify_jwt disabled for the browser preflight and this explicit Auth check. The RPC is service-only and uses invoker rights. No browser member IDs are accepted as identity. No submissions, enrolment or member activation occur here.

POST JSON to /functions/v1/hephzibah-university-practice from the public campus origin. Send action read and module EE101-M1 through EE101-M4. An empty record starts at revision zero. For action save include document and the previously read revision. On 409 preserve the tab copy and require review. After a timeout reread before retry. The response includes only canonical lab inputs, revision and savedAt. Keep the existing download path available.

Run node scripts/check-practice.mjs and run database/check-practice.sql as a transaction in isolation. Deployment preflight returned 204 and unsigned read returned 401. Rollback checks passed on deployed SQL and advisors reported no findings for this schema. A signed-in end-to-end session is still outstanding.

## Member files

The campus sends an existing-user email challenge with create_user false on explicit request. Sign-in is kept in memory inside the dialog. Closing clears the local identity, drops the in-memory file and requests local logout. The provider may retain an unexpired session if offline. The dialog expires after 15 minutes or earlier on shorter token lifetimes. No account is created, membership granted or file sent automatically.

Active members check the current revision, explicitly choose and confirm a downloaded lab file, and can download a copy for the lab's Open file control. Local files survive logout. Run the exported function in [check-member.cjs](../scripts/check-member.cjs) with an isolated Playwright page on the built campus. It intercepts Auth and practice requests with fixtures before any form submission. No test emails. Test a real account pair separately before opening registration.

## Private EE101 progress

The deployed migration hephzibah_university_private_study_progress is recorded in [study-progress.sql](../database/study-progress.sql). This member-owned checklist is for self-reported study only. It has no grade, enrolment or award field. Only a confirmed, signed-in, active member can use the endpoint. The RPC derives membership from the identity checked in the function and is executable only by the service role. The authenticated table policy allows own active membership reads only.

Use the practice endpoint with action progress and course EE101. Omit reviewed and revision together for reads. For writes send unique canonical lesson IDs and the last confirmed revision, or zero to create. An empty array resets the marks. A conflict preserves the local selections until explicit reload. No browser storage or automatic transfer from guest practice. Use [the rollback test](../database/check-study-progress.sql) on an isolated database. The live migration passed the transaction checks with synthetic identities, with no University findings in the two advisor reports. The separate two-member checklist test passed on 20 December 2026. Registration remains closed.


## EE101 independent assignment and receipts

[Loaded divider assignment](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/assignment/EE101) · activity EE101-load-v1. The five-point rubric covers unloaded current, unloaded and loaded voltage, the meter limit, and interval interpretation. A second reviewer verified the computations. The learner supplies four numeric strings and a short explanation. The draft stays on the page until explicitly downloaded. Reopen a JSON draft or the evidence from an earlier receipt with Open draft. No submission takes place during import. Leave personal information out of answers.

[Service implementation](../supabase/functions/hephzibah-university-receipt/index.js) · [SQL snapshot](../database/ee101-receipt.sql). HQ migration hephzibah_university_ee101_receipt installs the service-only invoker function. The separate Edge Function verifies the token through Auth /user and requires a confirmed non-anonymous identity before calling the RPC. Gateway JWT verification is disabled for browser preflight and the handler performs authentication. Only the server supplies the identity. No credentials or student records belong in this repository.

The active membership and EE101 enrolment rows are locked for the operation. Only this activity is supported. A latest request returns the caller’s latest receipt or empty. Submit includes a positive sequential attempt number and evidence. Exact retries return the same receipt. Changed evidence on an existing attempt or gaps produce a conflict. An unchanged new attempt is refused. Revisions append a row. Neither the student nor this service can update earlier receipts. Download each receipt separately. A receipt records delivery only.

Tests use synthetic records. Run database/check-ee101-receipt.sql in a disposable database with the schema and RPC installed. It rolls back. The two-identity SQL test passed before and after deployment. No test submissions remained. Security and performance advisor results contained no University finding. The browser received HTTP 401 for a request without sign-in. Use scripts/check-assignment.cjs on an isolated browser page with Supabase requests intercepted. It exercises the draft, bad file, cancellation, receipt download, enrolment check and modal cleanup. Never use real learner credentials in this fixture.

Keep enrolment closed pending authorization, real-account acceptance, privacy and retention decisions, backups, support and academic review. No real lecturer assignments, learner grades or credentials have been issued.


## EE101 review and appeals

Only the owner can provision a panel through database administration. The live release created no panel or role assignments. Keep enrolment closed pending real-account tests, privacy and retention decisions, academic authorization, backups and learner support. Do not assign roles based on profile metadata. Do not post receipt IDs, evidence, account identifiers or feedback publicly.

Use Member files → Review and appeals with a receipt ID from an authorised assignment. Students can also select View feedback and appeals on their latest receipt. Review edits stay in the dialog until confirmation. Downloaded evidence is separate. A receipt does not confer access. The service verifies the signed-in identity with Auth, checks active membership and requires an active course enrolment for the learner. Each panel applies to a single EE101-load-v1 receipt. Revisions submitted under another receipt require separate review. An assigned reviewer receives the exercise evidence without the learner's account identifiers. The learner can read released decisions but cannot view proposed marks or internal return notes.

| Step | Authorised action |
|---|---|
| Marker | Record 0 or 1 for each of the five rubric criteria and explain the judgement. |
| Moderator | Return with a reason or approve the exact proposed marks and feedback. Returning requires a fresh proposal. |
| Learner | Read the released decision and request reconsideration with a reason. |
| Independent appeal reviewer | After an appeal, record all five criteria and a reasoned decision. The released decision history remains visible. |

A reviewer cannot mark their own submission. Assign three distinct active reviewers and keep the panel roster stable throughout a decision. Disable a panel to stop staff access. Escalate personnel changes or disputed access to the owner. Never overwrite an earlier decision. This implementation supports a single appeal per receipt. It does not impose academic pass thresholds or automatically issue credentials. Institutional policy on further escalation, withdrawal access, and retention still requires approval.

HQ migrations hephzibah_university_ee101_review and hephzibah_university_ee101_review_private correspond to [schema and RPC](../database/ee101-review.sql) and [direct access restrictions](../database/ee101-review-private.sql). The [Edge Function](../supabase/functions/hephzibah-university-review/index.js) verifies the bearer with Auth /user and requires a confirmed non-anonymous account. Gateway JWT verification is off for preflight. The function derives identity on the server. Public and authenticated roles have no direct table grants. Only the service can invoke the review RPC. The service has no panel write privilege or decision update/delete privilege. The RPC locks the course enrolment, validates the requested transition and rejects stale revisions. Decision rows keep the actor, receipt, action, score when applicable, feedback, revision and time. After a delivery error reload before deciding again.

Run [the rollback checks](../database/check-ee101-review.sql) in isolation with the receipt schema and migrations installed. They cover separate synthetic identities, returned and revised proposals, withheld feedback, independent moderation, conflict handling, appeals, revocation and database privileges. Security advisors reported no University findings after the explicit direct-access policies. Performance advisors flagged the three unused panel indexes on the empty roster. Retain them for the reviewer foreign keys. A real four-account browser exercise remains pending.
