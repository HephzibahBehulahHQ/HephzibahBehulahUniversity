# EE205 · Aircraft Cabin Lighting Design

Lighting & Aviation Interiors · prerequisite EE105 · 40 hours, including independent reconstruction, critique and revision. Paper Comet is an original picture-book illustration. All phase names, opacity settings, test conditions and tolerances belong to a fictional art brief. The model describes a drawing on a page.

## Studio plan

For each ten-hour module, read the notes, reconstruct the worked case, compare two settings and defend a transfer decision. Ask students to preserve a failed prediction before revising it. Only three selected answers count for the formative score. Written transfer is ungraded.

| Module | Key distinction | Reading |
| --- | --- | --- |
| M1 Cabin zones and requirements | Separate opacity from perceived brightness and maximum error from average error. | [SVG rendering model](https://www.w3.org/TR/SVG2/render.html) and [CIE spatial brightness](https://www.cie.co.at/eilvterm/17-22-060) |
| M2 Flight-phase scene sequences | The phases are chapters in an invented story. Compare interpolation rules at the same time and distinguish a crossing from the next available sample. | [W3C easing functions](https://www.w3.org/TR/css-easing-1/) |
| M3 Controls and fail-safe concepts | Restrict the discussion to the illustration viewer. Incomplete artwork or an inconsistent revision produces a written Review card. Check the visible state apart from colour. | W3C [Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) and [Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) |
| M4 Simulation review and documentation | Reopen an editable illustration, derive independent expected frames and record a controlled change. | [NASA verification methods](https://www.nasa.gov/reference/5-3-product-verification/) |

The references support general concepts. The classroom rules and three-zone graphic are original. No real aircraft systems or physical lighting data are represented.

## Portfolio evidence

1. Preserve the Prologue comparison, sampled sequence and written viewer test. C labels the ceiling, W the wall and P the page. Keyboard users can move the preview slider in five-point steps. Text descriptions report the frame without requiring continuous motion.
2. In M4 lesson 3 keep the same closing vector (20, 30, 40) and compare the squared curve with the linear curve. At 50% the Page values are 70 and 60. The allowed range is 58 through 62. Preserve the three endpoint findings and the midpoint finding separately.
3. Save both artwork files with distinct design reasons. Reopen them at a second sample. The linear frame at 25% must give Ceiling 50, Wall 37.5 and Page 70. Change only the closing Page to 45. The endpoint stays within tolerance but the linear midpoint rises to 62.5.
4. Ask a reader to reconstruct the verdict from the settings alone and distinguish parameter agreement from a viewer preference. Record which question still needs human review.

The course-specific `EE205-artwork/1` JSON stores a fixed opening, editable closing vector, curve, sample time and design reason. Predictions and kept runs remain separate. Use the paired text comparison for evidence. The catalogue requires a native aircraft interior lighting scene and design justification. This illustration has no verified exchange with AdigunCabinLighting. Native work and formal review remain outstanding.

## Coordinator integration

Include `ee205.js` in the asset list in `scripts/build-campus.cjs`. Load it before `campus.js` in `proposal/campus.html`. Register these entries in the units map in `proposal/campus.js`.

```js
'EE205-M1':window.EE205M1,
'EE205-M2':window.EE205M2,
'EE205-M3':window.EE205M3,
'EE205-M4':window.EE205M4,
```

## Verification record

Isolated Edge ran source `4119ac7b4b149cfda69176ebd426380e25054b0e` with in-memory registration. The first run exposed an unavailable download function in the artwork editor. After correction all 16 routes passed at 320 × 568 and 1440 × 900. Each run checked 12 text downloads plus two editable files. No missing scripts, browser errors or write requests were observed in the corrected run. Sampled Prologue and Epilogue illustrations were inspected at both widths.

| Module | Input combinations | Preset A | Preset B | Quiz answers, one-based |
| --- | --- | --- | --- | --- |
| M1 | 9,261 | 10 points | 5 points | 2, 1, 3 |
| M2 | 42 | 60 points | 70 points | 3, 2, 1 |
| M3 | 8 | 0 Review | 2 Epilogue | 1, 2, 3 |
| M4 | 18,522 | 3 matches | 4 matches | 2, 3, 1 |

A separate enumeration checked all 27,833 predictions. M4 used endpoint membership and independently solved midpoint inequalities. For the squared curve the midpoint check alone accepts closing Page settings from 0 through 8. None of those also meets the endpoint brief.

Repeat after integration from `#/course/EE205`. Follow all lesson links, try an incorrect prediction and both presets. Verify the two-run comparison rejects duplicate inputs and requires an explanation. Confirm M3 removes the previous SVG on an incomplete request. In M4 use Home and five Right Arrow presses to select 25%. Download two versions with distinct notes, reopen both, require a fresh prediction and compare the first SVG with the restored one. Change a closing value to 23 in a test copy. The viewer must reject it and preserve the current drawing and note. Check whitespace rejection, 0/3 to 3/3 retries, literal note text and feedback invalidation on all four assessments.

Instructor review, full accessibility review and integrated verification are pending.
