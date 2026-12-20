# Trading · TR102-M2 · Diversification

Assigned to the Trading contributor on `codex/tr102-diversification-study` from `d2a1ba7025de4957292c39e1eb9cba25770504ab`. The [catalogue](../../curriculum/catalogue.json) requires a bounded, documented diversification case. TR102-M2-L1 through L4 use original fictional market deliveries. Every number follows from the assumptions below. No observations, priced products, forecasts or financial recommendations enter this exercise.

## Teaching sequence

Allow about 35 minutes for these four activities within the six-hour module design. Learners need percentages and multiplication. Ask them to defend a conclusion about a specific loss event and distinguish it from average loss.

1. **Explanation.** One shared van supplies two stalls. Each stall loses €40 when late. The delay chance is 25%. A shared late van affects both stalls together. Two independent vans have the same individual delay probability. Ask whether separate logos establish independence. A common flooded bridge challenges that assumption.
2. **Worked case.** Use 16 equal paper cards. For the shared van, four cards show two losses. For independent vans, arrange them four by four and mark the first row and first column late. Nine cards are clear, six marked once and one marked twice. The single overlap reduces the chance of both losses from 25% to 6.25%. At least one loss rises from 25% to 43.75%. The largest possible loss stays €80. Weighted average losses are €320 ÷ 16 = €20 in each model.
3. **Practice.** Change the chance to 50%. Of 10,000 equally likely cells, 2,500 show neither late, 5,000 exactly one and 2,500 both late under independence. Any delay reaches 75%. Compare with a shared van at 50% for both and 50% for any. Each expected loss is €40. Doubling the cost doubles expected loss without changing probabilities. Download each comparison before changing inputs, or label two paper grids.
4. **Assessment.** For the kiosks, one truck gives 20% for both late. Independent trucks give 20% × 20% = 4% for both and 100% − 80% × 80% = 36% for any. Two contributions of 20% × €30 give €12 expected loss in either model. A shared bridge calls for evidence about closures. It cannot determine a new joint probability alone. Look for both calculations, a tradeoff, a common cause and a source in the learner’s note. Only the five choices are scored. Revisit the marked corner if the learner adds the two probabilities without subtracting the overlap.

## Arithmetic and access checks

For integer percent p from 1 through 99, the independent counts out of 10,000 are (100 − p)², 2p(100 − p) and p² for zero, one and two losses respectively. They sum to 10,000. Shared counts are 100(100 − p), zero and 100p. Both expected losses equal 2p times the whole-euro cost in cents. These assumptions allow exact integer counts. Correlation between real deliveries requires evidence beyond this model.

The coordinator registers [diversification.js](../../proposal/diversification.js) in the campus and build. Use DiversityStudy.start, layout(i), after(i) and mount() for TR102-M2. Preserve sibling modules. Run [check-diversification.cjs](../../scripts/check-diversification.cjs) against the integrated campus or call verifyDiversity(page). Text downloads support personal review only. Browser checks, independent review and deployment remain with the coordinator.

## Future cartoon brief · One set of keys

Planning only for TR102-M2-L1. No film claimed. Use the reading and paper grid as the non-motion alternative. Jo is an original cartoon market organiser with expressive eyebrows and an apron holding two stamp pads.

| Planned time | Teaching action |
|---|---|
| 0:00–0:20 | Jo unlocks two stalls, then holds up a single van key. Ask which stall would lose stock if this van were late. |
| 0:20–0:42 | Jo flips one late card and rushes along the delivery route. Both stall shutters close. Jo winces as two €40 tags appear. |
| 0:42–1:04 | Jo switches to two independent dispatch draws. The flower van is late, the fruit van on time. Jo lifts only the fruit shutter. Label this one possible outcome. |
| 1:04–1:28 | Jo stamps one row and one column on a four-by-four floor grid. Invite a prediction before Jo steps onto the double-marked corner and reveals 1/16. |
| 1:28–1:54 | Jo counts seven distinct marked tiles and catches an attempted second count of the corner. Raised eyebrows accompany the rise in any loss to 43.75%. |
| 1:54–2:16 | Jo groups the costs on both sets of cards, divides each total by 16 and reveals €20 twice. A bridge closes across both new routes. Ask which assumption needs checking. |

