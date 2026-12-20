# Evangelist · EV101 · Close reading

The [curriculum](../../proposal/curriculum-data.js) places Close reading in **EV101-M3** of Reading the Bible in Context. EV101-M1 covers Canon and literary forms. Preserve [the existing lesson](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/EV101/EV101-M3-L1), [film](https://www.youtube.com/watch?v=3koYXuQ5_f4) and [Evangelist playlist](https://www.youtube.com/playlist?list=PLJ9hLccyuX10). No new media or channel changes.

## Teaching sequence

Read [World English Bible Classic, Luke 10:25–37](https://ebible.org/eng-web/LUK10.htm). Verses 25–28 give the setting for the exchange in 29–37. The study distinguishes paraphrase from inference and tests whether two actions support a claim about mercy. See [the faculty brief](evangelist.md) for the sourced worked example. Learners can complete the four steps by reading, without playing the film or describing a personal emergency.

| Lesson | Learner task | Evidence |
| --- | --- | --- |
| EV101-M3-L1 | Watch or read the existing story. Identify both questioners. | The lawyer asks in verse 29 and Jesus asks in verse 36. |
| EV101-M3-L2 | Test whether seeing alone identifies the neighbour. | All three saw him. Compare the next actions and the promise of later support. |
| EV101-M3-L3 | Sort five claims by their relationship to the text. | Detail, unsupported claim, supported interpretation, unsupported claim, supported interpretation. |
| EV101-M3-L4 | Answer five questions and write a short reading note. | The lawyer, each saw the man, bandages and payment, passing on the other side, who proved a neighbour. |

**Review guide.** Check the learner's note for an accurate comparison of verses 29 and 36, a verse-numbered detail each from 34 and 35 and a reasoned link to 37. Ask for a revision if an explanation invents motives or generalizes about a community. Compare the initial payment with the promise of later reimbursement. The audience is studying a parable. No medical advice, personal disclosure or denominational agreement is required.

Only choices receive automatic formative feedback. The written note remains unscored. Retry clears choices and keeps the note while on the page. Editing after a check removes stale results and download controls. Exports are plain text files including the lesson ID, source, choices, explanations and any note. Open them with a text editor. There is no import, server submission, transcript entry or academic credit.

## Coordinator integration and checks

Load [neighbour.js](../../proposal/neighbour.js) before campus.js. Place `NeighbourStudy.start` on the EV101 course page. For EV101-M3 use the existing film and faculty practice for lesson 1, `NeighbourStudy.layout(i)` for lessons 2–4 and `NeighbourStudy.after(i)` after each lesson. Pass a one-based numeric lesson index. Call `NeighbourStudy.mount()` after the DOM is populated. Existing pilot.css supplies the shared form and details styling.

The standalone logic check exercised page links, four worked panels, partial and full scores, whitespace rejection, feedback invalidation, retry retention and plain text evidence in memory. Coordinator browser verification remains pending. With the integrated campus served locally and the repository's Playwright setup, run `node scripts/check-neighbour.cjs` or call `verifyNeighbour(t)` with the campus page. Verify the 320 and 1440 pixel routes, keyboard disclosure, both download contents, revisions, safe note handling and return to the original film. Check the original watch link, caption track, transcript, focus, contrast and mobile reading before release. Human subject review remains pending.

## Loaded English captions

Run `node scripts/check-ev101-captions.cjs` with CAMPUS_BASE_URL set to the campus entry page and PRODUCT_TEST_CHROMIUM set to the browser. The independent check loads the English track in hidden mode, compares each of 16 cues with its timestamp and campus transcript, checks the film duration and watch link, then restores the previous track mode. The check passed against the public campus player. Verify YouTube playback and captions separately through the [publishing map](../YOUTUBE-PUBLISHING.md).
