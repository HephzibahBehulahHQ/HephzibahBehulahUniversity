## Expanded production catalogue · 24 December 2026

The campus Courses page and faculty pages now expose the README production hierarchy of 5 faculties, 50 departments, 100 courses, 400 subjects and 5,000 proposed video briefs. Existing self-study courses and published lesson links remain separate and available from matching course pages. Proposed videos have no watch link until published.

Run python scripts/build-production-catalogue.py and node scripts/check-production-catalogue.cjs to reproduce and verify the catalogue. The checks cover unique IDs, all detail routes, filtering and static build assets. Verify the merged Cloudflare deployment at /#/catalogue and /#/faculties.

## 24 December 2026 · YouTube queue release

Five previously prepared lessons were published to University HQ with English captions. The IDs and public links are recorded in work/hbu-upload/publication-log.json and mapped in proposal/campus.js. The batch covers Elektroniker (2), AI (1), Trading (1) and Politics (1). Evangelist remains outstanding for today's five-per-faculty request.

YouTube Studio confirmed Public status. Signed-out playback, faculty playlist ordering and public campus deployment remain to be verified. No new narrated films were generated because the required audio-generation plugin was unavailable. The 25-new-film request remains open. Preserve existing published videos and apply the reference and narration gates to future films.

# University handoff

## codex/hbu-localized-catalogue · Course directory and study navigation

The owner authorised remote University edits, merges and deployment while leaving AdigunBible untouched. The shared Gate dictionary includes the translated course and department names, module titles, portfolio requirements, programme navigation, research prompts, library cards and film controls. Keep the 199 unique module names for 200 entries in docs/locales aligned with gate.js. TR201 and TR204 share Scenario evaluation. Maintain English and translated search and stable course IDs.

Run node scripts/check-campus-translations.cjs and node scripts/check-campus-languages.cjs against the preview and live entrances with Playwright Core, PRODUCT_TEST_CHROMIUM and CAMPUS_BASE_URL. Subject text, quizzes, account services, narration and some activity controls still include English. Native language review remains open.

The public EE101 guest Studio round trip and parallel exercise passed in isolated Edge sessions. A 3,000 Ω lower resistor gave 3.75 V, 1.25 mA and 6.25 mW on both surfaces. All three parallel mismatch cases were rejected. Progress and certificate checks used synthetic responses only. Begin the certificate check at /hbu#/faculties where the footer is visible. No new grades, credentials or uploads.


## codex/hbu-language-menu · Campus navigation

The owner places the native four-language selector beside theme from /hbu onward. Keep the public first gate clear. HBU reuses hbu.gate.language, with the en, de, yo and pcm allowlist used by AdigunSimulator and AdigunSPs. Never change quoted editions, identifiers, answers, lesson content or media by automated replacement.

Run node scripts/check-campus-languages.cjs with Playwright Core, PRODUCT_TEST_CHROMIUM and CAMPUS_BASE_URL. The integrated browser preview passed 1,080 curriculum routes, eight utility routes, four locales at five sizes, keyboard, reload, filter and unsaved note preservation. Reviewed desktop and phone headers and the light catalogue. Confirm on the public deployment. The checks cover selector presence and common navigation, not full translation. Specialist teaching, narration and some service and activity text remain English. Native language review is pending.


## codex/hbu-design-paths · Design and source evaluation

Check Pages run 50688160550 for #271 before publishing this group. This branch integrates TR205 (#270), EV205 (#272), EE205 (#273) and AI204. Use node scripts/check-design-paths.cjs with Node 26, Playwright Core, PRODUCT_TEST_CHROMIUM and CAMPUS_BASE_URL. Verify all 64 routes and 122 museum scenarios and recount public paths.

The museum traces are fixed fictional data. Keep model version boundaries explicit. EE205 uses editable classroom illustrations. The separate native cabin design portfolio, language review, subject review and assistive technology checks remain open. No formal grades, credentials, channel uploads or account changes.


## codex/hbu-evaluation-paths · Assessing evidence in four settings

#265 passed live on Pages run 50687155105 at 320 and 1440 pixels. Both entrances served that version. The live catalogue had 39 four-module paths. This increment connects TR204 (#266), EE204 (#267), EV204 (#268) and AI203. #269 restores paragraph breaks in EE203 comparison exports.

Run node scripts/check-evaluation-paths.cjs using Node 26, Playwright Core, PRODUCT_TEST_CHROMIUM and CAMPUS_BASE_URL. Verify the 64 routes, 323 experiment settings, downloads and EE203 comparison paragraphs. Recount live paths after deployment. Independent subject and accessibility reviews remain open. No channel, enrolment or credential changes.

AI203 uses invented frozen predictions. It reproduces evaluation only. Keep the audit separate from development. Learners can inspect and export a self-contained CommonJS experiment without sending personal data.

## codex/hbu-investigation-paths · Investigation and evidence

#260 passed live at both widths on Pages run 50685908403. This release connects #261 EE203, #262 TR203, #263 AI202 and #264 EV203. Run node scripts/check-investigation-paths.cjs with Node 26, Playwright Core, PRODUCT_TEST_CHROMIUM and CAMPUS_BASE_URL. Check all 64 routes and 343 SQLite results. Confirm both public entries and count open paths after deployment.

Self-study only. The control animation is a virtual exercise. AI202 uses fictional records and a separate independent audit scenario. Keep exports local. Academic and accessibility review, narrated films, formal assessment and credential issuance remain separate. No YouTube uploads in this batch.


## codex/hbu-applied-paths · Three additional self-study courses

#251 is live on Pages run 50681946131. All 64 routes passed at both widths. The next group joins #256 EE202, #257 TR201 and #258 EV202. Check all 48 routes with node scripts/check-applied-paths.cjs using CAMPUS_BASE_URL and PRODUCT_TEST_CHROMIUM. Run again against Pages and check the 50 catalogue cards. Expect 35 self-study paths. Keep EE202 exercise JSON separate from EE101 divider files. Native CAD compatibility is unverified. The optional TR201 document workshop leaves copying and saving under learner control. Keep the text alternative. Academic, rights and accessibility review remain open.

Film review #259 tracks five new narrated cuts and the source dependencies. The release remains unpublished. Do not copy the master files into the student build or upload to YouTube.


## codex/hbu-evidence-paths · AI104, EE104, TR104 and PO205

The preceding #245 release passed live on Pages run 50680784752. This increment connects 16 modules through campus.html, campus.js and the build asset list. The four scripts stay independent. The catalogue shows a self-study start only when all four modules are present. Check both campus entries, then compare the catalogue and course links.

Run node scripts/check-evidence-paths.cjs with playwright-core available, PRODUCT_TEST_CHROMIUM pointing at Chromium and CAMPUS_BASE_URL set to a served campus root. It checks all 64 lesson routes at 320 and 1440 pixels, module links, portfolios and the eight AI104 forms including text downloads and retries. The other three courses include teaching notes in docs/faculties. Check the Pages run for the release commit and repeat on the live site.

AI104 uses a fictional April timetable. In module 3 the four decisions are supported answer, bad answer, justified refusal and unnecessary refusal. Coverage is 2/4 and grounded precision is 1/2. Keep the student score distinct from the example system score. Review the transfer tasks and keyboard feedback with instructors and learners before formal use. No personal records are requested. Subject, accessibility and rights sign-off remain open. No new films, graded records, enrolment or certificate issuance in this release.


## codex/hbu-four-course-paths · Four self-study paths

#241 AI102 passed live at both widths, including all five SQL results against SQLite on run 50680320271. #242 EV201, #243 EE105 and #244 TR105 add modules and faculty notes. The integration connects all 12 new module IDs, static assets and course paths through proposal/campus.js, proposal/campus.html and scripts/build-campus.cjs. TR105 uses the same direct guest Studio workflow as TR103. A desktop guest round trip preserved fictional dispatch text and bold formatting, then allowed a revision. The plain-text alternative is complete. Native mobile DOCX editing remains unverified.

