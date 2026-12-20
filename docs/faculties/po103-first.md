# PO103-M1 · Problem definition

Public Policy Foundations · Foundation · Digital-literacy induction · Six estimated study hours including independent work. Branch `codex/po103-first-study` from `78c9da6`. See [catalogue](../../proposal/curriculum-data.js).

## Teaching notes

Use HM Treasury’s [The Green Book (2026), chapter 4](https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026) to distinguish rationale, objectives and business as usual. Contains public sector information adapted under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). Harbour, its target and intake figures are fictional. No actual permit requirement is implied.

1. **PO103-M1-L1.** Distinguish an observed delay from a presumed cause and a preferred solution. A complaint about a queue cannot by itself justify adding a desk.
2. **L2.** April’s intake has 74 known timely and 16 known late decisions. The remaining ten cases allow a 74% to 84% range. The 82.2% complete-record estimate is a different quantity. Discuss how missingness could vary by channel.
3. **L3.** Four recovered late cases leave a 74% to 80% interval and an uncertain result. Five late leave 74% to 79%, proving a miss. Six timely leave 80% to 84%, proving the target was reached. These are separate scenarios starting from the same intake.
4. **L4.** Check the learner’s sources, denominator, timing rule, bounds, alternatives and discriminating evidence. For extended study, specify what would change if the target covered all initial enquiries. Identify cases excluded by the current definition. Explain how a new submission process could affect intake composition.

## Future cartoon · The ten missing dates

A separate L3 plan. At 00:00–00:25 an animated analyst asks whether more counter staff would improve timeliness. At 00:25–00:55 ten unclassified records slide out of a chart labelled 74/90. At 00:55–01:20 restore the full cohort of 100 and ask which target results remain possible. At 01:20–01:50 a fifth verified late case moves the upper bound below 80%. The analyst reacts and opens the channel log. At 01:50–02:15 compare missing dates by channel and ask which further check would distinguish an outage from a staffing delay.

| Required reference | Planned parallel | Export evidence |
| --- | --- | --- |
| WhatsApp rectifier | Recovered evidence moves the upper bound past a decision threshold | Pending |
| Buck converter | Analyst follows the cases and reacts to a revised conclusion | Pending |

No export or reviewer. Apply [both gates](../ANIMATED-VIDEO-STYLE.md#mandatory-reference-gate), fact and rights review, official logo, separate continuous watermark, measured runtime at least 120 seconds, captions, transcript, muted and phone checks before release.

## Integration

Load [policy-problem.js](../../proposal/policy-problem.js), include it in the build and register `'PO103-M1':window.PolicyProblemStudy`. Run [verifyPolicyProblem](../../scripts/check-policy-problem.cjs) on an integrated Playwright page at 320 and 1440 pixels. Both forms export private text files. No submission or credit. Browser, accessibility and academic review remain pending.
