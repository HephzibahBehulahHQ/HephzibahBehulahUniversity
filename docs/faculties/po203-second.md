# PO203-M2 · Evaluation design

Policy Evaluation and Public Finance · Applied · PO103 prerequisite · Ten estimated study hours including independent work. Branch `codex/po203-second-study` from `f768056`. See [catalogue](../../proposal/curriculum-data.js).

## Teaching notes

Use HM Treasury’s [Magenta Book Annex A2.7](https://www.gov.uk/government/publications/the-magenta-book/magenta-book-annex-a-analytical-methods-for-use-within-an-evaluation-html) for the comparison of changes. Contains public sector information adapted under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). Data are fictional repeated cross-sections. No empirical treatment effect is claimed.

1. **PO203-M2-L1.** Identify the untreated June outcome for East as the missing counterfactual. State the parallel trends assumption in percentage points. Check spillovers, measurement changes and differences in composition.
2. **L2.** East gains 15 points. West gains five. The estimated East counterfactual is 65%. The difference in changes is ten points. Verify by subtracting the five-point April gap from the fifteen-point June gap.
3. **L3.** West outcomes of 60%, 70% and 75% imply West changes of five, fifteen and twenty points. Corresponding East counterfactuals are 65%, 75% and 80%, leaving estimates of +10, zero and −5 points.
4. **L4.** Check the learner’s sources, arithmetic, identifying assumption, competing explanation and proposed diagnostic. For extended study, add a March observation of 58% at East and 50% at West. The March to April changes differ by three points. Ask whether this calls the comparison into question and how several earlier months could help. No single diagnostic proves the unobserved trend.

## Future cartoon · A moving reference line

A separate L3 plan. At 00:00–00:25 an animated analyst asks how much of East’s improvement would have happened anyway. At 00:25–00:55 the analyst measures West’s change and carries it to East’s baseline. At 00:55–01:20 ask the audience to predict the sign if West improves faster. At 01:20–01:50 West’s revised change raises the counterfactual line above East’s observed result. At 01:50–02:15 the analyst reacts and opens the earlier logs to ask whether the comparison is defensible.

| Required reference | Planned parallel | Export evidence |
| --- | --- | --- |
| WhatsApp rectifier | A revised comparison trend changes the sign | Pending |
| Buck converter | Analyst follows the reference line and reacts to a reversed estimate | Pending |

No export or reviewer. Apply [both gates](../ANIMATED-VIDEO-STYLE.md#mandatory-reference-gate), fact and rights review, official logo, separate continuous watermark, measured runtime at least 120 seconds, captions, transcript, muted and phone checks before release.

## Integration

Load [evaluation-design.js](../../proposal/evaluation-design.js), include it in the build and register `'PO203-M2':window.EvaluationDesignStudy`. Run [verifyEvaluationDesign](../../scripts/check-evaluation-design.cjs) on an integrated Playwright page at 320 and 1440 pixels. Both forms export private text files. No submission or credit. Browser, accessibility and academic review remain pending.