Run scripts/check-four-courses.cjs with CAMPUS_BASE_URL and PRODUCT_TEST_CHROMIUM. In the branch all 64 pages passed route, width, assessment control, next module and final portfolio checks at 320 and 1440 pixels. Repeat on Pages. See docs/faculties/ee105-lighting.md, tr105-communication.md and ev201-passage-study.md for individual practice and retry checks. The teaching is independent study. Full academic and accessibility review, native lighting portfolio verification, approved films and any credit remain separate and pending. No new YouTube uploads.

## codex/hbu-ai102-repair-data · Data Literacy and SQL

[AI102](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/course/AI102) · proposal/ai102.js, campus.js, campus.html and scripts/build-campus.cjs. All four modules use the same fictional repair desk export. Reconcile the retry and missing time before comparing joins. The five read-only query downloads contain their own six cleaned tickets and two directory rows. The browser uses fixed calculations. It does not execute user SQL. Save private investigation notes and assessment results before leaving.

Run scripts/check-ai102.cjs with Node 26, playwright-core, PRODUCT_TEST_CHROMIUM and CAMPUS_BASE_URL. Branch checks at 320 and 1440 covered 16 lessons, 15 analysis choices, four self-checks with wrong and right answers, retries, downloads and row-for-row comparison of five queries with in-memory SQLite. Confirm on Pages after deployment. No course credit, recorded lectures or instructor review claimed. Subject review and accessible media production remain open.

#240 passed the deployed film library and classroom link checks at both widths on Pages run 50679460259.

## codex/hbu-faculty-film-library · Five collections

[Video library](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/films) · proposal/cinema.js, campus.js, pilot.css and campus.html. Each faculty links to #/films/{faculty ID}. Open a module, lesson, in-page scene or the existing faculty playlist. Both Evangelist films now appear together. The original six-film frame map stays in the all-films view. Preserve its image coordinates and original order. No YouTube changes or unreleased films.

Run scripts/check-classroom-links.cjs against the campus root. The branch passed 320 and 1440 widths, five collections, ten watch and module links, 160 scene controls, keyboard scene playback for each faculty, return navigation, English caption references and duration checks. Check the deployed a168d6d assets with the same script. These checks cover campus links, not remote YouTube availability. #239 passed the live client test with synthetic certificate responses after Pages run 50678907896.

## codex/hbu-verification-record · EE101 file check

[Check an EE101 record](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/verify) · proposal/account.js, proposal/campus.html, docs/EE101-CERTIFICATES.md and scripts/check-certificates.cjs. The public checker reads an existing verification text record locally. Use this code copies the code to the manual field. Check status requests current status. No name or grade is included. No issuance, policy change, account or real credential was used.

Run the certificate browser test described in the certificate guide. Branch Edge checks passed the exact synthetic member download, CRLF reopening, manual code, reset, invalid files, held, revoked, unknown and unavailable responses. Check the live 4c71f62 client using synthetic responses after deployment. Independent human recipient review remains open. #238 sensor drafts passed live download, reload, preview and restore checks after Pages run 50678493902.

## codex/hbu-resume-sensor · EE101 sensor practice

[Why did the voltage drop?](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/practice/EE101) · proposal/sensor.js, proposal/campus.html and scripts/check-sensor-draft.cjs. A learner can save unfinished answers and an optional explanation to EE101-sensor-draft.json. Select the file, check the answer count and confirm replacement. Recheck to regenerate feedback. The text report remains separate. No automatic server save, credit, import into an account or assignment.

In a Playwright Chromium page on the sensor exercise, call require('./scripts/check-sensor-draft.cjs')(page) and await it. Use a fresh guest context with downloads enabled. Branch checks passed at 320 and 1440 pixels including draft download, reload, invalid files, cancel, keyboard focus, edits, reset, score invalidation and recheck. Existing report and navigation checks passed. Repeat with the deployed 9c97b6c script. #237 already passed the live Trading workshop checks at both widths after Pages run 50678105110.

## codex/hbu-tr103-document-workshop · TR103-M4-L4

[Trading decision brief](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/TR103/TR103-M4-L4) · proposal/tr103-assumptions.js and proposal/campus.html. Write a fictional delivery plan, select nine shops and €5 per shop, download the text draft and confirm a €3 loss. Either revise a copy in a text editor or use AdigunFreeDocEditor in a new tab. Direct guest Studio → New → Blank Docs → File → Export DOCX → Open in a fresh tab retained fictional text and bold formatting and allowed edits. Save before the guest timer expires. The campus link sends no answers. No document upload or automatic account connection.

At 320 and 1440 pixels the branch passed keyboard opening, blank draft focus, draft and evidence download, 5/5 with and without a revision, invalidation after editing, retry and reload clearing. Lesson 3 retains the original practice. After deployment repeat checks with the live 3097eef script. Human grading and film release are separate.

## codex/hbu-video-desk · 20 December 2026

[Upload queue and checksums](video/2026-12-21.md) · All 16 archived files matched local originals by SHA-256. Only the welcome v2 has owner approval. Leave YouTube unchanged until resumed. See production/welcome/README.md. MASTER-GOAL and UNIVERSITY-DATABASE now reflect the two-member test below. Campus HTML selects the tested #230 sensor explanation and #231 optional reading exercise. Verify both after deployment.

## Hosted checklist check and interactive transcripts · 20 December 2026

Two consenting active test members completed email sign-in sequentially on the #225 campus in the same tab. A saved only EE101-M1-L1, reloaded and signed out. B initially had no progress and saved only EE101-M1-L2. Reload preserved only that selection. Both summaries showed one studied lesson, no certificate and restricted assignment access. Sign-out restored an empty guest view. A restricted aggregate confirmed two distinct records with the expected selections at revision 1 and zero enrolments. The two test marks remain. This checks ordinary sign-in, save, reload and switching. It does not cover simultaneous sessions, every authorisation policy, enrolled work or award issuance. Keep all personal details and codes out of this repository.

#226 opens the checklist from a member summary with a fresh read. Its direct shortcut passed synthetic testing separately. #227 extends the bakery fee exercise to unequal payments. #228 asks readers to compare Luke 10:28 and 37. Both lesson suites passed at two widths.

Use verifyTranscriptNavigation(page, base, lessons) from scripts/check-transcript-navigation.cjs with lessons from check-classroom-links.cjs. The preview verified all 16 labels on each lesson and the welcome film at 320 and 1440 px, with 66 keyboard jumps to paused video. The welcome timeline differs from the lessons. No media or account settings were changed.

## PO105 · public claims · 20 December 2026

#223 brings the count and share decision to the first notebook. May 36/60 and June 45/90 imply 25% growth in the count and a decline of ten percentage points in the share. The rota's effect is not established by those two observations. Preview passed the four lessons, retries and unchanged notebook export at 320 and 1440 px. Use scripts/check-public-claims.cjs. The six-minute companion film remains private until its reviews are complete.

## Assignment revision and trailer · 20 December 2026

#222 fixes the latest receipt's View feedback and appeals action. A preview element previously hid the function opening the review. The learner can download answers and reasoning from that exact attempt as a private editable draft. The review and appeal history stay separate. Use scripts/check-ee101-editable-attempt.cjs with synthetic replies for the older attempt, staff exclusion, appeal guard, reopening and unchanged original. The preview and 33 member checks passed. No backend or academic policy changes.

Pages run 50673685761 verified the #220 student release. The EE101 summary and switch tests used simulated replies on production assets. The new M3 predictions passed with the existing draft and calculations. See production/welcome for the revised, private trailer. No film files ship with this change.

## Keyboard recovery and member feedback · 20 December 2026

