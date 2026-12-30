# Where did the unit go? · EE101-M1-L2

**Production script for review.** Planned duration 03:21. No recording, render, artwork, faculty approval or publication is claimed. The [draft English captions](ee101-m1-l2-unit-audit.vtt) and shot times are a recording guide. Lock them to the reviewed audio before use.

## Lesson contract

Hephzibah Behulah University → Elektroniker → Electrical Foundations → EE101 DC Circuits and Evidence → M1 Quantities and safe simulation → [L2 The missing factor of 1,000](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/EE101/EE101-M1-L2).

The learner will check a current label by reconstructing the source voltage, distinguish a unit change from a parameter change and use a counterexample to show why a current reading alone cannot identify both voltage and resistance.

The lesson derives from [the worked case, source and virtual solver](../../proposal/foundations.js) and [catalogue](../../curriculum/catalogue.json) at `c2d20f25dffde2aa3eb7940d3efe18b4dcca7f7e`. The lesson cites [OpenStax University Physics II §9.4, Ohm’s Law](https://openstax.org/books/university-physics-volume-2/pages/9-4-ohms-law). The power comparison extends the solver’s V²/R output. All circuits here are ideal, single-resistor simulations with constant temperature and zero wire resistance. The rejected voltage is a mathematical contradiction. Never depict changing an actual supply.

## Voice and readable transcript

One warm English teacher. Kit acts silently. Speak each decimal digit distinctly and stress the difference between amps and milliamps. Leave the four answer windows free of narration. No music, speech bubbles or sound cues needed for comprehension.

Someone tore the unit off this report. All that survived was the number three. Can Kit recover the missing label? Here’s the original virtual circuit. Six volts across two kilohms. Kit has two stamps. Amps or milliamps? Which stamp would you trust, and why?

Let’s put the amps stamp on trial. Keep those two kilohms in view. Kilo means a thousand. So that’s two thousand ohms. Multiply three amps by two thousand ohms. That predicts six thousand volts! Our source says six. Something’s wrong. Kit, save the report. Lose the stamp.

Let’s calculate with the units attached. Six volts divided by two thousand ohms gives zero point zero zero three amps. Each amp contains a thousand milliamps. So the same current is three milliamps. Watch the decimal move as the unit changes. The circuit hasn’t changed at all.

Now multiply back using amps and ohms. Do you recover the original voltage? Yes. We’re back at six volts. Kit can stamp this report in milliamps.

Now a second report rolls in. Still six volts, but four kilohms. Does the old number still fit?

No. Twice the resistance at fixed voltage means half the current. One point five milliamps. This time the modelled current changed. Changing the unit only changed the writing.

Now look what’s stuck under Kit’s stamp. Another report. Three milliamps again. Does that prove it’s our first circuit?

Try nine volts across three kilohms. Nine divided by three thousand also gives zero point zero zero three amps. Two different circuits. One matching current.

Multiply volts by milliamps to compare power. Six times three gives eighteen milliwatts. Nine volts gives twenty-seven milliwatts at that same current.

Current alone can’t identify both unknowns. Keep the source voltage with each reading. Then voltage divided by current recovers resistance for these nonzero readings.

Try the two six-volt cases on campus. Predict first. Keep both readings and their units. Name one assumption behind your result. Kit’s ideal source keeps its voltage fixed. This virtual model can’t establish equipment safety.

## Animation direction

Draw Kit as an original paper courier with folded elbows, a hinged stamp pouch and eyebrows made from two ink strokes. Kit’s goal is to deliver a legible record before the archive sorts it. Animate continuous paper movement, purposeful hand contact and changing facial expressions. The stamped ticket is a record. It never represents a charge carrier.

Keep the virtual loop fixed above a mechanical record sorter. Source left, one resistor right, current indicator below. Conventional-current arrows outside the source point from positive to negative. Use a constant loop geometry. A separate labelled scale shows mean current in mA, always from 0 to 4.5. Keep the failed guess off that scale. Use shape, text and movement together. Never encode the answer by colour alone.

| Planned time | Acting, mechanism and muted reading |
| --- | --- |
| 00:00–00:11 | A ticket snags under the sorter wheel. The unit tears away. Kit dives, catches the surviving 3 and winces at the jagged edge. Follow Kit’s gaze to the source record. Headline “3 what?” |
| 00:11–00:29 | Kit unrolls the circuit stamped 6 V and 2 kΩ. Two stamp handles rise, A and mA. At 00:25–00:29 Kit weighs both stamps while the learner chooses. Leave the reading covered. |
| 00:29–00:42 | Kit presses A into a separate tray marked “Hypothesis”. The tray mechanically redirects the ticket onto a multiplication track. The kΩ tab unfolds into 2,000 Ω. The circuit itself stays fixed. |
| 00:42–00:56 | Rollers multiply 3 A × 2,000 Ω. A predicted 6,000 V strip unspools past the 6 V source tag. The mismatch diverts the strip into “Reject”. Kit’s eyebrows shoot up. Kit rescues the 3 before the rejected stamp falls away. Keep “Predicted” visible. |
| 00:56–01:14 | Kit feeds 6 V and 2,000 Ω to the division track. Reveal 0.003 A. A geared unit drum exchanges A for mA, shifting the decimal three places right to 3 mA. Uncover the current indicator at 3. |
| 01:14–01:32 | Kit reverses the unit drum. The current scale stays still while 3 mA returns to 0.003 A. Kit slides that value beside × 2,000 Ω. Between 01:28 and 01:32 trace the two factors without showing the answer. |
| 01:32–01:45 | A 6 V ticket aligns exactly with the source label. Kit beams and stamps 3 mA on record A. Record B arrives with the same source and a 4 kΩ resistor. Keep the new result hidden. |
| 01:45–02:00 | Kit almost stamps the old number. At 01:48–01:52 let the stamp hover. Then the model updates, the current indicator drops from 3 to 1.5 mA and Kit pivots to stamp 1.5 mA. Show 6 ÷ 4 = 1.5 with units. |
| 02:00–02:14 | Kit points from the stationary scale in the unit replay to the falling scale in the resistance replay. A third ticket sticks to the stamp. It also says 3 mA. Kit holds the matching readings together, puzzled. |
| 02:14–02:35 | At 02:18–02:22 Kit considers filing both together. Then the third ticket opens to reveal 9 V and 3 kΩ. Animate 9 V ÷ 3,000 Ω = 0.003 A. Two 3 mA tickets align but their source tabs differ. Kit separates the records. |
| 02:35–02:48 | Kit passes records A and C through a power roller. Show 6 V × 3 mA = 18 mW, then 9 V × 3 mA = 27 mW. The longer second strip makes Kit lean back. Label both lengths numerically. |
| 02:48–03:02 | Cover voltage and resistance. The matching current labels leave two possible slots. Restore source tags. Kit uses R = V/I to route 6 V to 2 kΩ and 9 V to 3 kΩ. Both tickets click into place. |
| 03:02–03:21 | Kit opens a blank virtual trial log with two slots, 6 V and either 2 or 4 kΩ. Show “Predict → compare → explain”. Kit folds a fixed-voltage tag into an “Assumptions” pocket. Close on “Simulation only · EE101-M1-L3” with the model visible. |

## Non-motion study alternative and answer key

Read the transcript above and use this ledger instead of following the animation. In the ideal loop, I = V/R. Dividing volts by kilohms gives milliamps because one kilohm equals 1,000 ohms. Multiplying amperes by ohms recovers volts.

| Record | Source | Resistance | Current | Check | Power |
| --- | --- | --- | --- | --- | --- |
| A | 6 V | 2,000 Ω | 0.003 A = 3 mA | 0.003 × 2,000 = 6 V | 18 mW |
| B | 6 V | 4,000 Ω | 0.0015 A = 1.5 mA | 0.0015 × 4,000 = 6 V | 9 mW |
| C | 9 V | 3,000 Ω | 0.003 A = 3 mA | 0.003 × 3,000 = 9 V | 27 mW |

**Prediction checks.** A reading of 3 A would require 6,000 V at 2,000 Ω, a factor of 1,000 above the specified voltage. The correct reverse check returns 6 V. Doubling resistance at fixed voltage halves current. Records A and C disprove uniqueness. Multiplying both voltage and resistance by the same positive factor preserves their ratio. At zero current the inverse R = V/I cannot be used.

**Independent practice.** A fourth virtual record contains 3 mA and 36 mW. Can you infer voltage and resistance under these assumptions? First decide which extra reading breaks the ambiguity. Then check the result using a different expression.

**Reasoning.** P = VI gives 36 mW ÷ 3 mA = 12 V. Then 12 V ÷ 3 mA = 4 kΩ. Verify with V²/R = 144/4,000 W = 0.036 W. Real component behaviour and equipment safety cannot be established by this ideal model. Return to the [guided virtual lab](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/EE101/EE101-M1-L3), predict both six-volt trials and record one limitation.

## Artwork, captions and review plan

- Draw two original covers. Portrait 1080 × 1920 centres Kit between a torn 3 and the two stamp heads. Landscape 1280 × 720 puts Kit left and the stamp choice right. Use “3 A or 3 mA?” and a small EE101-M1-L2 tag. Preserve the approved logo’s aspect ratio. Check at phone size and in actual crops.
- Start at 1080 × 1920, 30 fps. Burn the [official logo](../../proposal/assets/hb-official.jpg) upper left and the separate text watermark “Hephzibah Behulah University” across a quiet upper band throughout, including transitions and final frame. Reserve a lower caption band above player controls. Keep the right control rail clear. Inspect light and dark states, text contrast and crop safety on phones. Avoid flashing and rapid zooms.
- Capture original licensed teacher audio. Log source, performer consent or synthetic model and preset, applicable rights and disclosures. Log original or licensed artwork and fonts. Do not copy the owner references. Keep editable sources and production master. Retime every cue to recorded speech, reflow captions at phrase breaks and update the transcript after any changes.
- Review the entire final cut muted and with sound. Check decimal places, SI prefixes, labelled equations, all four prediction pauses, non-silent audio, clarity and close synchronisation. Check the non-motion version, keyboard playback and caption toggles. Measure actual encoded duration ≥120 seconds. Check every frame for both marks. Record exact filename, revision, measured runtime, reviewer, date, findings and corrected retest. Repeat on each derivative.

### Mandatory reference evidence

Use the [reference gate](../ANIMATED-VIDEO-STYLE.md#mandatory-reference-gate). These are targets only. Both rows remain blocked until a reviewer records observed timestamps from the exact final export.

| Required reference | Planned comparison and inference | Final timestamps, observed action, inference, reviewer and export |
| --- | --- | --- |
| WhatsApp Video 2026-12-19 at 6.46.07 PM.mp4 · rectifier | Reference route changes around 00:09 and 00:17. At 00:29–00:56 the unit hypothesis routes the report through verification and rejection. At 01:45–02:00 the resistance change moves the current indicator. Learners can distinguish a rejected inference from an actual model change. | Pending render and independent review |
| example.mp4 · buck converter | Reference movement at 00:05–00:10 and output at 00:15. Kit follows the failing strip at 00:42–00:56 and catches the stamp at 01:45–02:00. Learners see which evidence changes Kit’s decision. | Pending render and independent review |

### Coordinator handoff

Proposed title **Is it 3 A or 3 mA? · EE101-M1-L2**. Use the full path, outcome, sources and direct lesson link above in the description. Suggested chapters 00:00 Missing unit, 00:29 Test the claim, 00:56 Recover the reading, 01:39 Double the resistance, 02:14 Same current, 02:35 Compare power, 03:02 Your virtual trials. Adjust after editing.

Keep the film on hold. Following approval, the coordinator should check for duplicates, use the existing [Elektroniker playlist](https://www.youtube.com/playlist?list=PLD_6dskYLKwI) once and preserve all existing films. Map the verified ID to this campus lesson and verify both directions signed out, including user-initiated sound, captions and the return link. Record both URLs and any correction. No video ID has been assigned.
