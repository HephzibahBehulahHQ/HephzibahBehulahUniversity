# University data boundary

The owner selected the existing **HephzibahBehulahHQ** Supabase project and **hephzibah_university** schema. Reuse this schema. Do not create another project, change project-wide mail or Auth settings, repurpose another product’s data, or expose an administrative key to the browser.

## Installed state

The two remote changes were recorded as `hephzibah_university_private_learning_records` and `hephzibah_university_explicit_member_checks`. [The schema snapshot](../database/university-schema.sql) describes their combined result. It is for reference and isolated provisioning, not a script to rerun against the deployed tables.

- Membership refers to a project identity. Only an active University membership tied to a non-anonymous identity satisfies the student read policy. A deleted identity loses the association. Retention and deletion of disconnected records need an approved process before collecting real data.
- Enrolment is an independent per-course decision. The database does not grant enrolment based on successful login.
- Practice records hold optional EE101 module files up to 64 KiB in expanded JSON. The future server must validate the exact file format, ownership, revision and canonical course before acknowledging a save.
- Submissions carry separate attempt numbers and receipt IDs. The service role receives select and insert privileges for this table. It must check active enrolment and validate the submission before inserting. No marker, grading, certificate or approval workflow has been enabled.

No anonymous table grants or direct learner writes. A privileged backend can bypass RLS. Keep privileged operations server-side, verify the current user and active membership on every request, and never trust a member ID supplied by the browser. The schema shares a Supabase project with other products. Its namespace alone does not provide isolation.

## Checks and next work

[Transactional test](../database/check-university.sql) uses synthetic identities with deferred constraints, local authenticated role and rollback. Run the entire file in one transaction on a disposable test database. It exercises two active memberships, a suspended one, an unrelated identity and an anonymous identity across four tables. No real Auth accounts are created. The live checks passed 20 visibility cases and eight permission checks. Security and performance advisor output was filtered for this schema. Repeat after policy changes.

Follow [the account contract](ACCOUNT-AND-LEARNING-RECORDS.md) for user-facing work. Registration, a fresh login challenge, actual mail delivery, recovery, account separation, durable write/reopen, deletion, backup restore and review with real test accounts are outstanding. Website practice downloads continue to work independently.