#218 places loading status and retry controls at the start of the summary and returns the focused control to view. Test at 320 × 568. With real account requests blocked, the preview passed delayed responses, keyboard focus after retry, timeout and reconnect, 33 member checks and a switch between two synthetic accounts. Screen reader speech and hosted member switching remain unverified.

#219 adds an ungraded prediction before the two loaded-divider trials. Distinguish adding a parallel path from raising the resistance of that path. The preview passed hints, retry, keyboard controls and unchanged draft recovery.

Pages 50673091957 served #217. Live portfolio checks passed opening, report preservation, keyboard preview, reload, downloads, invalid records and the new M3 link in a separate tab. Use the 2 kΩ trial to interpret both meter readings even if the editable file is set to 4 kΩ.

## Portfolio file guidance and account switching · 20 December 2026

Pages 50672770034 served #213. Live checks passed the four EV104 M2 lessons, optional parallel lab on phones and desktops, the guest Studio round trip and rejection of three unrelated models. Member checks on the live frontend used intercepted responses. The summary, 33 member checks and study-plan recovery passed. The #215 test verified a delayed response from A did not overwrite B after sign-out and refresh. Run scripts/check-ee101-member-switch.cjs in a disposable context. Hosted verification still requires independent consenting test members.

#214 explains why the optional M3 files stay separate. The portfolio browser test checks both M3 formats preserve the current work and a 4 kΩ project retains the 10/3 V reference for meter comparisons.

## EE101 parallel lab, member summary and EV104 · 20 December 2026

#210 connects EV104-M2-L1 predictions to the Lesson 4 service proposal. The 320 and 1440 px checks include the return to Lesson 2 and a downloadable comparison.

#211 adds a read-only progress summary under Member files. Study marks, receipt, released feedback and award status load independently after membership is checked. No enrolment, grade, issuance or account configuration changes. Run scripts/check-ee101-progress-summary.cjs on an isolated fresh page with synthetic responses. The summary, 33 member checks and study plan passed with live account requests blocked. Hosted two-member verification remains open.

#212 adds an optional lab on EE101-M3-L3 and a course link. Run verifyParallel(page, base) from scripts/check-ee101-parallel.cjs. For a live, anonymous product check, run verifyParallelStudio(page, base) on a fresh browser page. The second test now keeps an open instruction panel visible when both checks share a page. Edge preview passed hand calculations, draft replacement and native AdigunSimulator save, reopen and comparison. R3 at 2 kΩ gave 0.003 A and 0.015 W after reopening. Three altered models were rejected. No M2 import rules changed.

YouTube Studio showed 10 public Shorts and no standard videos on 20 December. Keep the standalone trailer out of all faculty playlists. Check for an existing upload again before staging.

## Verified campus release #208 · 20 December 2026

Pages run 50671785443 succeeded for gh-pages 55b4b92bd0e89858aa6abcfd399516a18d702ba9. Both / and /hbu/ served b0654de, cbe98e2, 9381e98 and c09208b. The four checks below passed on the published routes. The five /hbu menu choices each selected exactly one matching gold link.

Run node scripts/check-film-playback.cjs with CAMPUS_BASE_URL set to the deployed origin and PRODUCT_TEST_CHROMIUM set to the browser executable. The exported check started muted playback and parsed the English tracks on all ten live lesson pages. Each had a 128-second duration and 16 non-empty, ordered cues within the runtime. This checks startup and cue structure. Full audio, synchronization and academic review require separate evidence. Signed-out YouTube counts refer to the playlist and Shorts listings, independent of the campus players.

## Classroom links and module feedback · 20 December 2026

#204 pairs each of the ten classroom watch links with its faculty playlist. Signed-out YouTube Shorts and the ordered playlists yielded the same ten IDs (5 Electrical, 1 Trading, 1 AI, 2 Evangelist, 1 Politics). The channel summary said eight. Recheck individual IDs before considering another upload.

#205 adds a dated fictional stall ledger and price index to TR101 M4. #206 keeps checked EE101 responses and optional correction notes in the tab until refresh, with a learner-controlled text download. #207 asks AI103 learners to compare warning reliability with accuracy after sellouts become less common. The AI checks passed four lessons and 63 cost comparisons per width at two widths. Include scripts/check-ai-evaluation.cjs in deployment verification. No change to member records or academic credit. Before release, Edge passed the ten pairs, four Trading lessons at two widths, four Electrical assessments, eight feedback downloads and the workshop. Repeat scripts/check-classroom-links.cjs, check-tr101-indicators.cjs and check-course.cjs against the published assets.

Film review notes now include the coordinator's timestamped comparisons. Keep the two films private pending the remaining approvals.

## EE101 device drafts and report revision

#202 adds unscored report revision. On the same fresh campus page run scripts/check-ee101-portfolio-journey.cjs then scripts/check-ee101-report-revision.cjs. Run scripts/check-ee101-collect.cjs separately with synthetic responses and all live account requests blocked. Candidate checks covered both records, partial, missing, invalid and unavailable records, closing during a delayed read, membership expiry, sign-out and manual file selection. The hosted member journey remains untested. No new database or cloud write operation is part of this release.

The #201 deployment passed the live EV104-M4 journey at both widths. See the [Politics record](faculties/po105-public-claims-film.md) for the latest offline review.


## EE101 receipt tests and EV104 assessment

- #194 and #198 merged as an inactive design only. Read [device export checks](EE101-PORTFOLIO-REVIEW-TESTS.md) for the disposable PostgreSQL results. No Supabase migration, new submission route or change in admissions or certificate availability.
- #196 and #197 passed the live EV104-M2 paired-access exercise at two widths with actual text downloads. #199 adds a second handover after visitor and provider feedback to EV104-M4-L4. Run scripts/check-referral-study.cjs against the public campus after deployment.
- #200 replaces the Politics audio review file. Use the [new master and captions](faculties/po105-public-claims-film.md) for review. The previous full listen predates three new takes. Neither this film nor the study hall film is published.


## Five-faculty campus release · 20 December 2026

Latest student deployment c50b4ef53ad11ce23c97b9922f09a693f4540f74. Pages build and deployment jobs succeeded. Test with scripts/check-ee101-portfolio-journey.cjs, check-ai-evaluation.cjs, check-tr103-assumptions.cjs, check-needs-study.cjs, check-public-claims.cjs, check-study-plan.cjs and check-member.cjs. Use an isolated browser and synthetic member responses only.

- #178–179 restored both lab records from a device portfolio. Nine downloads and the third divider trial survived reopening at 320 and 1440 px.
- #181–185 and #188 delivered AI103 cost comparison and assessment and TR103 support cost sensitivity. Verified 63 AI comparisons per width, both lesson sequences, keyboard controls, retries and downloads on the public site.
- #186–187 and #190 delivered EV104 arrival timing and PO105 notebook exercises. Both four-lesson flows and actual private downloads passed on the live site.
- #189 and #191 connect the completed checklist to a separate device portfolio. The public scripts passed the guest suite and 33 intercepted calls with synthetic membership. No real student sign-in was tested. The #194 design has since passed disposable SQL checks. Do not apply it to the shared service without validation.
- [EV104](faculties/ev104-study-hall-film.md) and [PO105](faculties/po105-public-claims-film.md) have private narrated review files, captions, transcripts and covers. Complete the recorded checks before any paired publication. The 10 existing public lessons remain unchanged.

## Newsroom production review · codex/hbu-newsroom-review

On a separate secure production origin serve proposal/newsroom.html with its sibling sources and artwork. Inspect each scene with the selector, then generate the synthetic teacher voice (Kokoro af_heart). Check all spoken numbers and names, especially Tola and Rowan Hall. If a cue runs long the generator tries 1.04 and 1.08 speed. If still long, revise the script and retime it. No samples are cut. Take peaks above 0.85 are attenuated before mixing. Pause and resume within the current page. Rendering is enabled only after validation. The output is for review. Keep it outside the student build. Use the existing [film release gates](ANIMATED-VIDEO-STYLE.md).

