# Elektroniker · EE201-M2 · Impedance and phase

Assigned EE201-M2-L1 through L4 on codex/ee201-phase-study from 7ca9a4ecad34fbe6a3e7973dd272228ea097319f. The [catalogue](../../curriculum/catalogue.json) requires a bounded case and a justified result. Allow about 45 minutes for this self-study sequence within the ten-hour module design. It does not complete the course portfolio or a physical measurement.

## Teaching and independent checks

Use the on-screen ideal circuit only. [OpenStax §15.3, RLC Series Circuits with AC](https://openstax.org/books/university-physics-volume-2/pages/15-3-rlc-series-circuits-with-ac) provides the model. The numerical tasks and diagrams are original. Keep calculations separate from hardware or equipment ratings.

1. **Explanation.** Revisit the in-phase resistor in M1. Use conventional current as the reference arrow. The source voltage angle relative to current is positive for an inductive circuit and negative for a capacitive one. Distinguish the sign of this angle from the sign of the current angle relative to voltage. Voltage across L leads current by a quarter cycle and voltage across C lags by a quarter cycle.
2. **Worked case.** Fix 5 V RMS. R = 300 Ω, XL = 500 Ω and XC = 100 Ω yield X = +400 Ω and |Z| = 500 Ω. The source leads by 53.1301°. Current is 10 mA RMS. Check the source using 3 V in phase and 4 V in quadrature. The resistor absorbs 30 mW. Compare [OpenStax §15.4](https://openstax.org/books/university-physics-volume-2/pages/15-4-power-in-an-ac-circuit) on real and apparent power.
3. **Practice.** Keep R fixed. Swap the two reactances. Magnitude and average power stay fixed while the angle reverses. Then set both to 500 Ω. In steady state the drops cancel at the source. Each reactive component still has a nonzero drop. Current rises to 16.6667 mA and power to 83.3333 mW. Interpret each trial as different component choices at one frequency. The triangle auto-scales, so use the numeric values for comparisons between trials. Record each result before changing a value.
4. **Assessment.** For R = 400 Ω, XL = 100 Ω and XC = 400 Ω, subtract to get −300 Ω, then calculate 500 Ω magnitude and −36.87° source angle. Current leads at 10 mA and dissipated power is 40 mW. At zero net reactance current becomes 12.5 mA. Review notes for signs, units, a limitation and a source. If a learner reverses lead and lag, ask which signal defines zero degrees. Only choices are scored.

## Integration and checks

The coordinator loads [phase-study.js](../../proposal/phase-study.js) before campus.js, adds it to the build and registers `'EE201-M2':window.PhaseStudy` in units. The API follows start, layout(i), after(i) and mount(). Run [check-phase-study.cjs](../../scripts/check-phase-study.cjs) against the integrated campus or call verifyPhase(page). Check mobile and desktop presentation, keyboard access, downloads and links. Text records are personal study copies. Independent academic, visual, product and release checks remain pending.

## Future cartoon brief · Which peak comes first?

Planning only for EE201-M2-L1. No film claimed. Use the written triangle and voltage check as the non-motion alternative. An original cartoon stage manager called Remi aligns a current cue and a voltage cue in a virtual rehearsal.

| Planned time | Teaching action |
|---|---|
| 0:00–0:28 | Remi fixes the current cue at zero, then tries to stack three voltage arrows horizontally. The 9 V result overshoots a 5 V target. Remi raises an eyebrow. |
| 0:28–0:55 | Remi rotates the 5 V and 1 V reactive arrows into opposing vertical directions. The 3 V resistor arrow stays horizontal. |
| 0:55–1:22 | Remi follows the 3 V and 4 V legs to a 5 V diagonal. The voltage cue peaks first. Ask which signal lags. |
| 1:22–1:52 | Remi swaps the reactive magnitudes. The diagonal swings below the axis while its length stays fixed. The current cue now peaks first. |
| 1:52–2:20 | Remi balances equal opposing arrows, smiles at the aligned peaks and asks learners to predict current with a 300 Ω resistor. Reveal 16.67 mA. |

Both [reference gates](../ANIMATED-VIDEO-STYLE.md#mandatory-reference-gate) remain pending. Record exact export, reviewer, actual timestamps, observed actions and inferences after full playback.

| Reference | Planned test | Export evidence |
|---|---|---|
| WhatsApp rectifier clip | Compare route changes near 0:09 and 0:17 with the swap at 1:22–1:52. Can learners see why the diagonal changes direction? | Pending |
| Buck converter clip | Compare the traveller at 0:05–0:10 and result near 0:15 with Remi following the legs and checking their diagonal at 0:55–1:22. | Pending |

Before release require full factual and character review, at least 120 measured seconds, continuous official logo and separate watermark, rights checks, synchronized captions, transcript, muted and phone viewing, thumbnail and matching campus and Elektroniker playlist links. Preserve existing published films.
