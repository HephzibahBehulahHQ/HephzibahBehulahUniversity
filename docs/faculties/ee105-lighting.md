# EE105 · Lighting and Colour Foundations

## Teaching plan

Use one fictional cabin row throughout four six-hour blocks. Each block contains lesson notes, a worked example, an editable comparison and a three-question self-check with written transfer. Allow time to reconstruct the workings, test counterexamples and revise the design brief. The numeric checks show their assumptions. The written response is required for comparison and remains ungraded.

| Block | Evidence to bring forward | Teaching reference |
| --- | --- | --- |
| M1 | Label the receiving plane and distinguish incident flux, area mean and judgement. Two unequal patches receiving 6 and 42 lm across 0.40 m² together give 120 lx. | CIE [illuminance](https://cie.co.at/eilvterm/17-21-060) and [spatial brightness](https://www.cie.co.at/eilvterm/17-22-060) |
| M2 | Keep two equal-lux channel mixes. Describe what additional colour measurements would be necessary. Channel coefficients and additivity belong to this fictional model. | CIE [correlated colour temperature](https://www.cie.co.at/eilvterm/17-23-068) and US DOE [colour-tunable products](https://www.energy.gov/cmei/ssl/understanding-led-color-tunable-products) |
| M3 | Compare minimum and mean over equal-area samples. A perfectly uniform 30 lx row still misses an invented 80 lx minimum. | CIE [illuminance uniformity](https://cie.co.at/eilvterm/17-29-160) |
| M4 | Give a scene name in text and test keyboard operation. Apply the 4.5 to 1 ordinary screen-text comparison only to the supplied relative luminances. | W3C [Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) and [Contrast Minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) |

Use the eight optional text downloads to support a design justification. They carry no credit and do not replace the native scene. The learner should distinguish a verified editable project from a text sketch with outstanding checks. This course makes no aircraft qualification or operational claims.

## Campus integration for the coordinator

Add `ee105.js` to the static asset list in `scripts/build-campus.cjs`. In `proposal/campus.html` load it before `campus.js`. Register these entries in the units map in `proposal/campus.js`.

```js
'EE105-M1':window.EE105M1,
'EE105-M2':window.EE105M2,
'EE105-M3':window.EE105M3,
'EE105-M4':window.EE105M4,
```

## Repeat the browser checks

The isolated Edge preview used the campus at `fdbd31020f64547374c98a1e98b250d116ee0e47`, with the lesson script and registration added in memory. All 16 routes passed at 320 × 568 and 1440 × 900. Each run checked eight text downloads, page width, browser errors and attempted writes. External browser requests were blocked. No live campus or account was exercised.

1. Open `#/course/EE105`. Confirm four entries and follow the lesson links through each next module.
2. On each third lesson enter 999, read the correction and load both cases. Changing a case must clear stale feedback and prediction. Expect 90 and 45 lx, 90 and 90 lx, 0.75 and 0.9, then 6 and 4.49. Save each second result and verify the lesson ID and calculation in the text file.
3. In M3 set every sample to zero and enter 0. Expect an undefined ratio. In M4 use End on the scene selector to show Rest. Check that 0.399 against 0.05 falls below the threshold and that 0.400 against 0.05 meets it.
4. On each fourth lesson submit a whitespace-only note and confirm validation. Submit three incorrect choices with literal markup as the note. Expect 0/3 and review explanations. Retry with the one-based choices below. Expect 3/3, a separate comparison and an export preserving the note literally. Edit the note and confirm the old result disappears.

| Block | Question 1 | Question 2 | Question 3 |
| --- | --- | --- | --- |
| M1 | 2 | 1 | 3 |
| M2 | 3 | 2 | 1 |
| M3 | 1 | 2 | 3 |
| M4 | 2 | 3 | 1 |

Pending checks include instructor review, native portfolio verification and a full accessibility review of the integrated build.
