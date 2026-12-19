# Proposal validation

## Integrated campus extension

The new campus has **366 passing automated checks** in `scripts/check-campus.cjs`: five faculties,25departments,50course designs,200modules and800unique lesson briefs; prerequisites, workload sums and rubric totals; faculty/department/course/module navigation; catalogue search and combined filters/empty state; actual5Vdivider arithmetic and changed-resistance result; explained formative feedback; account-policy dialog/Escape; dashboard/library/research/support; and72geometry cases across320/390/844/1440widths and dark/light themes. No page errors or failed local requests. Exact result: [campus-validation.json](campus-validation.json).

The original prototype was independently rerun:31checks and24language/theme/layout cases passed. Existing assertions were preserved; the scripts now accept `PROPOSAL_BASE_URL` to run against a normal local HTTP server when browser policy blocks `file://`. No browser security flags or TLS bypass were used.

Six new screenshots are captured from the actual new HTML: entrance, faculty, course, lesson, dashboard and mobile. The entrance, lesson and mobile captures were visually inspected; no fabricated screenshot is used. All assets/scripts are locally owned, with the original corporate-image provenance retained. Browser packages are not bundled.

Reproduce the new checks: serve the repository on4511, set `NODE_PATH` to an installed playwright-core location, and run `node scripts/check-campus.cjs`. Override `CAMPUS_BASE_URL` or `PRODUCT_TEST_CHROMIUM` if needed. Rebuild catalogue and curriculum map with `python3 curriculum/build_catalogue.py`; the builder compiles authored course/module topics into lesson-production briefs, not finished teaching content.

The new campus is English-only. It does not collect credentials, enrol students, persist progress, produce lecture videos, issue grades or claim accreditation. The sample calculation and feedback are real browser interactions but are not a full native circuit simulator or an assessed learning record. Two-user backend privacy, LMS integration, email and full accessibility conformance remain future implementation acceptance checks.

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
