# EE204 · Renewable Systems Planning

Power & Renewable Energy · prerequisite EE104 · 40 hours, including independent reconstruction and revision. The paper theatre, its four-hour resource series and all conversion fractions are fictional. The work concerns energy accounting only.

## Four ten-hour modules

Use the first lesson to identify assumptions and consult the reference. Reconstruct the worked case, vary one factor in guided practice, then critique a claim in the evidence check. The three selected answers count for practice only. Written transfer is ungraded and accompanied by a model response.

| Module | Key distinction | Reading |
| --- | --- | --- |
| M1 Solar resource assumptions | An interval energy per area already includes time. Distinguish changes in resource from changes in conversion. | US DOE [solar radiation basics](https://www.energy.gov/cmei/systems/solar-radiation-basics) |
| M2 Wind generation profiles | A capacity factor omits timing. Compare aligned profiles before summing service. | EIA [generation and capacity factors](https://www.eia.gov/energyexplained/electricity/electricity-in-the-us-generation-capacity-and-sales.php) |
| M3 Storage and conversion losses | Separate internal energy, input, delivery, spill and conversion loss. Compare matched stock endpoints. | EIA [storage and duration](https://www.eia.gov/energyexplained/electricity/energy-storage-for-electricity-generation.php) and [round-trip efficiency](https://www.eia.gov/todayinenergy/detail.php?id=46756) |
| M4 Hybrid system evaluation | Test whether a ranking survives different demand and resource cases. | NREL [complementarity of renewable energy-based hybrid systems](https://www.nrel.gov/docs/fy23osti/81901.pdf) |

## Reproduce the portfolio

Keep the four irradiation values, the 50 m² abstract model area, 20% net fraction and common multiplier. Preserve chronological alignment. Rehearsal demand in M2 differs from full theatre demand in M4. Keep wind 1 and a 4 kWh internal limit fixed while comparing these shortfalls.

| Solar multiplier | Demand 1 | Demand 2 |
| --- | --- | --- |
| 100% | 0.56 kWh | 0 kWh |
| 75% | 4 kWh | 4 kWh |

Repeat demand 1 at 100% solar with wind 2. Unmet energy becomes 6.4 kWh. The first 4 kWh gap precedes any surplus. The last gap contributes 2.4 kWh after delivery. Verify generation of 32 kWh against 22 direct, 3.6 delivered, 5 spill, 1.4 conversion loss and zero closing stock.

In M4 lesson 3, export an hourly CSV for each case. Each row repeats the scenario codes, solar multiplier in percent, internal limit and the two fractional efficiencies. It then identifies the hour and all flows and stocks in kWh. Rebuild the equations in a separate spreadsheet or text calculation. Check that opening stock matches the preceding closing stock. Allow for decimal display to six places. The CSV contains values only.

Compare at least two records in the revision log. Preserve the predictions, rationale, changed result and an uncertainty the scenario does not capture. Look for an explanation of how time aggregation, no rate limits and the empty opening stock constrain the inference. Do not extrapolate to an annual forecast or assign a probability to the 75% case. The study makes no native software compatibility claim.

## Coordinator integration

Include `ee204.js` in the asset list in `scripts/build-campus.cjs`. Load it before `campus.js` in `proposal/campus.html`. Register these entries in the units map in `proposal/campus.js`.

```js
'EE204-M1':window.EE204M1,
'EE204-M2':window.EE204M2,
'EE204-M3':window.EE204M3,
'EE204-M4':window.EE204M4,
```

## Verification record

Isolated Edge ran source `5c0fca1af93ba6afb2a83d284de5ccb61d9db963` with in-memory registration. All 16 routes passed at 320 × 568 and 1440 × 900. Each run checked 12 text downloads plus two hourly CSVs. The initial test caught escaped line breaks. After correction the CSVs contained one header and four numeric rows of 18 columns with both energy identities satisfied. Comparison text had actual paragraph breaks. No missing scripts, browser errors or write requests were observed.

Independent enumeration covered 8,467 allowed model inputs. The hybrid check tracked deliverable energy in integer watt-hours, independently of the internal stock algorithm. It verified closing energy and both supply and demand balances on all 4,576 hourly rows within 0.000003 kWh.

| Module | Inputs checked | Preset A | Preset B | Quiz answers, one-based |
| --- | --- | --- | --- | --- |
| M1 | 5,460 | 16 | 12 | 2, 1, 3 |
| M2 | 4 | 0 | 8 | 3, 2, 1 |
| M3 | 1,859 | 1.44 | 0.9 | 1, 2, 3 |
| M4 | 1,144 | 0.56 | 6.4 | 2, 3, 1 |

Repeat from `#/course/EE204` after integration. Follow all lesson and next-module links. Try an incorrect prediction and both presets. Ensure duplicate inputs cannot fill both kept slots, a blank rationale blocks comparison download and the comparison includes both records. Clear the log. Check zero sunlight, flat rehearsal demand, zero storage and the four scenarios above. Reject whitespace-only transfer, check an all-wrong attempt, correct to 3/3, retain literal note text on download and clear stale feedback on edit.

Instructor review, full accessibility review and integrated verification remain open.
