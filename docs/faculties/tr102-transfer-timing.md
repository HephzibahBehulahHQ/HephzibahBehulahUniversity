# TR102-M1 · Does the transfer date change the repair decision?

Trading faculty handoff for coordinator integration. Branch `codex/tr102-transfer-timing` from `e61aab7f5c2b9922a4adf920156dda24ea5d129e`. Files are this note, `proposal/budget.js` and `scripts/check-budget.cjs`.

The module introduction promises a transfer timing experiment. The original L3 ledger only calculated year-end transfers. L2 now works through a second schedule. L3 preserves the original prediction and records both schedules in one private text file. Learners can reopen that file in a text editor. Written reasoning stays separate. All figures are invented for the exercise.

## Discussion and feedback

Ask what must be true before the club can transfer at the start of a year. Its income would have to be available and running costs covered. Both scenarios transfer exactly €150 over three years. The earlier deposits add €16.55 in credits, raising €298.60 to €315.15. Only the earlier schedule covers the €300 repair. At zero percent both schedules close at €250. A learner who counts €50 twice should trace one year from opening balance to credited base to closing balance. Invite a second comparison at €499 yearly cost. Both schedules now cover the repair.

## Verification

Syntax passed for both scripts. In memory, compared both downloaded schedules and the credit difference against independent integer arithmetic for all combinations of opening amounts 0, 1, 100, 10000, transfers 0, 1, 10, 50, 51, 10000, rates 0–10 and durations 1–10. All 2,640 comparisons passed. Separate checks passed for the two club examples, rejection of a deficit, clearing results after edits and rounding 5% of €20.50 up to €1.03.

Coordinator to refresh the campus budget script version, transfer the handoff and run `node scripts/check-budget.cjs` with CAMPUS_BASE_URL and PRODUCT_TEST_CHROMIUM against the integrated campus. Browser checks at 320 and 1440, keyboard and text downloads, broader catalogue checks, academic review and deployment remain pending. No changes to film or playlist assets.
