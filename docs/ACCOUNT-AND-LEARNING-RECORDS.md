# Account, enrolment and learning-record contract

Apply the cross-product account redesign principles to the University without depending on another product's repo. Consistent appearance does not imply shared credentials or a shared session.

Compact modal steps: sign-in/create→email code→profile; recovery separate. On sufficiently sized screens each step fits without scrolling; keyboard,400 percent zoom and small-screen reachability take precedence over forced clipping. Use actual accessible dialog focus management, close/Escape and focus return. Profile avatar validates size/type and server ownership.

Preserve the owner's registration OTP then fresh login OTP flow initially. Avoid duplicate requests, keep the active challenge, respect provider Retry-After/cooldown, and expose accurate retry status. Current source evidence from some products shows app/provider rate-limit responses mapped to one generic warning; exact live causes require a redacted audit. Do not assume a paid plan fixes it or remove abuse controls. Course enrolment is a separate authorised record after identity, not merely a successful login.

| Data | Durable destination | Access |
|---|---|---|
| University cloud project | University's private object store/database | Owner and explicitly authorised academic roles |
| Submitted assessment | Immutable/versioned private evidence with receipt | Learner, assigned marker/moderator and authorised appeals staff |
| Grade/feedback | LMS academic record with audited revisions | Course-specific academic permission; never public by default |
| Device draft | Browser storage, product+stable userID namespace; guest separate | Local browser boundary; not advertised as OS-level confidentiality |
| Downloaded file | User-chosen computer folder | Controlled by user's computer; remains after site sign-out |
| Public portfolio | Separate opted-in publication copy | Minimal consented public content; revocation/embargo policy |

Save UI shows destination, pending/success/error/offline and last durable save. Preserve existing native formats; never claim Saved before acknowledgement. Before sign-out handle unsaved work explicitly. Stop autosaves/subscriptions, cancel pending requests, clear current project/avatar/query cache and ignore stale responses when identity changes. No previous-user cloud objects in another account; enforce ownership server-side on list/read/write/delete/storage, not only frontend filters.

Guest drafts import only by explicit choice into the destination account. A guest trial cannot erase work at expiry or interrupt a signed-in assessment. Four-minute native Studio guest policy follows the existing design; public prospectus/readings remain accessible. Research/student records require retention/export/deletion/appeal policies and appropriately isolated backups. Never commit student evidence or mail credentials to GitHub.

Acceptance includes two real dedicated test accounts with separate projects; direct-ID access denial; role/marker restrictions; logout/login isolation; upload/download; native save/reopen; offline behaviour; password recovery; OTP expiry/resend; durable submissions and backup restore. One account or demo UI cannot certify cross-user privacy. Load tests use staging/fake mail rather than spamming real email providers.
