# AI103-M3-L1 · A perfect forecast?

**Private production review only.** Hephzibah Behulah University · AI · Machine Learning · Machine Learning Foundations · Train validation and test splits. The reading remains available at [Lesson 1](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/AI103/AI103-M3-L1). No change to campus routing or any released film. No YouTube ID or admission, certification or academic approval is implied.

## Learner task

An adult learner advises Nia, the fictional East Gate bike dispatcher. Use an eight o’clock count to predict whether zero bikes remain at nine. No van arrives. Keep the dates in order and the three roles distinct. The ten-rule shortcut is a proposed bad method. The eleven-day exercise then compares two specified candidates.

- 00:00–00:30. Watch bikes leave. Define the outcome and the observation time.
- 00:30–00:50. Ask why choosing and scoring a winner on the same mornings can reward chance.
- 00:50–01:15. Count 4, 0, 3, 1, 2 bikes at nine. Four mornings have bikes left, so the majority baseline always predicts bikes left. Think at 01:05.
- 01:15–02:05. Warn Empty at two or fewer bikes. Compare accuracy, keeping the baseline if tied. Validation days 6–8 have pairs (1,0), (3,2), (2,0). Baseline 1/3, warning rule 3/3. Think at 01:50. Selection makes this score inadequate as an independent test.
- 02:05–02:45. Make three calls at 02:15. For 2, 4 and 1 bikes, predict Empty, Bikes left, Empty. Day 9 ends with one bike, a false alarm. Days 10 and 11 end with two and zero. Report 2/3 on the test. One changed answer moves this tiny score by a third of the full scale.
- 02:45–03:00. If day 9 prompts a change, reserve later unseen mornings to test it. [Open the three envelopes](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/AI103/AI103-M3-L2), explain the two scores separately and state one reason the next week could differ. Lesson 3 uses a separate dataset.

The [course records](../../proposal/ai-third.js) supply the invented counts. See [evaluation and temporal splits](https://scikit-learn.org/stable/modules/cross_validation.html) and [data leakage](https://scikit-learn.org/stable/common_pitfalls.html#data-leakage) for method checks. The single later test is an illustration, not a population guarantee.

## Production record

Original illustration, Nia, script, timeline, two covers and captions in [east-gate-film.js](../../proposal/east-gate-film.js). Official supplied HB image. No external soundtrack or reference footage. Synthetic English teacher voice generated locally using [Kokoro-82M v1.0 ONNX](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX), af_heart, q8 WASM, kokoro-js 1.2.1, speed 1.0. No cloned speaker. Verify rights, pronunciation, platform disclosure and usage before release.

Use the existing secure production browser environment with renderer.js, narration.js and east-gate-film.js. Load the official assets/hb-official.jpg. Follow the [existing audio pipeline](../../proposal/narration.js) with MediaBunny 1.66.7 and the registered AAC encoder 1.66.8. For EastGateFilm.narration generate one 24 kHz mono Float32Array per non-null slot. Preserve null slots as silence. Upper-bound each clip peak at 0.86 and reject clips over 4.8 s. The longest reviewed take was 4.4 s. Call renderVisual(logo), then withVoice(visual, clips, media). Use drawCover(ctx, logo) on 1080 × 1920 and 1280 × 720 canvases. Save vtt and transcript as UTF-8. Reproduce the source checks with `node scripts/check-east-gate-film.cjs`.

Private files share the AI103-M3-L1 prefix with suffixes -review.mp4, -captions.vtt, -transcript.txt, -portrait.png and -landscape.png. The MP4 has 48,493,362 bytes and SHA-256 `A0FA653227791BC307C20C1C1A61BD8813AFCE5C66120A6779239204A1594D2F`. No private media is committed here.

## Review evidence

Codex AI faculty reviewer checked 5,400 source frame states and decoded all 5,400 AVC frames for fixed branding region stability. Maximum sampled red-channel mean absolute change versus frame one was 2.89/255 for the logo region and 3.85/255 for the separate University mark. Sampled the decoded action across the story and listened through all 180 seconds in intervals. 1080 × 1920, 30 fps, 180 s picture and 180.011 s decoded mono audio. The 33 timed caption texts match the separate transcript. Silent prediction intervals start at 01:05, 01:50 and 02:15, each lasting five seconds.

| Owner reference | Decoded evidence in this exact master | Learning consequence |
| --- | --- | --- |
| WhatsApp rectifier clip | At 02:18 the three outcomes remain hidden. At 02:23.5 the predictions are fixed. At 02:25.5 the first row switches to a cross when the remaining bike appears. At 02:29 the final two rows have ticks. | Follow the same morning from input to decision to observed outcome. Changing the revealed count changes the correctness marker. |
| Buck converter clip | At 00:02.5 Nia greets riders beside four bikes. By 00:08.8 she looks puzzled at the empty rack. She smiles at 01:42 for validation, pauses at 01:54 and pulls the lock at 02:04. She reacts with wide eyes at 02:32.5 over the one remaining bike. | The character shifts from confidence to surprise as a frozen prediction fails on a later day. |

These observations apply the documented reference criteria. Independent full-motion review against the private references, academic and rights signoff, mobile crop and caption checks and owner release decisions remain pending. A future paired release must check the actual watch link, AI playlist position and return to the same campus lesson before reporting publication.
