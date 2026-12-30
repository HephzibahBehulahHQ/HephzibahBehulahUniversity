# Five faculty films · production review

These unpublished packages are for review. [Open the HBU releases page](https://github.com/HephzibahBehulahHQ/HephzibahBehulahUniversity/releases) as an authorised maintainer. Select the classroom draft, extract a listed archive and open its watch.html file. Select any transcript line to seek. Do not publish the GitHub release. The owner deferred YouTube uploads. Leave previously published lessons untouched.

## Production sources

Use the following revisions together when reproducing this review. All five course routes are on campus. The drafts do not register new films on the student site.

| Lesson | Production revision | Browser object | Duration | Caption cues |
| --- | --- | --- | --- | --- |
| [AI104-M3-L1](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/AI104/AI104-M3-L1) | [#250](https://github.com/HephzibahBehulahHQ/HephzibahBehulahUniversity/pull/250) · 387cef4e9537ab9357c487a052adfaedec57af29 | LibraryFilm in paper-theatre.js | 2:24 | 32 |
| [EV201-M1-L1](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/EV201/EV201-M1-L1) | [#254](https://github.com/HephzibahBehulahHQ/HephzibahBehulahUniversity/pull/254) · 9fec9825445c4d2893bec5f7f04d502af49d914d | PsalmFilm in paper-theatre.js | 2:40 | 32 |
| [TR104-M2-L1](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/TR104/TR104-M2-L1) | [#255](https://github.com/HephzibahBehulahHQ/HephzibahBehulahUniversity/pull/255) · b7de8d58378f7c23d62a5bec232b9599b94be24a | AverageFilm in average-film.js | 3:20 | 40 |
| [EE101-M1-L2](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/EE101/EE101-M1-L2) | [#252](https://github.com/HephzibahBehulahHQ/HephzibahBehulahUniversity/pull/252) · a0364d5fb196052b837ebe3cb5111c7706f8cee7 | UnitAuditFilm in unit-audit-film.js | 3:21 | 53 |
| [PO205-M2-L1](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/PO205/PO205-M2-L1) | [#253](https://github.com/HephzibahBehulahHQ/HephzibahBehulahUniversity/pull/253) · 7ebf17c59011612eb0296ecab4dd290d8c8f968f | RatesFilm in rates-film.js | 6:00 | 84 |

The shared paper theatre source for AI104 and EV201 is in this branch. Their first exports are superseded. AI104 now keeps ticket 2 with declined answers at 02:10. EV201 withholds the sorting labels until the answer at 01:10. The electrical v2 track corrects four readings of kilohms. The civic comparison now gives five spoken figures more time by moving caption boundaries within the same six-second scenes.

## Reproducing the review

1. Combine the exact source revisions above and this branch in an authorised production workspace. Run `node scripts/check-faculty-review.cjs`. Without HBU_VOICE_DIR the test uses synthetic pulses only to check timing. With that variable set to a folder containing the production PCM clips it also checks their lengths and levels. The test rejects gaps filled with narration, missing clips, invalid signal levels and overruns.
2. In a secure browser context load proposal/renderer.js, narration.js, faculty-encode.js, faculty-review.js and the matching lesson source. Decode the approved assets/hb-official.jpg. Use an original HBU cover rendered by drawCover at 1280 × 720. The 1080 × 1920 picture is encoded at 30 fps. Do not stretch it horizontally.
3. Parse the lesson VTT with FacultyReview.timeline(text, movie.duration). Call FacultyReview.voiceSlots(cues, paired) with paired true only for the two paper theatre films. Generate one Float32Array per spoken slot at 24 kHz. Keep the three Trading prediction slots null. Normalise individual peaks to 0.81. The voice is synthetic English narration using Kokoro-82M v1.0 ONNX, q8 WASM, kokoro-js 1.2.1, af_heart. Begin at speed 1.0. Use the first speed that fits with time to spare. Other standard speeds are 1.09, 1.17 and 1.24. For EE101 indices 4, 8, 27 and 36 pronounce “kilohms” as “kilo ohms” and retain standard spelling in the captions. PO205 indices 38, 40, 66, 73 and 81 use 1.09 and the adjusted VTT.
4. FacultyReview.assemble(cues, movie.duration, paired, clips) returns the mix. Use encodeReview(movie, logo, cues, mix, media, progress) with MediaBunny 1.66.7 and the registered AAC encoder 1.66.8. The renderer does not post anything. Decode the encoded result and inspect every spoken window and silent hold. Verify the archive and file digests before review.
5. The internal review is incomplete until reviewers inspect the full final picture, narration, synchronisation, text alternative and cover. Follow [the character, reference and narration rules](../ANIMATED-VIDEO-STYLE.md). Check synthetic voice licensing and disclosure, academic accuracy, accessibility, rights, and owner release. Keep both online destinations on hold. No credit or formal course approval is implied.

## Visual review prompts

Compare the travelling character and response around 00:05–00:15 of the converter reference with the active handoff in each story. Compare the route changes near 00:09 and 00:17 in the rectifier reference with the cause and effect transitions. Do not reuse footage. These are inspection targets. No human review is recorded here.

- AI104 at 01:57–02:10 moves the incorrect answer. Confirm that coverage falls and the number of correct decisions stays unchanged.
- EV201 at 01:00–01:20 moves the Friday card. Check that the poem and the reader’s inference remain distinct.
- TR104 at 00:40–00:55 asks for a prediction and then weights two outcomes. Inspect the move from targets four to five.
- EE101 at 00:14, 00:33, 01:42 and 02:22 matches spoken resistance values to the drawings. Verify that only the virtual model is discussed.
- PO205 at 02:54–03:06 separates count and rate. Check that weighting and the two orders of comparison are clear throughout the second half.

## Current SHA-256 archive digests

- HBU-AI104-M3-L1-v2-review.zip · `8f18a149d491df9e0a3a6f678a540bafac266bc214338618bb611abd91a34440`
- HBU-EV201-M1-L1-v2-review.zip · `7bd0247ed4c7b81ea6861be32d5e2198f220651b8a3dd79b320117c0d098d06c`
- HBU-TR104-M2-L1-review.zip · `89a3fdcc98a5afc8074cb50538ee0b1fe871763d8bf5ab1d1ffa0f34cf2a5fef`
- HBU-EE101-M1-L2-v2-review.zip · `e21250fc9c486af52f05f2a416ff1bc2e7183228aaa297187025a7830cbaddca`
- HBU-PO205-M2-L1-review.zip · `79f94f3e745f3afedf654cc812800c1d2d0be7d97481f77417713eed26ab4ef8`
