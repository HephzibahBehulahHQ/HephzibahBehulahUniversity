# Elektroniker · EE201-M3 · Filters and resonance

Assigned EE201-M3-L1 through L4 on codex/ee201-filter-study from 44889483cad3d0960a3b143361c91be67c866e28. The [catalogue](../../curriculum/catalogue.json) requires a bounded case and a justified result. Allow about 45 minutes for this self-study sequence within the ten-hour module design. It does not complete the course portfolio or a physical measurement.

## Teaching and independent checks

Use the on-screen ideal circuit only. [OpenStax §15.5, Resonance in an AC Circuit](https://openstax.org/books/university-physics-volume-2/pages/15-5-resonance-in-an-ac-circuit) provides the model. The numerical tasks and diagrams are original. Keep calculations separate from hardware or equipment ratings.

1. **Explanation.** Revisit the series impedance triangle. The same current flows through R, L and C. For a fixed 5 V RMS source and an unloaded reading across R, output magnitude is 5R/|Z| volts. The ideal resistor has no frequency dependence. The filter action comes from the changing reactive terms. A different output point changes the transfer function.
2. **Worked case.** R = 100 Ω, L = 100 mH and C = 10 µF give f₀ = 1/(2π√(LC)) ≈ 159.155 Hz. At the peak, XL = XC = 100 Ω. Source current is 50 mA. At half or twice resonance, net reactance is −150 or +150 Ω, respectively. Gain is 100/√32500 ≈ 0.5547. The symmetry is in frequency ratios. The absolute frequency gaps differ.
3. **Practice.** With k = f/f₀, use XL = k√(L/C) and XC = √(L/C)/k. Vary k from 0.25 to 4. The horizontal axis doubles at each tick. The graph and caption describe a 5 V peak at k = 1 in RMS output units. At twice resonance with R raised to 200 Ω, the output becomes 4 V. The half-power condition |XL − XC| = R yields bandwidth R/(2πL). This doubles from 159.155 Hz to 318.31 Hz. At high R a half-power point can fall outside the plotted range. Use the equation to check the full bandwidth.
4. **Assessment.** Equal reactances yield a maximum resistor voltage of 5 V RMS. Quadrupling C halves f₀ to about 79.6 Hz. Doubling R alone keeps f₀ fixed and doubles bandwidth. The half-power RMS voltage is 5/√2 ≈ 3.536 V at fixed resistance. If a learner answers 2.5 V, ask them to square the voltage ratio. Review the unscored note for the capacitance conversion, a voltage ratio, the output location and a source.

Use paper to record test frequency, both reactances, impedance and output or save each practice record before changing a value. Actual sources, loads and coil losses may alter this idealized response.

## Integration and checks

The coordinator loads [filter-study.js](../../proposal/filter-study.js) before campus.js, adds it to the build and registers `'EE201-M3':window.FilterStudy` in units. The API follows start, layout(i), after(i) and mount(). Run [check-filter-study.cjs](../../scripts/check-filter-study.cjs) against the integrated campus or call verifyFilter(page). Check mobile and desktop presentation, keyboard access, downloads and links. Text records are personal study copies. Independent academic, visual, product and release checks remain pending.

## Future cartoon brief · The strongest tone

Planning only for EE201-M3-L1. No film claimed. Use the written explanation and calculations without motion. An original cartoon audio technician called Ayo moves one tuning dial while a steady input meter and a resistor output meter stay visible. A visible frequency label makes each change understandable without sound.

| Planned time | Teaching action |
|---|---|
| 0:00–0:25 | Ayo marks the resistor output and fixes the source at 5 V RMS. Ask whether every input frequency reaches the resistor equally. |
| 0:25–0:52 | At half resonance Ayo raises the capacitor flag to 200 Ω. The inductor flag reads 50 Ω. Ayo traces the 2.774 V output with a doubtful expression. |
| 0:52–1:20 | Ayo increases frequency until the two flags match at 100 Ω. A conventional current meter rises to 50 mA RMS. Ayo smiles at 5 V across R. |
| 1:20–1:50 | Ayo doubles frequency. The flags swap. Ask for the output and reveal 2.774 V again. Plot the points at equal ratio intervals. |
| 1:50–2:20 | Ayo doubles R. The band spreads, the centre stays put and the output at twice resonance rises to 4 V. Ask learners to calculate the new bandwidth. |

Both [reference gates](../ANIMATED-VIDEO-STYLE.md#mandatory-reference-gate) remain pending. Record exact export, reviewer, actual timestamps, observed actions and inferences after full playback.

| Reference | Planned test | Export evidence |
|---|---|---|
| WhatsApp rectifier clip | Compare route changes near 0:09 and 0:17 with the swap at 1:20–1:50. Can learners explain the fall from the peak? | Pending |
| Buck converter clip | Compare the traveller at 0:05–0:10 and result near 0:15 with Ayo guiding the dial to the matching flags and reacting to 5 V at 0:52–1:20. | Pending |

Before release require full factual and character review, at least 120 measured seconds, continuous official logo and separate watermark, rights checks, synchronized captions, transcript, muted and phone viewing, thumbnail and matching campus and Elektroniker playlist links. Preserve existing published films.
