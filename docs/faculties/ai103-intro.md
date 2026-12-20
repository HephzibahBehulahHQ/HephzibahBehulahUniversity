# AI103 · Problem framing

Branch `codex/ai103-first-study` · base `d2a1ba7`. The [campus catalogue](../../proposal/curriculum-data.js) lists Machine Learning Foundations, module AI103-M1, six estimated study hours including independent work. The course prerequisite is digital-literacy induction. These four text lessons support independent study. Academic review and learner testing remain open. No film or public release is claimed.

| Lesson | Learner task | Check |
| --- | --- | --- |
| AI103-M1-L1 · Explanation | Specify the decision maker, unit, time and target. | One station morning, decision at 08:00, one-hour horizon. |
| AI103-M1-L2 · Worked case | Trace three departures and one return. | Three bikes fall to zero, then one returns. Empty by nine and empty at nine differ. |
| AI103-M1-L3 · Guided practice | Label four mornings under two definitions. | Final check gives No, Yes, Yes, No. Either check gives Yes, Yes, Yes, No. |
| AI103-M1-L4 · Evidence check | Answer five questions and write a decision brief. | Review each explanation, edit answers and retry. The brief needs human judgment. |

## Instructor notes

All counts and times are synthetic, authored in [ai-intro.js](../../proposal/ai-intro.js). The exercise involves labelling and reasoning. No model is fitted. The activity score measures agreement with the chosen definition. It says nothing about forecast performance.

For extended study, ask learners to construct two more complete movement logs with identical 08:30 and 09:00 counts. In one, the last bike leaves at 08:40 and returns at 08:50. In the other, one bike stays throughout. Compare both questions with “empty at any time”. Record which readings cannot distinguish the two mornings. Revise the brief to specify what data would resolve the ambiguity.

Review the brief for a named data source, reproducible target and time, a checked result, and a limitation. For example, on East Gate day 1 the final count is one, so the 09:00 label is No. The two snapshots alone cannot establish the duration of a shortage. If a learner equates missing data with an empty rack, ask what a disconnected sensor measures and request a revision.

Both text downloads contain feedback and learner choices. The assessment also includes the unscored brief. Open the files in a text editor. There is no import, account write, submission, marking or credit.

## Coordinator handoff

The [lesson script](../../proposal/ai-intro.js) exposes `AIIntro.start`, `layout(i)`, `after(i)` and `mount()`. Use one-based indices 1–4. Include it in the campus scripts and build list, add the start panel to AI103 alongside module 4, render layout and navigation on module 1 routes, then mount after rendering.

Run `await verifyAIIntro(t)` from [check-ai-intro.cjs](../../scripts/check-ai-intro.cjs) on a Playwright page at the integrated campus. It checks 320 and 1440 pixel widths, routing, keyboard disclosure, required inputs, changed targets, revised answers and text download contents. Browser checks, shared handoff and release verification belong to the coordinator. Keep the existing AI103-M4 film and its links unchanged.
