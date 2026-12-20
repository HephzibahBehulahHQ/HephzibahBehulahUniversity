# EE104 · Electrical Energy Systems

## Teaching sequence

Foundry Campus is a fictional classroom model. Each of four six-hour blocks combines explanation, a worked case, two adjustable scenarios and a three-question self-check with written transfer. The suggested 24 hours include independent reconstruction, comparison and revision. Only the selected answers are scored for practice. No physical operations or real tariff decisions are involved.

| Module | What to look for | Reference for the underlying concept |
| --- | --- | --- |
| M1 · Generation and demand | Distinguish capacity from actual output and signed net exchange from gross imports. Require durations beside powers. | U.S. EIA [electricity measurement](https://www.eia.gov/energyexplained/electricity/measuring-electricity.php) and [balancing](https://www.eia.gov/energyexplained/electricity/delivery-to-consumers.php) |
| M2 · Transmission and distribution | Identify each stage input. Verify the sum of the two losses and the receipt against energy sent. | EIA [delivery](https://www.eia.gov/energyexplained/electricity/delivery-to-consumers.php) and [transmission and distribution losses](https://www.eia.gov/tools/faqs/faq.php?id=105&t=3) |
| M3 · Load profiles | Distinguish block means from shorter peaks. Reconstruct energy from rectangles of unequal duration. | EIA [demand patterns](https://www.eia.gov/todayinenergy/detail.php?id=4190) |
| M4 · Energy and cost calculations | Cancel common fixed terms and distinguish a shared scale error from separate errors. | EIA [price factors and time of use](https://www.eia.gov/energyexplained/electricity/prices-and-factors-affecting-prices.php) |

The two-hour local-generation experiment and the upstream loss exercise use different boundaries. M3 and M4 share a new six-hour dataset without local generation. None of the numbers, percentage bounds or point rates are utility data.

## Reconstruct the portfolio

Keep time, mean demand, energy, rate and variable points as separate columns. The three rows span one, two and three hours in order. Schedule A uses 24, 48 and 16 kW. B uses 24, 36 and 24 kW. Each consumes 168 kWh. At 0.20, 0.40 and 0.20 points per kWh respectively and 5 fixed points per window, totals are 57.8 and 53.0 points. A shared scale error of ±10% leaves A ahead by 4.32 to 5.28 points. With separate scale factors A minus B can range from −5.28 to 14.88 points.

The eight optional downloads can support a reproducible model. Ask a reader to recover the totals from the original rows, challenge the assumed error dependence and record a revision. Human review, accessible alternatives and formal offering remain separate.

## Integration for the coordinator

Include `ee104.js` in the asset list in `scripts/build-campus.cjs`. Load it before `campus.js` in `proposal/campus.html`. Register these entries in the units map in `proposal/campus.js`.

```js
'EE104-M1':window.EE104M1,
'EE104-M2':window.EE104M2,
'EE104-M3':window.EE104M3,
'EE104-M4':window.EE104M4,
```

## Repeat the checks

Isolated Edge ran the campus at `1a31cab3abb31f9cfca7320b4b3a6428f4e2a88b` with in-memory registration. All 16 routes passed at 320 × 568 and 1440 × 900. Each run checked eight downloads, page width, browser errors and attempted writes. External browser requests were blocked. A separate arithmetic check compared 320 generated inputs per module with independently rearranged expressions.

1. Open `#/course/EE104`. Confirm four entries. Follow each lesson link and continue via the next-module links.
2. On each third lesson enter 999, read the correction and load both cases. Expect cleared predictions and feedback on case changes. Verify these results and save each second result as text.

| Module | A | B | Additional check |
| --- | --- | --- | --- |
| M1 | +6 kWh | −6 kWh | B over 30 minutes exports 3 kWh |
| M2 | 51.3 kWh | 51.3 kWh | Distribution receives 57 kWh in B. Zero sent gives undefined measured efficiency. |
| M3 | 28 kW | 28 kW | B has load factor 0.778 rounded. All zero gives undefined load factor. |
| M4 | 57.8 points | 53 points | B spans 48.2 to 57.8. A zero bound collapses the interval. Zero energy retains 5 points. |

3. On each fourth lesson submit a whitespace-only note and confirm validation. Try three incorrect answers with literal markup as the note. Expect 0/3 and feedback. Retry with one-based choices M1 (2,1,3), M2 (3,2,1), M3 (1,2,3) and M4 (2,3,1). Expect 3/3, a separate comparison and an export preserving the note literally. Edit the note to confirm that the old result disappears.
4. Repeat on the integrated campus before release. Instructor and full accessibility review remain open.
