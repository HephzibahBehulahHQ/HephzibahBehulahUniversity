# Proposal validation

This checks the review package, not a production LMS or institutional accreditation.

- JavaScript syntax checked with `node --check proposal/app.js`.
- Playwright/Chromium: **31 assertions/checks passed**, no page errors; widths 320, 390, 1280, 1920 and 2048; landing horizontal bounds, fixed Studio bounds, evidence tab, account explanation/Escape, panel toggles, all four interface language choices, theme and course search. Three screenshots generated directly from the tested HTML.
- Additional layout matrix: **24 cases passed** across 320×568, 844×390 and 1280×568, all four interface languages and dark/light themes. German mobile headline overflow found during review and corrected before the final screenshot run.
- Local document and asset links checked by `python scripts/check-links.py`.
- Desktop landing and Studio screenshots visually inspected. Native Simulator capture copied only after its Git blob matched the fetched repository blob (`0453f2ff9af722f20c7f689db75228cc2e1094f4`). Corporate asset provenance is in `proposal/assets/PROVENANCE.json`.
- All 24 product README sources recorded with blob identifiers in `research/readme-evidence.json`. Organisation metadata and approved catalogue snapshots retained. Product functionality is repository-declared; no fresh runtime acceptance of all products is claimed.

## Reproduce

Use Node and install `playwright-core` plus a compatible Chromium in your development environment, then set `NODE_PATH` if required and `PRODUCT_TEST_CHROMIUM` to the browser executable. Run `node scripts/check-prototype.cjs` and `node scripts/check-layouts.cjs` from the repository root. Browser packages are not bundled. The prototype itself requires only a browser and, for easy local document navigation, a static file server.

## Explicit limits

No production authentication, enrolment, student storage, grades, payments, live video or LMS integration has been implemented. Account controls describe the planned policy; they do not simulate a login. Source-language course/policy text remains English, with review needed for translations and assistive-technology use. Automated geometry checks and manual screenshot inspection are not a WCAG conformance audit. No faculty, accreditation, recognition, rights clearance for every resource or guaranteed operational budget is established. Formal authority/naming requirements still need direct review for the chosen legal seat.

No production deployment workflow or root index page is added. Existing CNAME is preserved. Work is offered on a proposal review branch and pull request; no merge or deployment is authorised before owner review.
