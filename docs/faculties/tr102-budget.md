# Trading · TR102-M1 · Budgets and compounding

Assigned to the Trading contributor on `codex/tr102-budget-study` from `d2a1ba7025de4957292c39e1eb9cba25770504ab`. Scope is TR102-M1-L1 through L4. The [catalogue](../../curriculum/catalogue.json) calls for a bounded case and a justified result. All figures below are original classroom assumptions. There is no live product, rate quote, forecast or financial recommendation.

## Teach the case

A learner who can subtract whole euros and multiply by a decimal should finish able to distinguish annual cash flow from an opening balance, reconstruct a ledger, isolate the effect of prior credits and explain a limitation. Allow about 35 minutes for this sequence. The six catalogue hours are a module design allocation.

1. **Explanation, 5 minutes.** Ask which of €100, €550 and €500 is a balance. The radio club starts with €100 and transfers €550 − €500 = €50 at each year end. Ask why the second 10% credit is €16. One euro comes from the earlier €10 credit.
2. **Worked case, 8 minutes.** On paper write opening fund, credit, transfer and close. Calculate each credit as opening cents × integer percentage ÷ 100, rounded to the nearest cent with ties up. Add the transfer after the credit. Carry each close into the next row. With no withdrawals the closes are €160, €226 and €298.60. The €300 repair is €1.40 out of reach. Crediting only principal and prior transfers gives €295. Earning credits on previous credits supplies the extra €3.60.
3. **Practice, 12 minutes.** Ask whether reducing annual costs by €1 closes the gap. A €51 transfer produces €161, €228.10 and €301.91. The third year earns €22.81. Compare the €3.31 improvement with three extra euros of transfers. Ask where the remaining €0.31 came from. A zero rate with the original budget produces €250. A deficit requires a different model. Use paper or download each ledger before changing inputs.
4. **Assessment, 10 minutes.** The chess club transfers €20 each year. Credits of €10 and €11.50 bring €200 to €230 and then €261.50, leaving €1.50 after the purchase. €0.50 of the second credit comes from the first. Check each note for both balances, the conclusion, a source and an assumption. If the learner starts at €220, ask them to place the transfer after the credit on a timeline and retry. The five questions are formative. No automatic mark for the note or academic award.

## Integration and checks

The coordinator adds [budget.js](../../proposal/budget.js) to the campus and build, places `BudgetStudy.start` on TR102 and uses `layout(i)`, `after(i)` and `mount()` for lessons 1–4. Preserve the existing module 3 entry. The text downloads are private review copies, with no import or account sync. Run [check-budget.cjs](../../scripts/check-budget.cjs) against the integrated campus with CAMPUS_BASE_URL or call its exported verifyBudget(page). Browser, independent subject and deployment checks remain with the coordinator.

## Future cartoon brief · The last €1.40

Planning only. No film or publication is claimed. Map a future original animation to TR102-M1-L1. Keep the written example available without motion. A cartoon radio producer called Sol wants to fix the mixer before the next broadcast.

| Planned time | Teaching action |
|---|---|
| 0:00–0:22 | Sol tries a broken fader. A €300 repair tag pops up. Sol counts €100 already in the repair drawer. |
| 0:22–0:44 | Sol steers €550 through a sorting tray. €500 goes to show costs. Sol raises an eyebrow when only €50 reaches the transfer gate. |
| 0:44–1:04 | Sol closes the gate while the first €10 credit lands, then releases €50. A year-end counter shows €160. |
| 1:04–1:28 | Sol points at €10, €15 and €16 cards. Allow a prediction. Sol traces the €1 earned by last year’s credit, grins and selects €16. |
| 1:28–1:52 | Sol adds the second transfer and carries €226 into year three. The €22.60 credit and final €50 leave €298.60. Sol’s jaw drops at the remaining €1.40 gap. |
| 1:52–2:16 | Sol changes yearly costs to €499 and follows the three revised balances. Reveal €301.91. Ask learners to account for the €0.31 above the extra transfers. |

Both [reference gates](../ANIMATED-VIDEO-STYLE.md#mandatory-reference-gate) remain pending. Observe the actual cut and record timestamps, action, inference, reviewer and exact export before either release.

| Reference | Planned test | Export evidence |
|---|---|---|
| WhatsApp rectifier clip | Compare the route changes near 0:09 and 0:17 with the transfer gate at 0:44–1:04. Does the learner see why the transfer misses the first credit? | Pending |
| Buck converter clip | Compare the traveller at 0:05–0:10 and result near 0:15 with Sol tracing the extra euro and reacting at 1:04–1:28. | Pending |

Require full-cut factual and character review, at least 120 measured seconds, continuous official logo and separate watermark, rights checks, synchronized captions, transcript, muted and phone viewing, thumbnail and matching campus and Trading playlist links. Preserve existing published films.
