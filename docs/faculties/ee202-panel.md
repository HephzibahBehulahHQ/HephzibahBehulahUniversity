# EE202 · Electrical CAD and Panel Engineering

Installation & Technical Design · prerequisite EE102 · 40 hours including independent work. The Lantern Archive is fictional. Its symbols, schema, tag names, capacities and grid limits describe a drawing exercise only. Keep the distinction between an information-flow schematic, a symbol schedule and a drawing-space annotation explicit.

## Seminar and studio plan

Allow ten hours per module. A suggested allocation is two for reading and source comparison, two for reconstructing the worked example, three for the virtual study and three for the self-check, critique and revision. The self-check scores three choices. Written transfer is ungraded and is followed by a model response.

| Module | What to investigate | Reading |
| --- | --- | --- |
| M1 Requirements and schematics | Reconstruct the expected tag set and distinguish presence from uniqueness. Trace one requirement both ways. | NASA [technical requirements](https://www.nasa.gov/reference/4-2-technical-requirements-definition/) and IEC [reference designation scope](https://webstore.iec.ch/en/publication/64021) |
| M2 Component selection | Screen fictional library entries against three constraints before ranking feasible entries. Retain the reason for every exclusion. | NASA [design solution definition](https://www.nasa.gov/reference/4-4-design-solution-definition/) |
| M3 Panel layout and routing | Prove which grid rows are admissible, challenge the boundary convention and explain the limits of a centreline check. | IEC [public scope of electrotechnical documentation](https://webstore.iec.ch/en/publication/4469) and NASA [design alternatives](https://www.nasa.gov/reference/4-4-design-solution-definition/) |
| M4 Revision and verification | Compare two B copies against the same criteria. Explain why a matching revision label cannot prove inspection took place. | NASA [configuration management](https://www.nasa.gov/reference/6-5-configuration-management/) and [verification](https://www.nasa.gov/reference/5-3-product-verification/) |

The IEC links point to public scope descriptions only. The local drawing conventions and four comparisons carry no standards claim.

## Portfolio evidence

1. Preserve the disputed schedule, unique-match calculation and a trace to the fictional brief. Explain what would justify the last row representing D3.
2. Keep the library comparison, changes in reserve and one rejected alternative. Distinguish the schedule box width from the point anchor on the detail view.
3. Save both B copies in M4 lesson 3. Each `EE202-sheet-B/1` file carries four editable choices, a rationale, the required information flow, component schedule, detail coordinates, protected area and log identifier. The text description provides the geometry without relying on SVG or colour.
4. Reopen each JSON in the same lesson. Predict and repeat the checks. The eight optional text records across the course can document the results and reflections. A reviewer should compare the changed fields, establish whether assumptions are justified and request a correction if the schedule is plausible only by coincidence.

Only the exercise editor is implemented. Full CAD work and native product exchange require separate verification. The faculty register lists AdigunEplanAI, AdigunElectroCAD and AdigunPanelMaster as distinct products. No external controls, interoperability, account access, formal assessment or approval are assumed.

## Coordinator integration

Add `ee202.js` to the asset list in `scripts/build-campus.cjs`. Load it before `campus.js` in `proposal/campus.html`. Register these entries in the units map in `proposal/campus.js`.

```js
'EE202-M1':window.EE202M1,
'EE202-M2':window.EE202M2,
'EE202-M3':window.EE202M3,
'EE202-M4':window.EE202M4,
```

## Verification record

Isolated Edge exercised source `674b2dcaa9cd8ea05bd50584029b605127ceb610` with in-memory registration. At 320 × 568 and 1440 × 900 all 16 routes passed. Each run inspected eight text downloads and two editable plans. No page errors, missing scripts or write requests were observed. A separate enumeration checked all 1,859 input combinations across the four models (1,024 + 500 + 275 + 60) against independent expressions.

To repeat after integration, open `#/course/EE202`, follow every lesson and next-module link, and try a wrong prediction before each pair of cases.

| Module | A | B | Additional check | Quiz choices, one-based |
| --- | --- | --- | --- | --- |
| M1 | 50% | 100% | Removing B’s unexpected row resolves T | 2, 1, 3 |
| M2 | 1 | 2 | Six active plus one reserve leaves no eligible entry | 3, 2, 1 |
| M3 | 10 | 12 | Row 4 uses exactly 14 and satisfies G with the original note | 1, 2, 3 |
| M4 | 1 | 4 | Change only row 4 to 3 in B. G alone fails and three agree. | 2, 3, 1 |

Confirm that each self-check rejects a whitespace-only note, reports zero when all choices are wrong, permits revision to 3/3, preserves literal note text in the download and clears feedback on edit. In M4 check that an empty rationale blocks the plan download. Save the two row variants with distinct notes, reopen both and reproduce the respective counts. Alter the derived schedule without changing the model code. Reopening must reject that inconsistent file and preserve the current drawing and note.

Instructor review, native project verification, full accessibility review and integrated release checks remain pending.
