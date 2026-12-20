# EE101 · DC Circuits and Evidence

This teaching and review guide covers the Electrical Foundations course. Use it to ask **what can another person reproduce from this work?** The examples illustrate evidence quality. They set no pass rule, enrolment entitlement or award decision.

Start with arithmetic, units and the safety induction in the [catalogue](../curriculum/catalogue.json). All circuits here are ideal DC simulations. Keep predictions, calculated results and virtual readings distinguishable. Use volts, kilohms and milliamperes throughout, so V ÷ kΩ gives mA and V × mA gives mW.

## Lesson evidence

Use the lesson ID in `#/lesson/EE101/{lesson ID}`. The [foundation lessons](../proposal/foundations.js) and [divider lessons](../proposal/ee101.js) supply the classroom titles. The catalogue supplies the stable IDs and outcomes. Suggested evidence can be a short calculation, an annotated trial or a sentence in the learner’s own words. These are prompts for one connected investigation, with no requirement for sixteen uploads.

### EE101-M1 · Quantities and safe simulation

| Lesson | Classroom title | Evidence to examine | A useful check |
| --- | --- | --- | --- |
| EE101-M1-L1 | Which quantity changes? | Identify the source constraint and explain current as charge per second. | The ideal source keeps 6 V across one resistor while the current varies. |
| EE101-M1-L2 | The missing factor of 1,000 | Convert 2 kΩ to 2,000 Ω and show 6 V ÷ 2,000 Ω = 0.003 A = 3 mA. | Multiplying by resistance recovers 6 V. |
| EE101-M1-L3 | Build a virtual test loop | Predict, then record 2 kΩ and 4 kΩ trials at 6 V. | Current falls from 3 to 1.5 mA. Only resistance changed. |
| EE101-M1-L4 | Explain two readings | Use both trials to explain the halving and name an idealisation. | The model ignores changes in resistance from heating. It establishes no physical safety rating. |

### EE101-M2 · Ohm’s law and power

| Lesson | Classroom title | Evidence to examine | A useful check |
| --- | --- | --- | --- |
| EE101-M2-L1 | Why isn’t the output 2.5 V? | Mark the junction and return. With 5 V and 1 kΩ above 2 kΩ, the output spans two thirds of the resistance. | Unloaded output is 10/3 V. Half the supply would require equal sections. |
| EE101-M2-L2 | Where does the power go? | Show 5/3 mA flowing through both resistors and use I²R for each. | 25/9 + 50/9 = 25/3 mW, equal to the power supplied. |
| EE101-M2-L3 | Can you predict the next reading? | Change only the lower resistor to 4 kΩ and compare the predicted output with the rerun. | Output rises to 4 V while current falls to 1 mA. |
| EE101-M2-L4 | Make your reasoning visible | Cite both runs, explain the ratio and identify the unloaded assumption. | Adding another 2 kΩ across the original 2 kΩ gives a 1 kΩ bottom section and 2.5 V. |

### EE101-M3 · Series and parallel networks

[Optional loaded-divider extension](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/EE101/EE101-M3-L3) follows the 6 V switching exercise. Begin a separate 5 V circuit. For three 1 kΩ resistors with R2 and R3 in parallel, the lower resistance is 500 Ω. Source current is 10/3 mA and output is 5/3 V. With only R3 changed to 2 kΩ, the lower resistance rises to 2/3 kΩ. Source current falls to 3 mA and the output rises to 2 V. Branch currents of 2 and 1 mA sum to 3 mA. The smaller drop across R1 accounts for the higher junction voltage. Compare on paper or with the Studio example. Save this optional draft separately from the Module 2 project and Module 3 record.

| Lesson | Classroom title | Evidence to examine | A useful check |
| --- | --- | --- | --- |
| EE101-M3-L1 | One path or two? | Label shared current in series and shared voltage across parallel branches. | Trace the paths between the same two nodes. |
| EE101-M3-L2 | Two ways to connect the same pair | For 1 kΩ and 2 kΩ at 6 V, calculate 3 kΩ in series and 2/3 kΩ in parallel. | The parallel equivalent is smaller than either branch resistance. |
| EE101-M3-L3 | Switch the network | Preserve both component values and 6 V. Record the connection and predicted and observed source current in each trial. | Series gives 2 mA. Parallel gives 6 + 3 = 9 mA. |
| EE101-M3-L4 | Defend your circuit choice | Choose the arrangement drawing less source current and justify it with the equivalent resistance. | Series draws less here. Its 2 V and 4 V drops sum to 6 V. |

