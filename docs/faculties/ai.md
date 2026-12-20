# AI103 · Can the bakery see noon at eight?

Hephzibah Behulah University · AI · Machine Learning · Machine Learning Foundations · Evaluation and leakage · **AI103-M4-L1**

[Campus lesson](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/AI103/AI103-M4-L1) · [The model saw the answer](https://www.youtube.com/watch?v=k1e8-N1s51k) · [Timed text](../../proposal/films/leakage.vtt)

## A 12-minute activity for first-time learners

You need paper or a text editor. By the end you should be able to spot a field that gives away the answer, rebuild a prediction from information available at decision time and score it against later outcomes.

**Minutes 0–3.** Pause the film at 00:32. Which column would be blank if you stood at the checkout desk? Finish the film or use this reading instead.

Four library books are due on day 10. They come back on days 8, 12, 10 and 13. Only the second and fourth are late. Reading the return day scores four out of four because it gives away the answer. At checkout, the return day is unknown. Always guessing “on time” scores two out of four. Keep the actual return day for scoring later. Using that future information as an input is **target leakage**.

## Worked case · minutes 3–8

A school bakery prepares 20 rolls each morning. At 08:00 the baker predicts whether all 20 will sell by noon. Preorders are paid sales, recorded by 08:00 and included in the noon total. No cancellations or restocking occur. All figures are fictional.

A **feature** is an input you can use when making the prediction. A **label** records the answer. Fix the following rule before opening the later week's records. Predict “sold out” for 12 or more preorders. The baseline always predicts “rolls left”. Neither rule was fitted to these four days.

| Held-out day | Preorders at 08:00 | Total sold by noon | Rule prediction | Actual outcome |
| --- | ---: | ---: | --- | --- |
| Monday | 14 | 20 | Sold out | Sold out |
| Tuesday | 9 | 18 | Rolls left | Rolls left |
| Wednesday | 12 | 19 | Sold out | Rolls left |
| Thursday | 10 | 20 | Rolls left | Sold out |

Cover the last three columns and replay Wednesday. Twelve meets the cutoff exactly. Write “sold out” before uncovering the noon count. Nineteen sold leaves one roll, so this is a false alarm. Thursday shows the opposite mistake, a missed sellout.

Count correct predictions and divide by four. The rule gets Monday and Tuesday right, **2/4 = 50%**. The baseline gets Tuesday and Wednesday right, **2/4 = 50%**. The tie hides different mistakes. Asking whether the noon total equals 20 scores **4/4** but simply reconstructs the label. Holding out later days cannot fix a feature that reveals the outcome.

Use earlier completed days for training and a separate later period for choosing a cutoff. Reserve the latest days for a final check. If you change the cutoff after seeing this table, collect fresh unseen days for evaluation. Four days cannot establish how well a rule will work next term.

## Your turn · minutes 8–12

On Friday there are 11 preorders at 08:00. A spreadsheet also has a “last roll sold” timestamp of 11:47, entered at the sale. A classmate suggests replacing the noon total with that timestamp. Is the change safe? Write the prediction, the outcome and the updated score for each fixed rule across the five days.

**Check your reasoning.** The timestamp comes 3 hours 47 minutes after the decision. Even knowing that the field eventually contains a time would give away the sellout. Eleven is below 12, so both rules predict rolls left. Both miss Friday's sellout and each remains at two correct, now **2/5 = 40%**. If you got three correct, cover every field created after 08:00 and try again.

Keep a private note with the prediction time, one allowed field, one excluded field and its reason, plus the two scores. Next, invent a field recorded before 08:00 but uploaded at 08:15. Explain why the prediction system still cannot use it at 08:00. This exercise carries no academic credit.

---

## Production notes · future companion “The last roll”

A separate cartoon for the same lesson. Preserve the existing film and its playlist position. The [lesson source](../../proposal/stories.js) uses key `leakage`. The bakery data and character are original teaching devices. The conveyor illustrates information availability, never a trace of a trained model.

| Planned time | Action and learner cue |
| --- | --- |
| 00:00–00:18 | Pip, a flour-dusted paper bag with folding eyebrows, races a receipt toward the prediction slot to help the baker plan at eight. A noon stamp pops out. Pip beams at four stars, then double-takes at the clock. |
| 00:18–00:42 | Pip turns the clock back to 08:00. A hinged gate redirects the noon receipt into a sealed scoring tray. The four stars fold away. Trace the two labelled paths, “Predict now” and “Score later”. |
| 00:42–01:05 | Pip steers Wednesday’s twelve preorders through the “12 or more” gate and stamps “sold out”. At noon Pip lifts the lid, finds one lonely roll and raises a puzzled eyebrow. Mark a false alarm. |
| 01:05–01:28 | Pip pushes Thursday’s ten through the other path. An empty tray makes Pip’s jaw drop. Replay Monday and Tuesday, then match the two rules’ correct days with separate ticks. Both score 2/4. |
| 01:28–01:50 | Friday brings eleven orders and a tempting 11:47 slip. Pip shields the slip. Ask which path it belongs on. Give learners six seconds to decide while Pip follows the clock hand back to eight. |
| 01:50–02:14 | Pip sends the slip to scoring, predicts rolls left and watches the final sale. Reveal 2/5 for each rule. Pip pins “Available by eight?” over the gate. Ask learners to test the delayed upload. |

### Required evidence before either release

Apply the [mandatory reference gate](../ANIMATED-VIDEO-STYLE.md#mandatory-reference-gate). These are plans. No export or reviewer exists yet. Both gates remain open and publication is blocked.

| Required reference | Planned parallel | Final export ID, reviewer, observed timestamps, action and inference |
| --- | --- | --- |
| WhatsApp rectifier clip, route changes around 00:09 and 00:17 | 00:18–00:42 gate separates a future field from current inputs | Pending |
| Buck converter clip, traveller at 00:05–00:10 and result around 00:15 | 00:42–01:05 Pip follows the count and reacts to a wrong prediction | Pending |

Use original art at 1080 × 1920, 30 fps. Burn the [official logo](../../proposal/assets/hb-official.jpg) at its correct aspect ratio and a separate readable Hephzibah Behulah University watermark into every frame. Keep captions clear of both. Supply synchronized captions, a descriptive transcript and the static worked case. Check phone crops, contrast, muted comprehension, audio and accessible controls. Retain editable sources and master. Review the full final cut for character actions, prediction pause, answer reveal, subject accuracy, rights and measured duration of at least 120 seconds. Recheck after edits. Confirm thumbnail, campus return link and AI playlist placement before release.
