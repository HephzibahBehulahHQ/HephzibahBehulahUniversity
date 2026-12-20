# Evangelist · EV104-M1 · Listening and boundaries

Ministry & Community Care · Communication and Community Service · Foundation

[Campus lesson](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/EV104/EV104-M1-L1) · [The eight-minute family meeting](https://www.youtube.com/watch?v=yHa4u9hYN3k) · [Evangelist playlist](https://www.youtube.com/playlist?list=PLJ9hLccyuX10)

## Outcome and sources

A learner can restate a need, invite correction, respect a refusal and offer a next step within a stated limit. [The existing film script](../../proposal/stories.js) supplies the Ayo and Tola example. Its eight minutes describe time to decide on a plan. The four o’clock extension and the club, recording, poster and volunteer situations are original fictional exercises. The clock times in the extension are invented. Preserve the existing film and channel links.

## Facilitator path

| ID | Activity | Evidence to look for |
| --- | --- | --- |
| EV104-M1-L1 | Watch the film or read the companion. Identify a paraphrase, a check and an agreement. | Tola needs the whole table for the final test. Ayo needs quiet to rehearse. Both accept a switch time. |
| EV104-M1-L2 | Open four explanations, then examine the invented request for ten extra minutes. | Ayo can keep a limit without disclosing why. Tola accepts the answer and adjusts a task independently. |
| EV104-M1-L3 | Compare four replies in a school club rehearsal. Before selecting the second reply, try the optional writing prompt from 02:00. | Ask what needs the room, check when quiet matters, keep the recorder off, offer a real time limit. Suggested responses are 2, 1, 3, 2 in display order. |
| EV104-M1-L4 | Check five choices and write a fictional reply to Jo. | The clock is for deciding. Check when full width matters. Accept help without a photo. Ask before changing plans. Offer the fictional script or a pause. Suggested responses are 1, 3, 2, 1, 3. |

**Review the reply.** Does it check the poster task, respect the request for no photos, name the five-minute limit and leave Jo free to choose? Invite a rewrite for any missing element. A learner may propose a different plan that preserves all four conditions. Only choices receive a numerical self-check. No grade or qualification is issued.

**Classroom boundaries.** Use only the invented situations. Learners can read silently, respond privately or pause. Do not request real recordings, personal histories, contact details or a public role play. Keep counselling and case management outside the exercise. If a real concern arises, pause the activity and follow the institution’s safeguarding procedure without putting personal information into a practice file.

**Evidence.** A learner can save feedback and choices after practice or assessment. The practice file includes the optional listening check when filled in. The assessment file includes Jo’s prompt and the separate unscored fictional reply. Keep the file private and open it in a text editor. No upload, server persistence or file import is provided. Retry clears choices while preserving the reply on that page. Changes invalidate previous feedback and its download link.

## Coordinator handoff

The [curriculum](../../proposal/curriculum-data.js) identifies lessons 1–4 in EV104-M1. Load [listening.js](../../proposal/listening.js) before campus.js. Place `ListeningStudy.start` on the EV104 course page. Keep lesson 1 in the existing film renderer. Use `ListeningStudy.layout(i)` for 2–4 and `ListeningStudy.after(i)` for 1–4 with a one-based numeric index. Call `ListeningStudy.mount()` after the module DOM is installed. Shared styling comes from pilot.css.

Branch `codex/ev104-hear-correction` updates this note, `proposal/listening.js` and `scripts/check-listening.cjs`. The public film’s 16 loaded English cues matched the campus transcript over 02:08. At 02:00 the film invites a written check before a solution. In the previous live exercise Sam’s explanation appeared only after grading. Turn 2 now supplies that correction before the choices. Look for an accurate restatement of the opening lines and an invitation for Sam to correct it.

An isolated browser substituted the candidate study script in memory. All four lesson routes passed at 320 and 1440 pixels, including keyboard, blank and optional replies, score independence, retained drafts, stale results, export names and separate text contents. This check captured text blobs in memory. Confirm real downloads during integration. Refresh the campus script version and shared handoff. After routing, run `node scripts/check-listening.cjs` with the repository Playwright setup or call `verifyListening(t)` on the integrated campus page. Verify the 320 and 1440 pixel routes, keyboard disclosure, explanations, retry, exports and return to the film. Confirm focus, phone layout, captions, transcript, original watch page, playlist and campus return link. Browser integration and human review remain with the coordinator.
