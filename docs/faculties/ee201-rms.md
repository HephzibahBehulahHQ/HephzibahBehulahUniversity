# Elektroniker · EE201-M1 · Sinusoids and RMS

Assigned EE201-M1-L1 through L4 on `codex/ee201-first-study` from `7ca9a4ecad34fbe6a3e7973dd272228ea097319f`. The [catalogue](../../curriculum/catalogue.json) places AC Circuits and Signal Analysis after EE101. Allow around 45 minutes for this first sequence within the ten-hour module design. It does not complete the course portfolio or a physical measurement.

## Teaching and independent checks

Use fictional values and the on-screen resistor only. [OpenStax University Physics Volume 2 §15.2](https://openstax.org/books/university-physics-volume-2/pages/15-2-simple-ac-circuits) describes the sinusoidal drive and ideal resistor. [§15.4](https://openstax.org/books/university-physics-volume-2/pages/15-4-power-in-an-ac-circuit) supplies the cycle average and RMS relationship. The numerical cases and diagrams are original. Keep current and voltage references consistent. No hardware connections, live supply or equipment rating conclusions enter the exercise.

1. **Explanation.** By the end, learners should distinguish peak, span, period and RMS and justify an average power calculation. Draw a 50 Hz cycle with zero crossings at 0, 10 and 20 ms and extrema at 5 and 15 ms. For an 8 V peak across 2 kΩ the signed current peaks at ±4 mA. At each extremum voltage and current have the same sign. Both products equal +32 mW.
2. **Worked case.** Ask why the signed mean vanishes while average power stays positive. The full-cycle mean of sin² is 1/2. Mean square is 32 V², so RMS is √32 V. Dividing by 2 kΩ gives 2.82843 mA RMS. Check with the mean of instantaneous powers over a full cycle, 16 mW. Avoid squaring a prematurely rounded result. An 8 V peak-to-peak label changes the peak to 4 V and average power to 4 mW.
3. **Practice.** Have the learner sketch or describe the first 20 ms, predict mW and keep the downloaded text for each trial. At 100 Hz two cycles fit the same time window. Power stays at 16 mW. Changing peak to 4 V now gives 4 mW. For 10 Hz the visible window is one fifth of a cycle. The calculation still averages over 100 ms. The plot is a static 401-point illustration. A text equivalent provides cycle count and extrema. Prediction feedback accepts an absolute difference up to 0.001 mW with a small numerical tolerance.
4. **Assessment.** For a 20 V span at 100 Hz across 1 kΩ the peak is 10 V, the period is 10 ms and RMS is approximately 7.071 V. Average power is 50 mW. Doubling frequency halves the period while average power stays fixed. Review the unscored note for span conversion, units, a source and a stated restriction such as zero offset or a fixed resistance. If a learner gets 100 mW, ask whether that value describes a crest or a cycle. Retry the five questions after revision.

Power invariance here depends on a fixed ideal resistor and constant voltage amplitude. Reactive circuits in the next module require additional reasoning. A bipolar square wave of equal positive and negative magnitude illustrates why the sine shortcut cannot be applied to every waveform.

## Integration and checks

The coordinator loads [rms-study.js](../../proposal/rms-study.js) before campus.js, adds it to the build and registers `'EE201-M1':window.RMSStudy` in units. The API follows start, layout(i), after(i) and mount(). Run [check-rms-study.cjs](../../scripts/check-rms-study.cjs) against the integrated campus or call verifyRMS(page). Check mobile and desktop presentation, keyboard access, downloads and links. Text records are personal study copies. Independent academic, visual, product and release checks remain pending.

## Future cartoon brief · The minus sign mystery

Planning only for EE201-M1-L1. No film claimed. An original cartoon technician called Nia needs to explain why an ideal resistor’s average power meter stays positive. Keep the written timeline and worked solution available without motion. The heating indicator represents calculated power, never measured temperature.

| Planned time | Teaching action |
|---|---|
| 0:00–0:28 | Nia marks the two halves of one 20 ms voltage trace and predicts zero heating from the zero signed mean. A positive average meter makes her eyebrows jump. |
| 0:28–0:58 | Nia slides a cursor to 5 ms. The conventional current arrow runs through the resistor in the positive reference direction. Label +8 V and +4 mA. Nia multiplies the tags to reveal +32 mW. |
| 0:58–1:28 | At 10 ms both readings reach zero. Nia follows the reversing arrow to 15 ms. Ask whether the product will reverse. Nia joins −8 V to −4 mA and reveals +32 mW again. |
| 1:28–1:58 | Nia aligns voltage and power traces. Two positive power peaks per cycle explain the 16 mW mean. She marks the equivalent constant voltage of about 5.657 V. |
| 1:58–2:28 | Nia changes only frequency to 100 Hz. The trace compresses into two cycles. Invite a prediction before the average meter settles at 16 mW again. Ask learners to halve the peak in the lab. |

Both [reference gates](../ANIMATED-VIDEO-STYLE.md#mandatory-reference-gate) remain pending. Record exact export, reviewer, actual timestamps, observed actions and inferences after full playback.

| Reference | Planned test | Export evidence |
|---|---|---|
| WhatsApp rectifier clip | Compare route changes near 0:09 and 0:17 with the arrow reversal at 0:58–1:28. Can learners see that the product stays positive at the negative crest? | Pending |
| Buck converter clip | Compare the traveller at 0:05–0:10 and result near 0:15 with Nia tracking the cursor and reacting to the power result at 0:28–1:28. | Pending |

Before release require full factual and character review, at least 120 measured seconds, continuous official logo and separate watermark, rights checks, synchronized captions, transcript, muted and phone viewing, thumbnail and matching campus and Elektroniker playlist links. Preserve existing published films.