Both [reference gates](../ANIMATED-VIDEO-STYLE.md#mandatory-reference-gate) remain pending. Log exact export, reviewer, observed timestamps, actions and learner inferences after full playback.

| Reference | Planned test | Export evidence |
|---|---|---|
| WhatsApp rectifier clip | Compare route changes near 0:09 and 0:17 with the dispatch change at 0:42–1:04. Can learners see why one shutter stays open? | Pending |
| Buck converter clip | Compare the traveller at 0:05–0:10 and result near 0:15 with Jo moving through the grid and catching the double count at 1:04–1:54. | Pending |

Require factual and character review, at least 120 measured seconds, continuous official logo and separate watermark, rights checks, synchronized captions, transcript, muted and phone viewing, thumbnail and matching campus and Trading playlist links before release. Preserve existing published films.

## Joint delivery risk · codex/tr102-joint-delay

Base `0a4904e3ec7812ef0497de9597095961f99d61e8`. This addition connects the bridge question to a checkable alternative to independence. Existing routes, core five assessment choices and original two-model comparison remain available. No financial products, live records or recommendations are involved.

### Source check and method

- [OpenStax Introductory Statistics 2e §3.2](https://openstax.org/books/introductory-statistics-2e/pages/3-2-independent-and-mutually-exclusive-events) distinguishes independent from mutually exclusive events.
- [§3.3](https://openstax.org/books/introductory-statistics-2e/pages/3-3-two-basic-rules-of-probability) supplies the union and product rules.
- [§4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation) supports the probability-weighted mean.

Measure p and q in percentage points. Both stalls have marginal delay probability p. Specify q for both late. The four probabilities are q, p − q, p − q and 100 − 2p + q. Requiring all four to be nonnegative gives max(0, 2p − 100) ≤ q ≤ p. Independence is the particular case q = p² / 100. In the interactive control, leaving the optional field empty retains the original two scenarios. Entering zero explicitly models mutually exclusive delays when feasible.

### Additional independent study

For TR102-M2-L2 and L3, reconstruct the table on paper. At 25% per stall and 12.5% overlap, 62.5% of days have no loss, 25% have exactly one loss and 12.5% a double loss. Any loss has probability 37.5%. The average loss remains €20. Compare this with independence, complete overlap and zero overlap. At zero overlap the double loss becomes impossible. At 75% per stall, 49.99% overlap would imply a negative probability for neither late. Correct it to 50% and explain the 100% probability of at least one late.

For L4, change the original kiosk overlap to 10% while holding marginal delays at 20%. The probability of any loss falls from 36% to 30%, while the double-loss probability rises from 4% to 10%. Exactly one late has probability 20%. Expected loss remains €12. Assess whether a shared bridge story can justify the assumed overlap. Ask for matched daily records including days when neither delivery was late. The note stays unscored. Valid checks increment the page-local attempt count. Downloads preserve the case, response, evidence, reference links and worked feedback. Navigation clears attempts.

### Verification

V8 checked all 990,099 pairs of whole per-stall rates from 1 through 99 and overlap rates in hundredths of a percentage point from 0 to 100. Of these, 250,099 yielded nonnegative outcomes summing to one and 740,000 were rejected. A separate form harness covered omitted overlap, correction, zero, reset, stale results, whitespace, retry and both text records. Run `node scripts/check-diversification.cjs` with the campus Playwright setup or call `verifyDiversity(t)` at integration. Browser, accessibility and independent subject review remain pending. Only the coordinator updates shared files or deploys.
