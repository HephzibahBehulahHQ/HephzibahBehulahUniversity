# EE101 course completion verification

[Public checker](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/verify) · [Member files](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/dashboard)

The register is installed without any policy, enrolment or award. Keep issuance closed. A verification record confirms a course code's current status. It cannot prove who is presenting it. Do not claim a degree, accreditation or professional entitlement. A practice score, a submission receipt, a checklist or a released mark alone cannot trigger issuance.

## Checking a shared record

1. Open the public checker from the University campus. Use a code the holder chose to share. Never send a password, email sign-in code or coursework.
2. Enter the code manually or expand **Use a downloaded verification record**. Select the original EE101-verification.txt on your device. Check the printed date and last six characters. Use **Cancel** to keep your current entry.
3. **Use this code** fills the field. **Check status** sends the code to the register. A readable file and its printed date do not establish validity. Check the live result even if the holder downloaded the record recently.
4. Only a valid result confirms the current course completion code. If held, wait for review. A revoked code no longer confirms completion. Check unknown codes with the holder. An unavailable register gives no decision. Choose **Clear** when finished. Downloaded files remain on the device.

The file reader accepts the original seven-line EE101 record with LF or CRLF line breaks and an optional final newline. The maximum size is 2 KiB. It checks the structure locally, including the fixed University URL. It never follows a link from a file or uploads the document.

## Authority and release controls

The owner must first approve the course standards, pass requirement, other completion evidence, issuer, consent and sharing terms, appeals process, retention, support and recovery procedures. Keep decisions and real references in private records. Use a new policy version for changed rules. The database owner records the approved decision reference and threshold, with activation separate and disabled by default. Never use the test thresholds as actual policy.

The database owner alone can call issue_ee101 under the documented approval process. Check the latest receipt and decision revision, full course completion evidence and a separate issuance approval before invoking it. The function checks the policy, enrolment, membership, latest attempt, latest approved or resolved revision, minimum points and absence of an unrevoked award. It requires two distinct non-empty private references. The authenticity of the underlying records and completion of the full programme require human review. Keep an audit of who authorised those references. Do not expose this operation through a browser or Edge Function.

If the learner appeals or files a new attempt the previous code goes on hold. It stays held even after a later resolution until a new explicit decision. For an authorised revocation, the database owner appends the affected code and a private decision reference to ee101_revocations. Preserve the earlier row. Issue a new code only after fresh checks and approval. The previous code will still read revoked. A withdrawn or suspended account does not automatically revoke an already earned award. Handle such decisions separately.

## Data flow

The [register](../database/ee101-certificates.sql) matches HQ migration hephzibah_university_ee101_certificate_register. No direct web-client table access. The service has read access to selected columns only. The [Edge Function](../supabase/functions/hephzibah-university-certificate/index.js) accepts two JSON POST shapes. Gateway JWT verification is disabled for public lookup and preflight. The private mine action verifies a confirmed, non-anonymous account through Auth /user and derives identity on the server. It returns the active member's latest record only. The check action takes one random certificate UUID and returns only valid, held, revoked or unknown. No list, identity, score, receipt or evidence is returned. Responses use no-store. Never put real codes in URLs, logs, tests or GitHub. Give codes only to intended verifiers. Check status again before relying on an old download.

## Checks

Run [the isolated rollback test](../database/check-ee101-certificates.sql) after the receipt and review schemas. It uses synthetic identities, temporary thresholds, appeal, revocation and replacement. Test records were rolled back. The deployed endpoint returned unknown for a random UUID, 400 for malformed input and 401 for unsigned member access. The security advisor returned no University findings. Performance flagged unused new indexes while the register is empty.

Run node scripts/check-certificates.cjs with CAMPUS_BASE_URL set to the campus root and PRODUCT_TEST_CHROMIUM set to the browser. The browser test intercepts all Supabase calls and uses synthetic results. It checks private record download, empty and revoked states, offline handling and narrow screens. Real account, recovery and independent recipient checks remain open.