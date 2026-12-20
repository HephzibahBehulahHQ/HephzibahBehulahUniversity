# Would you leave home?

**Private production review only.** Neither campus nor channel publication is approved. No student asset, video ID, upload or account change belongs in this branch.

Trading · Enterprise, Decisions & Interactive Systems / Enterprise & Operations / TR103 Business Models and Customer Research / M4 Testing assumptions / [L1 Would you leave home?](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/TR103/TR103-M4-L1). The source is [TR103, module 4](../../proposal/tr103-assumptions.js), opening and worked cases. This is a fictional example for adult learners. The [Trading playlist](https://www.youtube.com/playlist?list=PLQI_nXKGgF40) is the intended destination only after review.

## Teaching and reading alternative

Jo receives a message saying her bicycle is in the final queue. She heads to the repair shop, where the wheel is still off. She interpreted progress as permission to collect. A reader who waits unnecessarily causes a different problem. Classify each against the actual shop record before deciding what to revise.

1. Before opening the log, set two conditions. Require at least eight correct first decisions among ten tasks and zero decisions to travel while repair is unfinished. Include abandoned tasks in the denominator. The two thresholds are invented for this exercise.
2. Version A has five correct travel decisions and four correct waits. Jo travels too early. Although 9/10 = 90%, revise A because of that single false-ready error.
3. Version B says to wait for collection confirmation. In another hypothetical set, eight correct decisions, one unnecessary wait and one abandonment account for all ten. The success fraction is 8/10 = 80%. No rider leaves too early. Proceed only to another supervised exercise, examining the two remaining difficulties.
4. Neither log establishes that the rewrite caused the difference, that the service is ready for release, or that a shop would pay. A small comprehension exercise cannot answer those questions.

**Student task.** Write your own message for an unfinished bike. Give the same neutral question to each reader in a fictional rehearsal. Explain why a high success rate alone is insufficient. Then compare with [the worked cases](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/TR103/TR103-M4-L2) and try the [decision exercise](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/TR103/TR103-M4-L3). No real participants, personal records or payment are required.

**Method.** The UK Service Manual covers [planning a research round](https://www.gov.uk/service-manual/user-research/plan-round-of-user-research), [moderated usability testing](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing) and [benchmarking](https://www.gov.uk/service-manual/measuring-success/usability-benchmarking-a-website-or-whole-service). These sources inform the method. The story, numbers and decision thresholds come from the fictional course activity.

## Timed transcript and chapters

- 00:00 · **Would you leave home?** — Your bike is in the final queue. Would you leave home to collect it?
- 00:05 · **A tempting message** — Jo reads those words and heads for the repair shop.
- 00:10 · **One wasted trip** — Her bike still needs a wheel. Which word made it sound ready?
- 00:15 · **Test the message** — This fictional shop wants to test what riders understand.
- 00:20 · **Check the shop log** — First, record the true status of each bike in ten tasks.
- 00:25 · **Ask just once** — Show each message. Ask what the rider would do next.
- 00:30 · **First answer counts** — Record the first decision without hints or corrections.
- 00:35 · **Keep all ten** — If someone gives up, keep that task in the total of ten.
- 00:40 · **Set two rules first** — Before seeing results, set two classroom rules.
- 00:45 · **Rule one** — At least eight decisions must match the shop records.
- 00:50 · **Rule two** — Nobody should set off for a bike that is still under repair.
- 00:55 · **A false-ready error** — That’s a false-ready error. Even one means revise.
- 01:00 · **Version A** — Five bikes are ready. Five riders correctly choose to travel.
- 01:05 · **Four more correct** — Four bikes need more work. Four riders correctly wait.
- 01:10 · **The final queue** — Task ten is Jo’s message. She leaves too early.
- 01:15 · **Your decision** — Nine correct out of ten. Should we advance or revise?
- 01:20 · **Advance or revise?** — Five silent seconds to decide.
- 01:25 · **Check both rules** — Nine out of ten is ninety percent. That clears rule one.
- 01:30 · **Revise A** — One early trip breaks rule two. Rewrite the message.
- 01:35 · **Try clearer wording** — Still repairing your bike. Wait for collection confirmation.
- 01:40 · **Version B** — Imagine ten comparable tasks with the new wording.
- 01:45 · **Eight correct** — Eight decisions match the log. One rider waits unnecessarily.
- 01:50 · **One task abandoned** — Another gives up. Nobody travels too early.
- 01:55 · **Count carefully** — What fraction is correct? Does this version pass both rules?
- 02:00 · **Your turn** — Five silent seconds to decide.
- 02:05 · **Keep the full total** — Eight out of ten is eighty percent. The abandoned task still counts.
- 02:10 · **Next supervised test** — No early trips. Both rules pass. Study the two difficulties next.
- 02:15 · **Evidence has limits** — These small tests cannot prove the rewrite caused the change.
- 02:20 · **A different question** — Understanding a message cannot tell us whether shops will pay.
- 02:25 · **Test a new message** — Write a clearer message. How would you test it without hints?

## Production record

[Original Canvas source](../../proposal/bike-shop-film.js) and [regression test](../../scripts/check-bike-shop-film.cjs). Run `node scripts/check-bike-shop-film.cjs`. For private production only, load renderer.js, narration.js and bike-shop-film.js in a secure browser with WebCodecs. Decode assets/hb-official.jpg. Use BikeShopFilm.renderVisual(logo), then withVoice(visual, clips, media) with MediaBunny 1.66.7 and the registered 1.66.8 AAC encoder. Each of the 30 slots occupies five seconds. Supply mono 24 kHz Float32Array clips in script order and null at 17 and 25. Leave 100 ms before speech and cap clips at 4.8 s. The source exposes vtt, transcript and drawCover(ctx, logo) for 1080 × 1920 and 1280 × 720 canvases.

Synthetic narration used kokoro-js 1.2.1, [Kokoro 82M ONNX](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX), q8 WASM, [af_heart](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md), speed 1 except cue 27 at 1.05. Model card lists Apache 2.0. No copied soundtrack or external character. Preserve the approved institutional logo and separate University watermark. Human rights and final quality checks remain open.

Codex Trading contributor reviewed **TR103-M4-L1-clear-review.mp4**, SHA-256 `d29f5989573cd1b0e874f5157b2f884e489d0ccfdc92d339f7bc502d2884e91c`, 45,299,476 bytes, 1080 × 1920, 30 fps, 150.016 s muxed. It supersedes the first review cut. The initial gate crossed the repair sign briefly. The corrected gate stays below the sign throughout its swing. Checked all 4,500 draw calls, mark presence, cue text and barrier bounds. Reviewed decoded frames from every scene of the first cut and checked motion samples after correction. Listened to the first export in consecutive chunks through the end. All 3,600,384 decoded 24 kHz samples of the corrected mix matched exactly, peak 0.666. The 28 captions omit the deliberate holds at 01:20–01:25 and 02:00–02:05. Separate private files share the TR103-M4-L1 prefix with suffixes -captions.vtt, -transcript.txt, -portrait.jpg and -landscape.jpg.

| Required reference | Observed action in corrected export | Teaching consequence |
| --- | --- | --- |
| WhatsApp rectifier clip, path change around 00:09 and 00:17 | 01:10.2–01:13.4. The lowered gate cuts off Jo’s route and the tenth slot changes to an exclamation mark. The repair sign remains visible at 01:12.7. | A single decision to travel too early reverses the outcome despite nine correct responses. |
| Buck converter clip, traveller at 00:05–00:10 and reaction around 00:15 | 00:05.4–00:08.5. Jo walks toward the shop after the ambiguous message. At 01:10.2–01:13.4 her question turns to surprise as the route closes. | Students see the cost of the false-ready decision and why an explicit wait instruction matters. |

Release coordinator to arrange independent academic, rights, accessibility and full uninterrupted visual and listening reviews of the corrected export. Check the original covers, captions, controls, phone legibility and current channel mapping before any approval. Only after approval verify user-initiated sound, captions, playlist placement and lesson return on both destinations. No delivery or credit is implied.
