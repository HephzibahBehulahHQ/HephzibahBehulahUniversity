# AI103 · Features and baselines

Branch `codex/ai103-second-study` · base `d2a1ba7`. The [catalogue](../../proposal/curriculum-data.js) allocates six estimated study hours including independent work to AI103-M2. These four independent text lessons assume digital-literacy induction and familiarity with a yes/no target. The setting is restated so learners can work without a prior download.

| Lesson | Activity | Learning check |
| --- | --- | --- |
| AI103-M2-L1 · Explanation | Identify a feature available at decision time. | Distinguish the raw count, a threshold flag and a delayed reading. |
| AI103-M2-L2 · Worked case | Use the earlier majority label as a constant baseline. Compare four later mornings. | Each method scores 2/4. The warning rule costs four points and the baseline six. |
| AI103-M2-L3 · Guided practice | Choose one of three cutoffs. Make six forecasts, review errors and revise. | Separate following the rule from predicting the actual outcome. |
| AI103-M2-L4 · Evidence check | Answer five questions and write a comparison brief. | Review each explanation. Edit responses to retry. Human review is needed for the unscored brief. |

## Instructor key

The [lesson source](../../proposal/ai-second.js) uses original fictional East Gate readings. Every pair gives the number of borrowable bikes at 08:00 and 09:00 on one morning without a van delivery. The six practice pairs are (4,1), (2,0), (1,0), (5,4), (2,1) and (3,2). An empty rack at 09:00 is the positive outcome. Six of eight earlier mornings ended with bikes left, so the baseline always predicts Bikes left.

| Method | Correct | Misses | False alarms | Cost at 3 per miss and 1 per false alarm |
| --- | ---: | ---: | ---: | ---: |
| Baseline | 4/6 | 2 | 0 | 6 |
| Warn at 1 or fewer | 5/6 | 1 | 0 | 3 |
| Warn at 2 or fewer | 5/6 | 0 | 1 | 1 |
| Warn at 3 or fewer | 4/6 | 0 | 2 | 2 |

Ask why days 2 and 5 produce the same warning but different outcomes. Both start with two bikes. Only day 2 ends empty. A count alone cannot capture everything about later movements.

For independent study, keep misses at three points and raise false alarms to four. Recalculate each row. The costs become 6, 3, 4 and 8. Discuss who should choose these illustrative weights. Use fresh unseen mornings to test any rule selected after this exploration. No trained model or real transport decision is involved.

Check the brief for a named source, timely input, reference method, reproducible comparison and limitation. For example, on the six East Gate practice mornings the 08:00 count rule at two catches both shortages, while the majority baseline misses both. A different set of mornings could change the ranking.

## Handoff

Include the script in the shared build and campus HTML. Add `AISecond.start` on AI103 and use `AISecond.layout(i)`, `AISecond.after(i)` for one-based indices 1–4. Call `AISecond.mount()` after the lesson renders. No dependency on another module script.

Run [verifyAISecond(t)](../../scripts/check-ai-second.cjs) on an integrated Playwright page at 320 and 1440 pixels. The check covers routing, keyboard access, required entries, three cutoffs, feedback invalidation, retry and the contents of both local text downloads. Open downloads in a text editor. There is no import, account write, submission or credit.

Browser checks, subject and accessibility review, shared routing, handoff and release verification remain with the coordinator. No film or publication is claimed.