#171 passed source checks, 72 actual canvas samples, 66 timed cues, six silent pauses, branding and a 10,800-frame visual render. #174 corrected the animation. See the [six-minute narrated export and outstanding reviews](faculties/po105-public-claims-film.md). Keep this private until the release checks pass. To repeat the UI checks use the exported function in scripts/check-newsroom.cjs with an isolated Playwright page and the newsroom URL. The speech fixture checks stop, resume, peak handling and long-line retry. It cannot certify audio quality. #193 supersedes the first #175 renderer with the revised voice script and reset animation.

Pages 50665064129 served EV104 listening and the five-download EE101 portfolio journey at the regular campus URL. An independent signed-out product check opened the reconstructed divider copy in Studio and found 1 mA, 4 V on R₂ and 5 mW. On 20 December 2026 two signed-out Edge runs of #176 verified the public EE101 portfolio → guest Studio → device file → fresh campus lab journey. Changing R₂ from 4,000 Ω to 3,000 Ω with a 5 V source and 1,000 Ω upper resistor changed the lower drop from 4 V to 3.75 V. Studio reported zero errors and warnings. Both tools returned 1.25 mA and 6.25 mW after the edit. The learner had to predict again before recording the new reading. Account sign-in, cloud storage and assessment are outside this check.
## Listening practice · codex/hbu-listening-and-lab-journey

Pages 50664590693 published #167. On the regular public course URL, EE101 passed keyboard preview, invalid input recovery, portfolio download and reopen at 320 and 1440 px. #168 follows two live labs from the portfolio. Run verifyPortfolioJourney in scripts/check-ee101-portfolio-journey.cjs with an isolated Playwright page at the built campus. Two divider trials, two meter trials, five downloads, return to the campus lab and changing R₂ in the copy passed at 320 px. This check covers the University lab. Verify the separate product independently.

#169 updates proposal/listening.js. EV104-M1-L3 presents Sam’s correction before choices and records the learner’s optional response. The four lessons, keyboard, validation, feedback, retries and text evidence passed in an integrated browser preview at 320 and 1440 px with scripts/check-listening.cjs. Repeat on production. No film or grading change.
## EE101 portfolio · codex/hbu-portfolio-route

[Build a portfolio on this device](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/portfolio/EE101) brings together divider trials, a matching editable circuit, meter readings and a written report. Save a draft before leaving. The reviewer preview recalculates results. No account submission, grading or certificate issuance. See [the file contract](EE101-PORTFOLIO.md).

#164 integrates via campus.js, campus.html and scripts/build-campus.cjs. The isolated browser preview passed keyboard review, download, reload, invalid file handling and reopening at 320 and 1440 px. The deployed guest workflow was subsequently verified in #176. Pages 50664191496 served the corrected EE101 and EV101 scripts and both browser suites passed. #165 remains a production script only.
## Classroom references and cache correction · codex/hbu-official-classroom

Pages 50663666849 published #162. PO105 passed the four live browser checks and 368 paths at 320 and 1440 px. Two scripts still returned the previous release for their initial query strings. The alternate release=e74d389 responses contained the new reflection and rewrite. Refresh both entry points. Never request a future version of an existing asset on production during a preview. Intercept it in the browser or use an isolated origin. Check public response content after deployment.

#163 checks EV101-M3-L1. All 16 loaded English cues matched the campus transcript through 02:08. The separate YouTube player was outside that test. Use scripts/check-classroom-docs.cjs before preparing media. AGENTS.md and faculty links now use the same institutional destinations as docs/YOUTUBE-PUBLISHING.md. Do not recover obsolete channel links from historical handoffs.
## Course integration · codex/hbu-evidence-and-public-claims

Pages 50662832032 published #161. The deployed checklist and AI checks passed with simulated account responses. No live sign-in was attempted.

This release registers #147, #152, #156 and #158 in proposal/campus.js, the HTML entry and scripts/build-campus.cjs. PO105 uses legal-sources.js, rights.js, transparency.js and public-claims.js. The first three have supplementary source links. In this environment Parliament, OHCHR and ICO returned browser challenges. The Acts, commencement regulation, [UN Yearbook pp. 20–21](https://legal.un.org/unjuridicalyearbook/pdfs/english/by_volume/1966/chpIV.pdf#page=20) and OSR document opened. Include both UN paths in downloads. Keep legal and academic review pending.

#159 adds EV101-M4-L3 rewrite drafts and #160 an ungraded EE101-M1 reflection. Version ev-fourth.js and module-study.js with both campus entry points. Playwright previews passed the four PO105 scripts at 320 and 1440 px, 368 lesson routes at both widths in check-faculty-paths.cjs, check-ev-fourth.cjs and check-course.cjs including feedback downloads. Catalogue counts 5 faculties, 25 departments, 50 courses, 200 modules and 800 distinct lesson IDs. Repeat on Pages. Next test the standalone EE101 portfolio before any real submission. No enrolment, credit, new films or certificate issuance in this release.

## EE101 checklist recovery and AI103 evidence · codex/hbu-checklist-and-first-calls

EE101 students can import their downloaded checklist in My study progress, preview new lessons and keep existing marks. Add lessons changes the selection locally. Save progress submits the selection. AI103-M4-L3 records the initial predictions separately from practice after the answers appear. Neither exercise awards credit.

#155 and #157 change proposal/ai-evaluation.js, account.js and study-plan.js. Release all three with both versioned campus entry points. Playwright ran scripts/check-member.cjs with simulated account responses (cancel, offline, conflict, save, resume and stale reads), scripts/check-study-plan.cjs and scripts/check-ai-evaluation.cjs at phone and desktop sizes. The AI check now expects UniversityHQ in the Library. Repeat after Pages publishes. Real member round-trip, academic review and certificate issuance remain pending.

## Public classroom checks · codex/hbu-public-faculties

Pages 50658617478 published #153. Desktop and phone checks restored two readings and a note across the EE101 workshop tabs. The TR102-M1 ledger and both downloads passed. The University Home now displays five faculty playlists in catalogue order. Signed-out checks matched all ten public lesson IDs. Use scripts/check-public-faculties.cjs alongside scripts/check-classroom-links.cjs as described in docs/YOUTUBE-PUBLISHING.md. Missing, reversed, duplicated and substituted records failed comparison as expected. Keep owner-only access and never use a personal channel for releases. Check later films and uncoded items separately.

## Workshop and ledger · codex/hbu-workshop-ledger

