# Independent campus architecture

Current combined requirements: [Integrated University plan](INTEGRATED-UNIVERSITY-PLAN.md), [Account/learning-record contract](ACCOUNT-AND-LEARNING-RECORDS.md) and [versioned curriculum](../curriculum/catalogue.json). Add faculty→department→programme→course version→module→lesson relationships to the academic model below. Shared outcomes and cross-faculty courses reference a canonical course version; do not duplicate academic records.

YouTube is the owner-selected primary teaching-video and public broadcast platform, not an optional promotional mirror. University course pages reference verified YouTube video/playlist IDs in curriculum order. University stores authorised source masters, accessible transcripts, enrolments, evidence and academic records. LinkedIn, X, Facebook, Instagram and Global distribute selected public content. Platform outage/deletion must have an accessible fallback and must not corrupt private learning records. Do not put social tokens in public assets. No social connection or upload is implemented in the prototype.

## Recommended approach

Use **Moodle as the candidate academic system of record**, with a locally owned HB prospectus and a custom fixed learning workspace. Validate them in a pilot before committing. Moodle's documented assignments, gradebook, roles, completion, competencies, multilingual support and external-tool integration address real academic needs. Open edX is an alternative for a course-at-scale strategy but adds operational complexity; a wholly bespoke LMS creates the highest records/assessment maintenance burden. Neither alternative has been installed here. Choose a currently supported release only after checking security/support schedules at implementation time.

## Boundaries

- University repository owns prospectus, brand assets, curriculum versions, course manifests, Studio shell, integration contracts, deployment and operational documentation. No runtime fetch of Global templates, no shared checkout/submodule and no dependency on Admin.
- Learning backend owns enrolments, roles, submissions, feedback and moderated grades. PostgreSQL/database access stays server-side; uploaded evidence belongs in controlled object storage with malware checks, size limits and retention rules.
- Existing products remain independently deployed specialist tools. Initial integration is honest external launch plus manual evidence submission. Existing products are **not verified LTI providers**. Do not iframe a product and call that secure integration.
- Later LTI 1.3 adapters can support validated launches; grade services require LTI Advantage implementation and testing. Register per-tool clients/keys; verify issuer, audience, nonce, state, expiry and resource context. Never trust a browser-supplied `completed:true` or a screenshot as an automatic grade.
- University membership is separate from product membership. Optional standards-based federation must preserve product scope, consent and logout boundaries. No assumption that existing product logins or Supabase schemas are universally compatible.

## Data model

`Person → Membership(role, institution) → Enrolment(course_version) → ActivityAttempt → Submission(evidence hashes, tool version) → Assessment(rubric version, marker) → Moderation → Credential(status, revocation)`.

Course manifests link outcomes, prerequisites, workload, source licences, accessibility alternatives, assessment and required tools. Record offered/attempted/submitted/passed distinctly. Public credentials reveal only opted-in minimum data. Changes to outcomes or grading create versions rather than rewriting historic records.

## Access and guest policy

Public prospectus, curriculum descriptions, lessons and films remain readable. Your brand rule calls for a **server-authoritative 240-second guest lease for actual Studio activity**, preserved across reload/tabs, with draft preservation and verified sign-in to resume. Implement it in the University backend, with product-specific policy adapters; current tools have uneven account/trial capabilities. A client countdown or mock login is not acceptable. Do not promise one guest trial can be securely enforced across erased storage or every device. Accessibility accommodations and assessment time allowances need explicit policy; the guest gate must never erase work or terminate a signed-in assessment.

## Reliability, privacy and security

Least-privilege instructor/marker/learner/admin roles; MFA for staff; signed sessions, CSRF protection, rate limits and secrets management; audited grade changes; tested backup/restore; retention schedules and deletion/export requests; consent for public portfolios; data processor/hosting review. Choose hosting jurisdiction and legal entity before collecting student data. GDPR applicability and lawful bases need a documented assessment, not a universal consent checkbox. No passwords, email codes or student records in GitHub or public build assets.

Run cyber exercises on supplied evidence or isolated disposable environments. Browser exercises and local home labs are labelled accurately. A future remote lab service needs per-learner isolation, quotas, expiry and reset—not unrestricted command execution on the LMS server. No scanning unrelated targets from campus services.

## Independence acceptance

Disconnect Global and Admin: University navigation, curriculum, assets, accounts and records must still work. Remove an optional product link: the campus still operates and shows a missing-resource state. A required engineering practical remains blocked until its tool or a validated alternative is available. Export records/content and restore backups on a clean environment. Test real mail delivery, verification, roles, enrolment, submission, marking, moderation and credential revocation before intake.
