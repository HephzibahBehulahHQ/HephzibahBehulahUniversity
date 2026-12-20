# EE101 portfolio · device-only draft and reviewer preview

This standalone classroom asset covers the divider and measurement investigation in the [evidence guide](EE101-COURSE-EVIDENCE.md). It gives a learner or a person at the same device a way to inspect a calculated circuit, an editable project and a measurement report. The guided case checks are teaching prompts. They establish no institutional submission rules, grades or eligibility.

## Resume from saved records

In Member files, choose **Start a portfolio from cloud records** and **Check both cloud records**. This requests two separate reads. Check each displayed revision and trial count. The records can have different save times. If only one exists, the missing slot stays empty. An invalid document or failed request prevents download. Recheck after a change.

On a private device choose **Download portfolio draft**. Notes, readings and predictions are included. Keep personal details out of notes. The file omits member details, revision metadata and calculated results. To reopen it, sign out and choose the downloaded file in the portfolio. Add a matching circuit and your report. A saved draft is separate from academic submission. Opening an existing draft can replace unsaved work, so save that work first.

The optional report comparison keeps one earlier text in memory. Four prompts help you test your explanation against your own circuit and readings. Only the current report goes into the file. The prompts carry no score.

## Verified guest workflow

On 20 December 2026 two signed-out Edge runs of #176 verified the public EE101 portfolio → guest Studio → device file → fresh campus lab journey. Changing R₂ from 4,000 Ω to 3,000 Ω with a 5 V source and 1,000 Ω upper resistor changed the lower drop from 4 V to 3.75 V. Studio reported zero errors and warnings. Both tools returned 1.25 mA and 6.25 mW after the edit. The learner had to predict again before recording the new reading. Account sign-in, cloud storage and assessment are outside this check.

For an explicit external integration check, run `await require('./scripts/check-ee101-studio-return.cjs')(page)` from the repository root with a Playwright page at the built campus. This opens a fresh context and tests the device download fallback.

## Integration checklist

1. Allowlist `ee101-portfolio.js` in the assets in `scripts/build-campus.cjs`. Load the script from `proposal/campus.html` before `campus.js`, using the release's cache version.
2. In `proposal/campus.js` add the route below beside the EE101 assignment branch. After the page HTML is rendered, call the mount function alongside the assignment mount. Leave `#/assignment/EE101` and Member files unchanged.

   ```js
   else if(type==='portfolio'&&id==='EE101')html=EE101Portfolio.layout();
   ```

   ```js
   if(type==='portfolio'&&id==='EE101')EE101Portfolio.mount();
   ```

3. Link to `#/portfolio/EE101` from the course page as **Build a portfolio on this device**. Keep the link separate from the independent assignment and account controls.
4. Run `node scripts/check-ee101-portfolio.cjs`. On an isolated Playwright page at the built campus root, call `await require('./scripts/check-ee101-portfolio.cjs').browser(page)` from the repository root. The browser check changes viewport size and reloads the test page. Exercise the existing assessment and divider checks separately. Verify the downloaded copy in Studio before claiming Studio compatibility.

## Exercise and expected evidence

- In EE101-M2-L3, record both 5 V trials with 1,000 Ω above 2,000 Ω and then 4,000 Ω. Add predictions before calculating and add each reading to evidence. Keep the Module 2 practice file and a native project for either run. The downloadable lab project gives an alternative when Studio is unavailable.
- In EE101-M4-L3, record the 3.32 V and 3.20 V virtual readings. Import the Module 4 JSON as the measurement record. The draft keeps the original prediction for each trial, the Module 2 notes and the meter note.
- Explain the observed and calculated results, their sources and the limits of the model. The personal report can be edited on the page. Download a new draft after editing. Downloaded files remain on the device after leaving the page.
- Reviewers should reproduce 10/3 V and 4 V across the lower resistor with currents 5/3 mA and 1 mA. The 3.32 V interval includes 10/3 V and the 3.20 V interval excludes it. The preview recalculates from inputs and labels matching project trials. Presence of text is the only report check. A human must assess the reasoning, measurements and attribution.

## File contract and boundaries

`EE101-portfolio-v1.json` contains `activity` equal to `EE101-portfolio-v1`, `divider`, `project`, `meter` and a `report` string up to 3,200 characters. Null evidence slots allow partial saves. Download activates after the first file or report entry. A complete guided preview expects both specified divider trials, a corresponding native circuit, both meter readings and a nonblank report. To replace two incompatible inputs, remove one first. A failed or cancelled import leaves the existing work intact.

The draft stores validated inputs and notes, omitting cached calculations. The project is a reconstructed editable copy using the known lab schema and wiring. It receives fresh metadata and an identifier on import, including reopen. It carries the original component positions and values, omitting project history and extra data. Keep the original file for provenance. A matching circuit proves neither a Studio run nor authorship. Imported notes and free text remain readable in the local JSON.

There is no automatic browser storage, upload, sign-in or staff decision. The file is outside the private `EE101-load-v1` five-point receipt path. A future private workflow needs separate approved collection, retention, access, revision and review provisions. Keep enrolment and issuance closed.