[Pages 50657997752](https://github.com/HephzibahBehulahHQ/HephzibahBehulahUniversity/actions/runs/50657997752) deployed #149. Confirmed 23 self-study courses out of 50. Live PO204 module tests and all 352 lesson routes outside EE101 passed at 320 and 1440 pixels. The divider return and refund timing checks also passed.

#150 corrects the instructions for moving private evidence between tabs. #151 extends transfer timing in TR102-M1. Check scripts/check-budget.cjs at the public root. At #/workshop/EE101, open the University lab, record 2 kΩ and 4 kΩ trials, add an interpretation and download EE101-M2-practice.json. Open the saved file in the original workshop tab and check both readings and the note. Candidate Edge checks passed at 320 and 1440 including the lab-only alternative. No external Studio changes. Academic review and matching film coverage remain open.

## Classroom cache and learner evidence · codex/hbu-evidence-return

Pages run 50655978381 succeeded but the public catalogue still showed 22 paths. The edge cached an earlier campus.js at v=145. The release=72f63cfc URL returned the current PO204 mapping. Do not fetch a future production asset URL during a test. Substitute test assets directly or use a separate preview hostname.

#148 preserves a calculated divider reading during simulator return. #146 adds a refund timing exercise. Node verified divider cancellation, discarding, keeping, limits, invalid wiring, late edits and evidence reopen. Browser checks at 320 and 1440 covered exporting the native project, cancelling import and keeping the pending reading on import. The TR102-M4 browser suite passed at both widths. Recheck both exercises, the catalogue count and the four PO204 module suites after release. Academic review and new film coverage remain pending.

## Peace, Development and Global Governance · codex/hbu-po204-study

[Pages 50655369176](https://github.com/HephzibahBehulahHQ/HephzibahBehulahUniversity/actions/runs/50655369176) deployed #144. Live EE101 meter endpoints, zero error and invalid precision passed at 320 and 1440, as did the Trading timing, retry and download tests.

PO204 integrates #132, #134, #135 and #138. proposal/campus.html loads human-security.js, development.js, negotiation.js and reform.js. proposal/campus.js maps the four modules and portfolio. scripts/build-campus.cjs includes all four assets. Catalogue counts checked at 5 faculties, 25 departments, 50 courses, 200 modules and 800 briefs with unique IDs. At 320 and 1440 pixels the four module browser suites passed against the integrated candidate, including keyboard use, correction, worked feedback and exports. scripts/check-faculty-paths.cjs covered 352 lessons outside EE101 at each width.

For Pages set CAMPUS_BASE_URL to the campus root and run scripts/check-{human-security,development,negotiation,reform,faculty-paths}.cjs individually. Confirm 23 self-study courses including EE101. PO204 has no matching published videos yet. Independent subject review, assessed submission and certification remain open.

## EE101 meter and TR102 till · codex/hbu-meter-till

[Pages 50654735309](https://github.com/HephzibahBehulahHQ/HephzibahBehulahUniversity/actions/runs/50654735309) deployed #141. Live TR102-M2 passed at 320 and 1440 pixels including both downloads.

#142 corrects proposal/foundations.js and #143 extends proposal/trading.js. The campus entry document requests both updated scripts. Node ran the meter checker against the submitted source in memory for all 2,401 readings, records and invalid inputs. Edge at 320 and 1440 verified the candidate EE101-M4-L3 calculation at 10.11 V (bounds 10.03945 and 10.18055 V), rejected a third decimal and passed the TR102-M3 browser suite with downloads. On Pages repeat the meter case and scripts/check-trading.cjs with CAMPUS_BASE_URL set to the site root. Keep the existing mapped films. Academic review and a dedicated film for the new exercise remain open.

## Classroom migration and Trading lab · codex/hbu-joint-risk-release

[Pages 50654255138](https://github.com/HephzibahBehulahHQ/HephzibahBehulahUniversity/actions/runs/50654255138) deployed #140. All ten HQ lessons started playing signed out. The live classroom check passed for ten destinations, media durations, caption references and five playlists. Navigation passed at 390 and 1440 pixels. #137 merged the instructor evidence guide and its checker.

#136 adds optional overlap to proposal/diversification.js. The campus entry document now requests the revised module. Run scripts/check-diversification.cjs with CAMPUS_BASE_URL pointed at the campus root. The browser check with the candidate script passed at 320 and 1440 pixels including both downloads. Recheck on Pages. Independent academic review and a matching TR102-M2 film remain open. No account or enrolment changes.

## Independent YouTube classroom · codex/hbu-independent-classroom

Use [@HephzibahBehulahUniversityHQ](https://www.youtube.com/@HephzibahBehulahUniversityHQ) and channel ID UCmeYrGHoxEQHF2WBtL4x88w. Studio confirmed ten public Shorts, five public faculty playlists, custom covers, English tracks and lesson return URLs. No original uploads were deleted. The channel profile links to campus. Clickable external links in descriptions may require further YouTube verification. Check the [publishing map](YOUTUBE-PUBLISHING.md), including exact playlist order, before releasing more films. Never publish account emails in the repository.

Pages run 50649394063 published #139. Live checks covered 22 study paths including EE101, 336 other lessons and 1,098 routes at 320 and 1440 pixels. Recheck both index documents, gate, portal, cinema, EE101, listening and the lesson and faculty links with each migration.

## Software design and international relations · codex/hbu-software-diplomacy

Pages 50647725480 published #133. Live results included 20 self-study courses and 304 non-EE101 lessons. Verified all 1,098 routes at 320 and 1440 pixels. New AI201 and PO104 add 32 lessons and eight formative assessments. Test the 22 self-study paths including EE101, plus individual module suites. Independent subject review, video coverage and formal evidence remain open.

Before any classroom migration, run scripts/check-classroom-links.cjs with CAMPUS_BASE_URL. Its baseline passed for the HBU link, five faculty links and ten mapped lesson links, video durations and caption references. Check playback and captions separately. Source branding lives in docs/brand. Match each test key to proposal/films/{key}.mp4, .vtt and proposal/assets/{key}.png. Keep the existing public links intact until the destination videos, return links, playlists and artwork have been verified. Update both the test and public mapping together after verification. Never store private account details in this repository.

## Three further study paths · codex/hbu-automation-media-policy

Pages 50646947691 published #124. The public catalogue showed 17 available courses and all 1,098 routes passed at 320 and 1440 pixels. #123 adds offline EE101 checks. The Node run used the three inputs from b277f98 in memory and passed 108 combinations and six invalid imports. Live account isolation, approved enrolment, independent review and certificate issuance remain outstanding.

EE103, EV105 and PO203 now have 12 modules with 48 lessons and 12 formative assessments. Test the screen simulation, fictional media plan and policy exercises via each module's check script. Run check-faculty-paths.cjs for all 304 non-EE101 lessons and check-catalogue.cjs for 20 paths including EE101. See the integration PR for deployment results. Exports are for personal study. Native project evidence, external subject and rights review, film production and measured workload are pending. AI201 and PO104 are next in the integration queue.

## Four study paths and searchable courses · codex/hbu-study-catalogue

Menu #115 was verified on both live entrances, Pages run 50646011265. Preserve gate.js?v=111 and its aria-current styles. Check scripts/check-campus-menu.cjs.

EE102, EV102, EV103 and PO103 add 16 modules, each with four lessons including a formative assessment. The catalogue now separates available self-study from outlines and identifies courses with linked films. Search includes lesson and module names. Return from a course restores filters in the current page session. Run scripts/check-catalogue.cjs and scripts/check-faculty-paths.cjs against the built site. Check both index documents, individual module tests and all 1,098 routes. See the integration PR for deployment evidence.

Expected totals at this revision are 17 self-study courses including EE101, 256 non-EE101 lessons and six courses with mapped lesson films. These counts describe available material. They do not establish moderated assessment, verified study hours or qualifications. Review each module’s faculty notes for outstanding checks including product evidence. Enrolment and credential issuance stay closed. Next isolated queues include EE103, EV105 and PO203.

## Active campus menu · codex/hbu-active-menu

The header follows the route on each render. Use aria-current for the selected section. Run `node scripts/check-campus-menu.cjs` against CAMPUS_BASE_URL to check computed gold, history, nested routes and unselected views. Preview passed at 1440 and 390 pixels.

## Six self-study courses and two film pages · codex/hbu-course-release-90

Entrance #84 deployed via Pages run 50644378587. Both / and /hbu played the background muted. Verified inactive brands on / and the five individual faculty destinations on /hbu at 1440 and 390. Keep both index documents in sync. The welcome page now has a captioned player alongside its transcript. Test scripts/check-campus-films.cjs and scripts/check-entrance.cjs against the built site.

This release integrates 24 modules through #90. AI101, TR101, TR103, PO102, PO201 and PO202 each include 16 lessons, four module assessments, and course-specific portfolio prompts. Scripts/check-faculty-paths.cjs covers 192 lessons across 12 study paths plus the separate EE101 path outside this count. Ran each added module browser suite, both film pages, all faculty directories and 1,098 routes at 320 and 1440. Ran AI101 Python examples and the Bayesian comparison in Pyodide. See the integration PR for live results. The three film scripts #62, #87 and #88 are production material, not released videos. No formal enrolment or credentials enabled. Next batches start at #91. Subject review, course film production, channel publication and account work remain open.

## Academic entrance · codex/hbu-academic-entrance

The fixed / entrance keeps faculty icons as text, both arrows lead to /hbu, and the five links there lead to dedicated faculty pages. Build with node scripts/build-campus.cjs and serve public-campus at the origin root. Check scripts/check-entrance.cjs, scripts/check-routes.cjs and scripts/check-faculty-homes.cjs. Keep #/welcome and #/campus-life separate. Includes the standalone welcome assets from #46 so avoid integrating them twice. The revised 132-second passing film uses Bayesian inference with a Python exercise. The earlier fractions version must not ship. Scope includes two website entrances only. No channel changes. Owner requested deployment. Verify both paths on the deployed host before declaring them public.

## Faculty home pages and 12 modules · codex/hbu-faculty-homes

Integrated #49–51 and #53–61. Each faculty has a separate landing page at #/faculty/{id}. The five departments each open a programme with course hours, prerequisites, modules and portfolio. Current registration remains closed. Account access is for existing members only. No account data was changed. The entrance preview remains separate.

The new self-study material covers EV101 M4, EV104 M2–4, EE201 M1–4 and PO101 M1–4. Check proposal/campus.js, campus.html, pilot.css and scripts/build-campus.cjs when adding modules. Run the corresponding module checks, scripts/check-faculty-homes.cjs and scripts/check-faculty-paths.cjs with CAMPUS_BASE_URL. Browser checks passed at 320 and 1440 across 5 faculties, 25 programmes, 50 courses, 200 modules, 96 self-study lessons and 1,096 routes. See integration PR for live evidence. Academic review and qualified safeguarding review remain separate. EV104 uses fictional training scenarios only. No new films or awards in this release. Next queue includes TR101, AI101 and PO201. Keep film publication evidence separate.

## Continuous assignments · codex/hbu-faculty-rotation

AGENTS.md, MASTER-GOAL.md and FACULTY-TEAM.md now govern continuous assignments. Check open PRs before claiming work. Begin integration with EV101 M4 and EE201 M1, then PO101. Check final portfolio text and navigation for courses without a film. Keep both entrance pages out of course releases pending preview approval. This change only updates documentation.

## Faculty study paths · codex/faculty-study-paths

Integrated modules from #37–45 and #47 in campus.js, campus.html, pilot.css and scripts/build-campus.cjs. Updated trading.js and ai-evaluation.js with timing, unit and portfolio requirements. Scripts/check-faculty-paths.cjs checks 48 lessons, links and portfolios. Run against CAMPUS_BASE_URL alongside each module suite. AI103 and TR102 have four authored self-study modules each. EV101 has M1 to M3 and EV104 has M1. Independent course checks led to more precise examples and revised answer ordering. Test suites passed in browser at 320 and 1440 before deployment. Check PR for public results. Remaining academic review, film production and member acceptance are separate. The two-gate redesign is still awaiting owner review and is excluded from this release.

## HBU entrance · codex/hbu-entrance-chapters

The signed-out channel Home now displays only University films. The institutional manager has accepted. Keep access records private. The campus header uses the same avatar in proposal/assets/HBU-logo.png, allowlisted by scripts/build-campus.cjs. The motto and direct channel link are in campus.js. Campus HTML loads the new styles and cinema.js chapter controls. Set CAMPUS_BASE_URL to the campus root and run scripts/check-entrance.cjs. Pre-release Playwright confirmed the avatar, motto, live count, 160 mappings, keyboard seek and close. See PR for public results. Existing films have sixteen eight-second scenes. When longer films arrive, read actual cue times before extending the chapter index. Continue academic reviews and real account checks.

## HBU channel and AI103 · codex/hbu-channel-ai-evaluation

Historical classroom references above and below are superseded by the current [publishing map](YOUTUBE-PUBLISHING.md). Use the independent University channel for all releases.

AI103 module 4 now has a prediction exercise and assessment in proposal/ai-evaluation.js, mounted through campus.html and campus.js with pilot.css. Build includes the new script. Run scripts/check-ai-evaluation.cjs with CAMPUS_BASE_URL at the campus root. Pre-release Playwright at 320 and 1440 passed. Independent review confirmed 4/6 vs 3/6 and a tie at 13. See PR for live results. The fixed rule is a classroom exercise. Further modules and formal review remain open.

## Trading · codex/trading-fees-liquidity

TR102 module 3 links the existing film to the bakery exercise in proposal/trading.js. Run scripts/check-trading.cjs with CAMPUS_BASE_URL pointing at the campus root. Playwright passed at 320 and 1440 before release. Check the PR for production evidence. Both split plans work on time and neither works if the receipt comes late. Preserve integer cents and the whole-euro input rule. No marks sent to accounts. Other TR102 modules still need teaching material and academic review. Keep five public faculty playlists. The two duplicate private EE101 and Electrical Foundations playlists were removed after confirming the shared divider film in Elektroniker.

## EE101 verification · codex/ee101-certificate-register

Read [certificate verification](EE101-CERTIFICATES.md) for the authority boundary, source paths and rollback tests. No production policy or credential was created. Member files in proposal/account.js and the public #/verify page in campus.js share a status vocabulary. The footer in campus.html and pilot.css wraps at phone widths. Test the public route, updated scripts/check-routes.cjs and simulated scripts/check-certificates.cjs after deployment. Both 320 and 1440 widths passed before release. Owner-approved standards, real-account acceptance, staff permissions and recovery checks are still required. Do not issue awards from the practice or review screens.

## EE101 review and appeals · codex/ee101-review-appeals

Read the [private review contract](UNIVERSITY-DATABASE.md#ee101-review-and-appeals) before enabling real coursework. proposal/account.js, pilot.css and campus.html expose the member screens. The database and review service are deployed without panel assignments. Browser tests use intercepted synthetic responses. Run node scripts/check-review.cjs with CAMPUS_BASE_URL set to the campus root and PRODUCT_TEST_CHROMIUM set to the browser. The SQL rollback checks passed and no test data remained. Record Pages results in the PR. Next verify owner-approved test identities and eligibility, and establish review, retention, support and recovery procedures before opening enrolment. No certificate decision follows from a single assignment.

## EE101 receipts · codex/ee101-private-receipts

Read [the receipt contract](UNIVERSITY-DATABASE.md#ee101-independent-assignment-and-receipts) for deployed services, tests, evidence and open approvals. The course links to the new assignment through proposal/campus.js and load-case.js. Member files uses account.js. The allowance for static assets is scripts/build-campus.cjs. Run node scripts/check-assignment.cjs with CAMPUS_BASE_URL set to the campus root and PRODUCT_TEST_CHROMIUM set to the test browser. Browser eligibility and receipt results are simulated. No real student enrolment exists. [PR 30](https://github.com/HephzibahBehulahHQ/HephzibahBehulahUniversity/pull/30) and [Pages deployment](https://github.com/HephzibahBehulahHQ/HephzibahBehulahUniversity/actions/runs/50628853314) succeeded. The assignment draft and reopen checks passed on the live build. Member responses in the browser test were simulated. The first audit identified the new assignment as an unknown route. Branch codex/ee101-assignment-route adds it to scripts/check-routes.cjs. Run verifyRoutes(page,width) on the campus root using widths 320 and 1440. All 1,095 routes passed at both widths with zero unknown links. Ten film players, captions, four assessment flows, 24 answers, eight downloads and checklist tests passed. No live enrolments or submissions were created. Continue independent course review and approved two-user testing before accepting real coursework.

## EE101 checklist · codex/ee101-study-checklist

The course, My Study Space and each lesson now share a tab-only checklist. Download to a device before leaving. Open checklist imports the exact current text format, including member downloads, into this tab only. It never writes to the member record. Opening member files requires clearing the separate marks before sign-in. These self-reports do not prove completion, enrolment or a grade. Actual private account isolation and formal assessment remain separate acceptance checks.

Changed proposal/study-plan.js, campus.js, pilot.css, campus.html and the build allowlist. Run scripts/check-study-plan.cjs against the campus root using CAMPUS_BASE_URL and PRODUCT_TEST_CHROMIUM. Tested 16 lessons at 320 and 1440 pixels, text round trip, bad files, reset confirmation, challenge link and member boundary with synthetic marks. The first dashboard check exposed an empty container and the panel now mounts inside it. Recheck Pages and record results in the PR. Continue with private account verification and evidence review. Do not copy real student records into tests.

## Narrated film release

Branch codex/pip-zuri-narrated adds the [first narrated cartoon](EE101-RIBBONS.md). Current total is ten films, five for EE101 (10 min 40 sec). Existing nine films unchanged. This supersedes older counts. The production record covers source files and voice, captions, artwork, rights, checks and Studio limits. Recheck scripts/check-pilot.cjs and scripts/check-course.cjs against Pages. Verify audio on both platforms. Record results in the PR. Continue independent faculty review and private account testing. Keep enrolment and certification closed until verified.

## Faculty practice release

Branch codex/five-faculty-practice adds a worked case, question and expandable explanation after each of EE101-M4-L1, TR102-M3-L1, AI103-M4-L1, EV101-M3-L1 and PO101-M2-L1 in proposal/campus.js. The campus HTML requests the new script. See docs/faculties/ for teaching notes from this branch and PRs 22 and 23. The Evangelist lesson follows Luke 10:29–37, checked independently. Its faculty contributor takes over after the Bible release. No video or playlist changes.

Open each lesson at 320 and 1440 pixels. Check the existing player, closed answer, reveal text and horizontal fit. All ten combinations passed before deployment. The earlier pilot test sampled a partially loaded caption track. scripts/check-pilot.cjs now waits for all 16 cues. [Deployment 50623371684](https://github.com/HephzibahBehulahHQ/HephzibahBehulahUniversity/actions/runs/50623371684) succeeded. All five practice cases passed live at 320 and 1440 pixels. All 1,094 routes passed at both widths. The first transcript count included a practice answer. Branch codex/faculty-practice-check scopes scripts/check-pilot.cjs to transcript paragraphs and checks the five answer reveals. The revised test passed against the public campus, as did nine film checks, four assessments, 24 answers and eight downloads. Run node scripts/check-pilot.cjs with CAMPUS_BASE_URL set to the campus root and PRODUCT_TEST_CHROMIUM set to the browser executable. Review the [faculty register](FACULTY-TEAM.md) before further work. All future films still require the two timestamped reference checks.

The owner resumed coordinated faculty work after the EE101 measurement release. Follow the [faculty register](FACULTY-TEAM.md) and [mandatory reference gate](ANIMATED-VIDEO-STYLE.md#mandatory-reference-gate). [PR 18](https://github.com/HephzibahBehulahHQ/HephzibahBehulahUniversity/pull/18) records successful deployment and live checks. The seven-stage goal remains open.

[EE101](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/course/EE101) now pairs each module with a 128-second film, totalling 8 min 32 sec. The 12-hour study estimate over 1–2 weeks includes reading, practice and labs. The course has 16 lessons, four sets of notes, four three-question practice assessments with feedback, the AdigunSimulator workshop and a sensor challenge. Practice does not confer credit.

[Module 4](EE101-METER.md) is fourth in the signed-out Elektroniker playlist. See [the nine public videos and five playlists](YOUTUBE-PUBLISHING.md). Use one playlist per faculty and keep department, course and lesson navigation on campus. The [preceding deployment](https://github.com/HephzibahBehulahHQ/HephzibahBehulahUniversity/actions/runs/50621261040) is the fallback. Check Pages runs and the measurement PR for deployment evidence.

Keep student records within hephzibah_university in the existing HQ project. Private practice was tested with synthetic records. Two consenting members signed in separately, saved and reloaded distinct checklists on 20 December 2026. Keep enrolment closed pending end-to-end testing. Formal grading, faculty review, certificates and wider course approval remain open.

## Earlier release notes

These entries record prior milestones. Current scope and counts above supersede earlier next steps.

The series-parallel-classroom branch pairs EE101-M3-L1 with [the third Elektroniker film](https://www.youtube.com/watch?v=pyHzyXwxcwY). Open the signed-out playlist and verify M1 → M2 → M3. The trace data and timed text are in stories.js. Regenerate through render.html with renderer.js. Use pathsPoster in scripts/paths-poster.js for the cover. YouTube uses an actual animation frame while custom cover uploads are limited. The course now has 6 min 24 sec of films. Module 4 needs a measurement story. Preserve notes, assessments and the two-way Studio workshop. Academic approval remains separate.

The ee101-course-path branch pairs [EE101-M1-L1](https://www.youtube.com/watch?v=iqPi6QzjJNc) with the campus. Signed-out playlist order confirmed M1 then M2. A frame was chosen from the animation after Studio rejected custom art due to the advanced-feature limit. Use [the owner register](FACULTY-PRODUCTS.md) for all future workshops. Module-study.js adds notes, practice assessments and a product workshop. Run the exported function in check-course.cjs against an isolated campus page and check-divider-bridge.cjs for an actual R2 edit in Studio, download and reopen. Keep practice results separate from grades. Formal moderation and private graded assessment remain open.

The ee101-current-film branch adds [Where did half the current go?](../proposal/films/loop.mp4) for EE101-M1-L1. See [production record](EE101-LOOP.md). Regenerate with proposal/render.html, renderer.js and stories.js. The first story is now Module 1. Always resolve the divider transcript by key. The six-column scene grid is a fixed contact sheet. Additional scenes have their own time links. Run scripts/check-pilot.cjs against the built site plus the route and member checks. Keep the classroom link pending until signed-out confirmation.

The member-file-consistency branch addresses two independent technical reviews. Run check-member.cjs for delayed initial reads, file identity, checklist download and conflicts. Run the exported function in [check-corrections.cjs](../scripts/check-corrections.cjs) on an isolated campus page for lesson heading focus, small positive voltages and prediction feedback. The session deadline and manual checklist export reduce the risk of losing selections. Expiry still clears private data and any changes that were neither saved nor downloaded. No final academic or editorial approval is inferred.

Active members can open My study space → Member files → My study progress. This is a private EE101 checklist. See [the data boundary](UNIVERSITY-DATABASE.md). Run the exported function in [check-member.cjs](../scripts/check-member.cjs) on an isolated built campus page. Its simulated Auth and database responses cover revision conflicts, explicit reload, offline handling, unsaved dismissal, narrow layouts and sign-out. Do not equate fixtures with live user evidence. [check-routes.cjs](../scripts/check-routes.cjs) renders all catalogue routes at a supplied pixel width and reports missing headings, overflow and unrecognised internal links.

The EE101 module 2 explanation and guided lab can exchange native files with AdigunSimulator. Open or calculate an unloaded divider, download the project, run it in Studio, then use File → Save as file and load the saved project back in the lab. Only values from the original four-part divider topology and breadboard map are accepted. Generated files omit student notes, account identifiers and predictions. Existing lab readings remain separate from imported bench values. Run [check-divider-bridge.cjs](../scripts/check-divider-bridge.cjs) with an isolated Playwright page on the built campus. It uses Studio's browser download fallback. Native project ownership after sign-in, receipts and assessment remain unverified.

The sensor practice route connects the four EE101 modules. Run the exported function in [check-sensor.cjs](../scripts/check-sensor.cjs) with an isolated Playwright page on the built campus. Checks cover omissions, incorrect and corrected answers, navigation, download, reset and three screen widths. This exercise is ungraded and held in memory. Subject review and formal assessment remain open.

The [private practice service](UNIVERSITY-DATABASE.md) is deployed in HQ. Active membership and confirmed email are required. Member files in My study space uses existing-user email codes only. The two HQ templates use shared Hephzibah Behulah wording. Live mail delivery, account separation and end-to-end saving still require verification. No public registration or enrolment has opened.

Public wording follows the student-facing language rule in AGENTS.md. Keep release status in the handoff and PRs. Verify the study space, the saving instructions and the lesson gallery after changes.

Start with the active [master goal](MASTER-GOAL.md). The campus is live through gh-pages. The entrance has five folders. Follow a faculty, department and course to see its ordered modules and lessons. The Videos link retains all six films and the 18 scene shortcuts. The channel links back to campus. See [the publishing template](YOUTUBE-PUBLISHING.md).

Start with [the owner rules](../AGENTS.md). Follow [PR #2](https://github.com/HephzibahBehulahHQ/HephzibahBehulahUniversity/pull/2) from `codex/ee101-classroom-pilot` based on `4e69d5cc497903b6e21d506b4629f30d3d2c4cf8`. Verify main and the deployment independently. The owner has requested incremental releases.

## Data infrastructure

Read [the University database boundary](UNIVERSITY-DATABASE.md). The four tables and policies are deployed. Do not create a new project or silently import local records. The website has no working account flow yet.

## Electrical Foundations

All 16 EE101 routes now have authored self-study materials. Modules 1, 3 and 4 use [foundations.js](../proposal/foundations.js). Module 2 retains its divider, film and existing JSON format. These files are local practice records. There is no enrolment, submission, review decision or credential attached to them.

Check the six independent cases in [check-campus.cjs](../scripts/check-campus.cjs). At 6 V, 2 and 4 kΩ yield 3 and 1.5 mA. At 6 V, the 1 and 2 kΩ pair draws 2 mA in series and 9 mA in parallel. For the fictional meter, 3.32 V includes the 10/3 V reference within the specified limits and 3.20 V excludes it. The comparison is a bounded-error exercise, not a full uncertainty analysis.

Pending for EE101 are independent subject and accessibility review, additional teaching films, assessed evidence and product interoperability. Keep accounts separate from the public curriculum.

## What works

- The [animated entrance](../proposal/assets/pilot-landing.jpg) leads into the catalogue, EE101 and the film library. A pause control and reduced motion preference stop the background animation.
- [EE101 module 2](../proposal/assets/pilot-lesson.jpg) offers four distinct lessons with a silent animated explanation, a worked power and load example, an interactive divider, feedback, two predicted trials and portable JSON practice files. Reload clears the draft. Learners can reopen their downloaded file. This exercise does not submit work to a server.
- The [six pilot films](../proposal/assets/pilot-frames.jpg) cover all five faculties, including a separate family story. Each has 16 timed scenes, a caption file and a transcript. They link to the public channel. All six public watch IDs and all five faculty playlists were verified while signed out. The EE101 upload uses custom cover art. Further custom thumbnail uploads required advanced access, so the remaining YouTube videos use frames from the lessons. All six custom covers are available in proposal/assets and on campus. The simulator link launches a separate site without exchanging data.
- The original catalogue is intact with five faculties, 25 departments, 50 course designs, 200 modules and 800 lesson briefs. The briefs still require development and review.

## Production record

Each episode targets introductory learners in its mapped module. See [stories.js](../proposal/stories.js) for the outcome, script, source, check and answer. These are original silent canvas animations with the repository logo and a separate watermark. No reference footage or audio was reused. Initial pilot edition, subject and distribution review pending for all six. Record corrections here before re-exporting.

| Lesson | Pilot | Duration |
| --- | --- | --- |
| EE101-M2-L1 | [Why not 2.5 volts?](../proposal/films/divider.mp4) | 02:08 |
| TR102-M3-L1 | [The fee you forgot](../proposal/films/fees.mp4) | 02:08 |
| AI103-M4-L1 | [The model saw the answer](../proposal/films/leakage.mp4) | 02:08 |
| EV101-M3-L1 | [Who acted as a neighbour?](../proposal/films/neighbour.mp4) | 02:08 |
| PO101-M2-L1 | [Who decides on a federal bill?](../proposal/films/square.mp4) | 02:08 |
| EV104-M1-L1 | [The eight-minute family meeting](../proposal/films/family.mp4) | 02:08 |

Use [the renderer](../proposal/render.html) on localhost with WebCodecs and AVC support to regenerate the MP4 and VTT after editing stories.js or renderer.js. Refresh posters from the revised video. Review all frames for branding and phone crops before approval. The first, middle and last decoded frames were sampled in Chromium for each export. The source draws both marks after the artwork on every frame. All six measured 128 seconds at 1080 × 1920 with 16 cues ending at 128 seconds. Check actual controls and caption placement again on target platforms.

## Reproduce the checks

Serve the repository root over local HTTP on port 4511. With playwright-core and Chromium available run `node scripts/check-campus.cjs` and `node scripts/check-pilot.cjs`. Set PRODUCT_TEST_CHROMIUM for a different executable. The campus script regenerates historical screenshots and a validation report. Review changes before committing.

The browser checks used in-memory routes with the branch assets. The campus browser assertions passed 366 checks without writing the legacy screenshots. The pilot checks covered all six players, transcripts, timed captions, feedback, keyboard calculation, bad inputs, record export, reload, valid restore, malformed import and widths of 320, 390 and 1440 pixels. These tests are separate from academic sign-off.

## Deployment and next work

The configured host is [University](https://hephzibahbehulahuniversity.hephzibahbehulah.com/). It returned a GitHub Pages 404 before release. The owner made this repository public. Use the dedicated `gh-pages` branch and preserve the root CNAME and .nojekyll files. Use `node scripts/build-campus.cjs` in a clean checkout and publish only the contents of `public-campus` alongside those two files. The output is an allowlist of 36 public files. Validate the public entrance, lesson deep link and media before recording a successful launch.

The next infrastructure milestone needs private student accounts and server-side record isolation. Follow the [learning record contract](ACCOUNT-AND-LEARNING-RECORDS.md). Test with two isolated users before accepting real data. Then maintain the verified YouTube playlists, complete Electrical Foundations, add product labs and establish reviewed assessment, progress and certificates before faculty expansion. Never substitute practice feedback for a grade.


## Founding degree catalogue update · 24 December 2026

- Source of truth: `docs/FOUNDING-ACADEMIC-CATALOGUE.md`, derived from the owner-provided founding architecture.
- Structured data: `curriculum/degree-prospectus.json` and the campus-facing `proposal/degree-prospectus.js`. Five faculties, 50 departments and 750 proposed programme-title IDs are represented; 76 missing source titles are marked draft.
- Completion is explicit: three programme examples contain 54 named subject entries; 747 programmes still lack their 18-subject maps (13,446 unwritten slots). No credits, award authority, admissions, accreditation, staff, placements or graduate outcomes are claimed.
- The 50 self-study course designs and 5,000 proposed video briefs remain separate inventories. `#/degree-catalogue` is the proposed degree browse route.
- Validation: local campus build and production-catalogue check passed. The browser suite could not run because playwright-core is absent from the project and npm cache.
- Release: `main` contains the catalogue. `.github/workflows/deploy-pages.yml` builds and deploys `public-campus` with GitHub Pages Actions; The deploy job copies only `public-campus` plus the root `CNAME` and a generated `.nojekyll` marker into the Pages artifact. Final catalogue-route Actions run `51664820466` for commit `23bd47d` completed with build and deploy successful. The `#/catalogue` route now opens the academic tree; self-study has a separate route. The custom-domain homepage and campus script returned HTTP 200. The public data contains 750 programme titles, three sample curricula and 54 named subject entries, with no draft-placeholder wording. Browser visual verification remains unavailable in this chat; Playwright is absent from both the project and npm cache. Preserve pre-existing untracked owner work.
