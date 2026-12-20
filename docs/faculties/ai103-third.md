# AI103 · Train, validation and test splits

Branch `codex/ai103-third-study` · base `d2a1ba7`. The [catalogue](../../proposal/curriculum-data.js) lists AI103-M3 as “Train validation and test splits” with six estimated study hours including independent work. These four text lessons assume digital-literacy induction and familiarity with a feature, a label and accuracy. All East Gate counts are original fictional examples in the [lesson source](../../proposal/ai-third.js).

| Lesson | Activity | Check |
| --- | --- | --- |
| AI103-M3-L1 · Explanation | Assign a purpose to each chronological period. | Fit on earlier examples, choose on validation, evaluate on later unseen mornings. |
| AI103-M3-L2 · Worked case | Trace three envelopes of readings. | The baseline wins one of three validation calls. The warning rule gets three, then two of three on test. |
| AI103-M3-L3 · Guided practice | Derive the majority label and select a warning before opening test results. | Compare the frozen choices and interpret a tie. |
| AI103-M3-L4 · Evidence check | Answer five questions and explain the split in a brief. | Review explanations and retry. A human must review the brief. |

## Instructor key

The worked case and practice use separate series. All pairs below give bike counts at 08:00 and 09:00 without van deliveries. The target is zero at 09:00. The baseline uses the most frequent training label. Two candidate rules are specified in advance. Rule A warns at one bike or fewer, B at two or fewer. Select by validation accuracy and prefer A in a tie.

| Practice period | Ordered pairs | Result |
| --- | --- | --- |
| Training · days 1–4 | (1,0), (2,1), (3,2), (4,2) | Three of four have bikes left, so the baseline always predicts Bikes left. |
| Validation · days 5–7 | (2,0), (1,0), (3,1) | A misses day 5 and scores 2/3. B scores 3/3. Freeze B. |
| Test · days 8–11 | (2,1), (1,0), (3,0), (4,2) | B makes a false alarm on day 8 and misses day 10. The baseline misses days 9 and 10. Both score 2/4. |

Ask learners to identify which two days each method gets right. A correct brief names the synthetic source, distinguishes selecting B from scoring B, reproduces the test result and explains why revising B needs fresh evidence. If someone concludes the rules are equally good in general, ask how much one changed call would move the score.

For extended practice, invent a timetable change on day 12 and specify a new series before generating its labels. Fit a baseline on completed days, choose between two cutoffs on a later period and have a peer hold back the final records. Record the split dates and tie policy before calculating any score. Explain which conclusions apply only to the fictional series.

The reveal is a teaching sequence. The data are part of the public script. Replaying a lesson or reloading a page cannot generate independent evidence. Local text downloads open in a text editor. There is no import, account write, submission or credit.

## Coordinator handoff

Include the script in the shared build and campus HTML. Render `AIThird.start` on AI103 and use `AIThird.layout(i)` and `AIThird.after(i)` for one-based indices 1–4. Call `AIThird.mount()` after the lesson renders.

Run [verifyAIThird(t)](../../scripts/check-ai-third.cjs) on an integrated Playwright page at 320 and 1440 pixels. It checks lesson navigation, keyboard interaction, required answers, withheld outcomes, repeat disclosure, feedback, retry and both text downloads. Browser checks, shared routing, handoff, subject review, accessibility and release verification remain pending. No new film or publication is claimed.
