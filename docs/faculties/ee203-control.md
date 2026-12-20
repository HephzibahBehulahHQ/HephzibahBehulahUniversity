# EE203 · Industrial Control System Design

Automation & Control · prerequisite EE103 · 40 hours, including independent reconstruction, discussion and revision. The Lantern Festival is an invented animation. Only a sampled story score, a reset flag and a stored caption state are modelled.

## Teaching sequence

Each ten-hour module comprises explanation, a worked case, adjustable practice and a three-choice-set assessment with written transfer. Allow time to derive the expectations before running a case, construct a counterexample, explain the findings and revise. Only the three selected answers count towards the formative score.

| Module | Discussion and evidence | Concept source |
| --- | --- | --- |
| M1 Sequence specifications | Generate a state table. Prove persistence of HOLD by exhausting the cases before a valid reset. | [CODESYS transition conditions and priority](https://content.helpme-codesys.com/en/CODESYS%20UML/_uml_elem_transition.html) |
| M2 Analogue scaling | Recover the affine inverse, check both endpoints and distinguish rounded display from a decision under a bound. | [NIST linear calibration inversion](https://www.itl.nist.gov/div898/handbook/mpc/section3/mpc366.htm) |
| M3 Fault diagnosis | Preserve reference and changed traces, identify the first discrepancy and design a discriminating follow-up. | [NASA product verification](https://www.nasa.gov/reference/5-3-product-verification/) |
| M4 Commissioning evidence | Audit the animation against six fixed expectations. Separate coverage from agreement and repeat a failed case after revision. | [NASA verification](https://www.nasa.gov/reference/5-3-product-verification/) and [configuration management](https://www.nasa.gov/reference/6-5-configuration-management/) |

The thresholds, one-decision-per-tick convention, priorities, event lists, score scale and test cases are local teaching choices. The sources explain general methods. They do not establish that the fictional model represents any particular implementation.

## Evidence review

In each third lesson keep a prediction and its computed result, change at least one model input, then keep the second run. Add a reason and limitation before downloading the comparison. Two kept runs remain in that lesson until cleared or left. Each practice result and each self-check response also has its own text export. No account or automatic saving is required.

For M3, use tick 3 at 1,001 twice, first without reset and then with a shared reset on tick 4. In each trial only the replacement distinguishes the two traces. In the first trial ticks 3 through 5 differ. In the second only tick 3 differs. Keep the two equivalent starting states explicit. An identical ending does not imply identical histories.

For M4, compare the strict variant with case 1 omitted and then included. The first run agrees on five of five executed cases. The second agrees on five of six. Save both. Recheck all six under candidate 1 and retain the new record separately. Challenge the student to explain why the six fixed expectations still leave other input combinations unobserved.

The catalogue requires a native PLC project, state table and fault-injection trace. The text files support the written evidence only. Native project, subject review, accessibility review and formal assessment remain separate.

## Integration for the coordinator

Add `ee203.js` to the asset list in `scripts/build-campus.cjs`. Load it before `campus.js` in `proposal/campus.html`. Register these entries in the units map in `proposal/campus.js`.

```js
'EE203-M1':window.EE203M1,
'EE203-M2':window.EE203M2,
'EE203-M3':window.EE203M3,
'EE203-M4':window.EE203M4,
```

## Verification record

Isolated Edge exercised source `e217eb8e3bb6803fd72cd4837ea086929d004646` with in-memory registration. All 16 routes passed at 320 × 568 and 1440 × 900. Each run inspected 12 text downloads. No page errors, missing scripts or write requests were observed.

Separately enumerated 68,935 allowed input combinations. M1 and M3 results were compared with an independent transition table indexed by event class and old state. M2 used x/8 − 25 and domain checks. M4 used expected discrepancy indices 1, 3 and 4 for variants 2, 3 and 4 respectively.

| Module | Inputs checked | Preset A | Preset B | Quiz answers, one-based |
| --- | --- | --- | --- | --- |
| M1 | 36 | 1 SHOW tick | 2 SHOW ticks | 2, 1, 3 |
| M2 | 32,841 | 59.875% | 60%, uncertain across the interval | 3, 2, 1 |
| M3 | 36,030 | 1 difference | 3 differences | 1, 2, 3 |
| M4 | 28 | 5 matches, 5 executed | 5 matches, 6 executed | 2, 3, 1 |

Repeat after integration from `#/course/EE203`. Follow all lesson and next-module links. Try an incorrect prediction before the presets. Verify that duplicate model inputs cannot fill both kept slots, a blank rationale blocks comparison download and the exported comparison contains both runs. Clear the log and confirm the kept entries disappear. Check M1 without either event, M2 at 201 ± 2, M3 with reset on tick 4 and M4 with all six cases on each candidate. On each assessment reject whitespace-only transfer, check an all-wrong attempt, correct to 3/3, preserve literal note text on download and clear stale feedback on edit.