### EE101-M4 · Measurement and uncertainty

| Lesson | Classroom title | Evidence to examine | A useful check |
| --- | --- | --- | --- |
| EE101-M4-L1 | How precise is the display? | Distinguish the display step from the error limit. | One 0.01 V count gives the display resolution. The full limit also depends on the reading. |
| EE101-M4-L2 | Read a meter specification | Apply the fictional limit to 3.32 V. Show 0.005 × 3.32 V + 2 × 0.01 V. | The positive limit is 0.0366 V. |
| EE101-M4-L3 | Test a measurement interval | Predict both lower bounds before recording both intervals. | At 3.32 V obtain [3.2834, 3.3566] V. At 3.20 V obtain [3.164, 3.236] V. |
| EE101-M4-L4 | Write a measurement report | Compare the exact 10/3 V reference with each interval before rounding. | Only the first includes it. A repeated display could still have systematic bias. |

## Formative checks and feedback

Each [module quiz](../proposal/module-study.js) has three questions. After a retry, ask for a correction that explains the first error. A downloaded feedback file can help recall it. Neither quiz scores nor the [personal checklist](../proposal/study-plan.js) establish mastery.

| Quiz route | Question 1 | Question 2 | Question 3 |
| --- | --- | --- | --- |
| #/assessment/EE101/EE101-M1 | Convert 8 V over 4 kΩ to 2 mA. | Doubling R leaves 8 V fixed. | Explain equal steady currents by conservation of charge. |
| #/assessment/EE101/EE101-M2 | Use the 4/6 fraction of 12 V. | Multiply 12 V by 2 mA to get 24 mW. | Two 4 kΩ branches give 2 kΩ and equal sections. |
| #/assessment/EE101/EE101-M3 | Use the full 9 kΩ series path at 9 V. | Add parallel currents of 3 and 1.5 mA. | Opening the 6 kΩ path leaves 3 mA. |
| #/assessment/EE101/EE101-M4 | At 4.00 V both error terms are 0.02 V each. | Place 4.03 V inside [3.96, 4.04] V. | Distinguish repeated displays from proven accuracy. |

For a further rehearsal, open the [sensor practice](../proposal/sensor.js) at `#/practice/EE101`. Compare its loaded prediction of 4.50 V with the interval [4.4376, 4.5224] V from 4.48 V. Explain why the two numbers can differ and still agree within the stated limit. Keep `EE101-sensor-practice.txt` as practice feedback.

## Reproducible divider lab

Use `#/workshop/EE101` and the M2 lessons. Keep the original `EE101-divider.adigun.json` editable project. Open it in AdigunSimulator Studio, run the calculation and compare with the baseline below. Change only R₂ in Properties, rerun and use **File → Save as file**. Reopen the changed project and compare the values with **Load simulator values** in EE101. Record any mismatch before changing the model again.

| Run | Supply (V) | Upper (kΩ) | Lower (kΩ) | Expected current (mA) | Expected output (V) |
| --- | --- | --- | --- | --- | --- |
| Baseline | 5 | 1 | 2 | 1.6667 | 3.3333 |
| Changed | 5 | 1 | 4 | 1.0000 | 4.0000 |

These are predictions rounded to four decimal places. Attach observed values separately in the report. An acceptable explanation could read “I kept 5 V and the upper 1 kΩ fixed. The lower fraction rose from 2/3 to 4/5. This increased the predicted junction voltage even though the larger total resistance reduced the current.” A reviewer should be able to reproduce both states and identify which data came from the simulation.

Keep the editable project distinct from `EE101-M2-practice.json`, which preserves classroom practice. The other lesson records are `EE101-M1.json`, `EE101-M3.json` and `EE101-M4.json`. These personal files do not become submitted work when downloaded.

## Independent load case and human marking

