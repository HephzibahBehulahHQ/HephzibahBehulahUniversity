# Elektroniker · EE201-M4 · Sampling and aliasing

Assigned EE201-M4-L1 through L4 on codex/ee201-sampling-study from 44889483cad3d0960a3b143361c91be67c866e28. The [catalogue](../../curriculum/catalogue.json) requires a bounded case and a justified result. Allow about 45 minutes for this self-study sequence within the ten-hour module design. It does not complete the course portfolio or a physical measurement.

## Teaching and independent checks

Use only the on-screen signal model. [Walt Kester, Analog Devices MT-002, What the Nyquist Criterion Means to Your Sampled Data System Design](https://www.analog.com/media/en/training-seminars/tutorials/mt-002.pdf) provides the model. The numerical tasks and diagrams are original. Keep calculations separate from hardware or equipment ratings.

1. **Explanation.** Rate counts samples per second. Signal frequency counts cycles per second. Place a marker every 125 ms to represent eight readings per second. Sample a 2 Hz cosine of 1 V peak from its maximum. The first five readings in volts are 1, 0, −1, 0 and 1. Emphasize that the starting phase matters at the half-rate boundary. A 4 Hz sine starting at zero would give zeros at every sample.
2. **Worked case.** For f = 6 Hz, fs = 8 samples per second, cos(2π × 6n/8) = cos(2πn − 2π × 2n/8) = cos(2π × 2n/8) for every integer n. The 14 Hz cosine yields the same readings. This identity holds for the entire ideal sequence, beyond the nine displayed points. For a general sinusoid, folding can change the phase representation.
3. **Practice.** Compare 6 Hz with 2 Hz at 8 samples per second. At 12 samples per second, 6 Hz reaches the half-rate boundary. At 16 samples per second the 6 Hz tone is inside the first half-rate band. Compare with 8 Hz sampled at 8 samples per second. Each sample falls on a positive peak and the record looks like a constant +1 V. The actual input still oscillates. Write or download each record before changing a setting. Use the nearest multiple of fs, including zero, and take the absolute distance. A tie gives the same distance either way.
4. **Assessment.** For a 9 Hz cosine sampled at 12 per second, the interval is 83.33 ms, the boundary is 6 Hz and the apparent tone is 3 Hz. Among the options, 20 per second places a 9 Hz baseband strictly below half-rate. That arithmetic alone does not establish a practical filter specification. Review the unscored note for boundary, alias, limitation and source. If a learner chooses 18, revisit the phase example. Review the analogue low-pass filter’s position before the sampler.

The earlier resistor-output band-pass example illustrates frequency selection. It does not by itself specify the required baseband anti-aliasing response. Ask which unwanted frequencies could enter the measurement and what evidence would establish attenuation. A static text sequence accompanies each plot. The learner needs no audio or hardware.

## Integration and checks

The coordinator loads [sampling-study.js](../../proposal/sampling-study.js) before campus.js, adds it to the build and registers `'EE201-M4':window.SamplingStudy` in units. The API follows start, layout(i), after(i) and mount(). Run [check-sampling-study.cjs](../../scripts/check-sampling-study.cjs) against the integrated campus or call verifySampling(page). Check mobile and desktop presentation, keyboard access, downloads and links. Text records are personal study copies. Independent academic, visual, product and release checks remain pending.

## Future cartoon brief · The clock that froze a wave

Planning only for EE201-M4-L1. No film claimed. An original cartoon clock keeper named Mo controls the sample instants. Give the plot a stable time axis and numbered samples. Use the written identity and sample list as the non-motion alternative.

| Planned time | Teaching action |
|---|---|
| 0:00–0:25 | Mo stamps a dot on a 2 Hz cosine every 125 ms. Ask whether a different wave could cross every dot. |
| 0:25–0:55 | Mo swaps the 2 Hz curve for a 6 Hz curve. The markers stay fixed. Mo points at the matching values and raises an eyebrow. |
| 0:55–1:20 | Mo follows three quarters of a turn forward and one quarter backward to the same point. Show how cosine yields the lower 2 Hz interpretation. |
| 1:20–1:50 | Mo doubles the sample rate to 16. The inserted samples separate the two tones. Ask what is still unknown about other possible frequencies. |
| 1:50–2:20 | Mo resets to eight per second and selects 8 Hz. Reveal nine identical +1 V samples. Mo slides the time marker between dots to show the continuing oscillation. |

Both [reference gates](../ANIMATED-VIDEO-STYLE.md#mandatory-reference-gate) remain pending. Record exact export, reviewer, actual timestamps, observed actions and inferences after full playback.

| Reference | Planned test | Export evidence |
|---|---|---|
| WhatsApp rectifier clip | Compare route changes near 0:09 and 0:17 with the switch to 16 at 1:20–1:50. Can learners see why the records now differ? | Pending |
| Buck converter clip | Compare the traveller at 0:05–0:10 and result near 0:15 with Mo following the turns and reacting to coincident readings at 0:25–1:20. | Pending |

Before release require full factual and character review, at least 120 measured seconds, continuous official logo and separate watermark, rights checks, synchronized captions, transcript, muted and phone viewing, thumbnail and matching campus and Elektroniker playlist links. Preserve existing published films.