At `#/assignment/EE101` the [assignment](../proposal/load-case.js) uses 12 V, a 4 kΩ upper resistor, an 8 kΩ lower resistor, a separate 8 kΩ load in parallel with the lower resistor and a 5.98 V reading. The meter draws no current. Enter four numbers in the displayed order, with equations, units and the interval argument together in the explanation (up to 1,200 characters). Leave personal details out. Saving and reopening `EE101-load-v1.json` checks format only.

**Different worked case for discussion.** Use a 10 V source, 2 kΩ above 6 kΩ and a 3 kΩ load across the lower resistor. The meter draws no current and displays 4.98 V with the same fictional error specification. The [review form](../proposal/account.js) records zero or one point for each justified step. The final column suggests a question when the reasoning is missing.

| Criterion | Lesson connection | Example of acceptable evidence for the discussion case | Feedback prompt |
| --- | --- | --- | --- |
| Series current and units | M1-L2, M2-L1 | 10 V ÷ (2 + 6) kΩ = 1.25 mA before adding the load. | Which resistance does the source see initially? |
| Unloaded voltage | M2-L1 | 1.25 mA × 6 kΩ = 7.5 V from junction to return. | Which resistor spans the output? |
| Loaded equivalent and voltage | M3-L2, M2-L4 | The lower pair gives (6 × 3)/(6 + 3) = 2 kΩ. The output becomes 10 V × 2/(2 + 2) = 5 V. | Which two elements share both nodes? |
| Percentage and count terms | M4-L2 | 0.005 × 4.98 V = 0.0249 V. Two counts add 0.02 V, giving a positive magnitude of 0.0449 V. | Did you apply the percentage to the display? |
| Interval and interpretation | M4-L3, M4-L4 | 4.98 V ± 0.0449 V spans [4.9351, 5.0249] V. It contains 5 V, so the reading is compatible under this model. One result cannot exclude bias. | Would the conclusion change if the reference exceeded the upper bound? |

A useful transfer check is to replace only the display in the discussion case with 4.90 V. The limit becomes 0.0445 V and the upper endpoint is 4.9445 V, below 5 V. Ask which assumptions to revisit before attributing the difference to the instrument.

## Portfolio and review still needed

The draft catalogue calls for a **calculated circuit, native project and measurement report**. The four proposed weights below describe that broader portfolio. The five-point exercise does not collect the project or full report. There is no conversion here from exercise points to a course grade.

| Portfolio dimension | Proposed weight | What a human reviewer could inspect |
| --- | --- | --- |
| Subject accuracy | 35% | Recompute the M1 unit conversion, M2 power balance, M3 branch sum and M4 endpoints. Check each declared output node. |
| Method and evidence | 25% | Restore the editable project and match its parameters to labelled trials. Compare predictions with observed values and follow the independent load reduction. |
| Reasoning and limitations | 25% | Ask why output changes under load and why compatible readings can still hide bias. Look for an explicit simulation boundary. |
| Communication and attribution | 15% | Trace each number to a hand calculation, a named project run or the fictional meter brief. Check units, readable labels and attribution for reused material. |

1. **Academic review.** Independently solve the practice cases and active assignment, check accessible alternatives, verify the project round trip and agree how to handle equivalent reasoning, rounding and consequential errors. Review safety and ethics outcomes, moderation, revision, appeal and the proposed pass standard before an offer. No threshold is approved by this guide.
2. **Private workflow.** Keep enrolment closed pending the [database and account checks](UNIVERSITY-DATABASE.md), including authorised test accounts, role separation, retention, recovery and support. Determine how the wider portfolio would be collected and reviewed privately before claiming coverage. A checklist entry or device file cannot stand in for that process.
3. **Per attempt.** Only an eligible enrolled member can submit. A receipt confirms delivery only. The assigned marker records reasons against the exact attempt. A separate moderator returns or releases the proposal. Preserve the history, route appeals for independent review and review revised receipts separately. Keep evidence, identifiers and feedback private.
4. **Awards.** Review [certificate requirements](EE101-CERTIFICATES.md) separately. A quiz, receipt or released assignment score cannot by itself authorise issuance.

Run `node scripts/check-ee101-course-evidence.cjs` to check the source mapping and selected numerical examples offline. This checks documentation consistency only. Classroom observations and human approval remain outstanding.
