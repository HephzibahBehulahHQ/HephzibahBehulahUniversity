# TR102-M1-L1 · Can we get back on air?

Hephzibah Behulah University · Trading · Faculty of Enterprise, Decisions & Interactive Systems · Finance & Responsible Trading · TR102 Financial Literacy and Risk · Budgets and compounding · [lesson](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/TR102/TR102-M1-L1).

**Private production only.** Nia operates a fictional school radio booth. A mixer repair costs €300 at the end of year three. The microphone reacts as Nia tests what the budget can support. Track how a change of credit base or transfer timing changes the decision. There is no real offer or forecast. No charges, taxes, price changes or withdrawals are modelled.

[Editable animation](../../proposal/radio-club-film.js) · [English VTT](tr102-radio-club.vtt) · [reading transcript](tr102-radio-club.txt) · [independent check](../../scripts/check-radio-club-film.cjs) · [course case and assessment](../../proposal/budget.js)

## Story and method

| Start | Picture, teacher and prediction |
| --- | --- |
| 00:00 | Nia listens to dead air. The €300 quote appears opposite a silent microphone. Separate the opening fund from the annual operating budget. |
| 00:42 | Let the learner compute €550 less €500. Slide the €50 surplus across after the credit. |
| 01:36 | Predict year two’s credit. Nia traces €10 from opening cash, €5 from the earlier transfer and €1 from the previous credit. |
| 02:24 | Predict repair feasibility. Nia reacts to the €298.60 result and the €1.40 shortfall. |
| 03:00 | Switch off credit on earlier credits while retaining credits on prior transfers. The lost €3.60 isolates the compounding effect under the standard schedule. |
| 03:36 | Restore the original rule. Move each transfer before the credit, conditional on cash already being available after costs are reserved. |
| 04:48 | Pause on whether future receipts are available. At 0% both schedules close at €250. |
| 05:12 | Restore 10% and transfer at year end. Reduce annual costs to €499. Hold at 05:24, then show two, one and zero additional credit rounds for the three extra euros. |
| 05:42 | The meter and microphone come alive when the revised fund clears €300. The closing question changes to the chess club and its separate €260 target. |

## Non-motion route and answer key

Start with €100 and add a single transfer each year. Under the standard rule the fund earns 10% on its opening balance, rounding each credit to the nearest cent with half cents rounded up. Transfer the surplus after that credit. Keep amounts as integer cents for the calculation. The meter and moving tape illustrate direction and sequence. Read amounts from the labels.

| Scenario | Year 1 close | Year 2 close | Year 3 close |
| --- | ---: | ---: | ---: |
| Standard, €50 transferred at year end | €160 | €226 | €298.60 |
| Exclude earlier credits from each base | €160 | €225 | €295 |
| €50 transferred at year start | €165 | €236.50 | €315.15 |
| 0% with either €50 schedule | €150 | €200 | €250 |
| Cost cut, €51 transferred at year end | €161 | €228.10 | €301.91 |

The annual cash surplus is €50. In the standard case €250 of principal plus €48.60 of credits gives €298.60. Removing credit on prior credits leaves €45 in credits. The €3.60 difference is distinct from the €16.55 gain when timing changes. Advancing each transfer gives it one extra credit round worth €5, which then grows for two, one or zero more rounds. The three effects are €6.05, €5.50 and €5. The early schedule requires actual advance receipts. At year end the €1 annual saving adds €1.21 + €1.10 + €1 = €3.31.

1. Reconstruct the [worked example](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/TR102/TR102-M1-L2). Explain why gross receipts cannot all enter the fund.
2. In [guided practice](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/TR102/TR102-M1-L3), compare the original timing schedules, then vary the cost and isolate timing at zero percent. Document the changed input each time.
3. In the [existing formative assessment](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/TR102/TR102-M1-L4), the chess club opens with €200, receives €320, spends €300, earns 5% on opening balances and needs €260 after year two. Show both years and explain how much of the second credit comes from the first. Cite the case and an assumption. No private finances or submission.

**Reviewer key.** The transfer is €20. Year one closes at €230 after €10 credit. The next credit is €11.50 including €0.50 on the first credit. Close at €261.50, pay once and retain €1.50. Playback is not a pass.

## Production and review

Run `node scripts/check-radio-club-film.cjs`. For a private production page load [renderer.js](../../proposal/renderer.js), [narration.js](../../proposal/narration.js) and radio-club-film.js, in that order. Decode [the University logo](../../proposal/assets/hb-official.jpg). On a secure origin with WebCodecs and network access to the established production dependencies, explicitly call `await RadioClubFilm.master(logo, console.log)`. This returns narrated AVC/AAC MP4 bytes. Use `drawCover(ctx,logo)` on 1280 × 720 or 1080 × 1920 canvases. Save the original Nia and microphone covers separately. Keep the master and source with the reviewer.

Production uses synthetic English teacher audio, Kokoro-82M v1.0 via kokoro-js 1.2.1, q8 WASM, af_heart, 24 kHz mono. Each take begins 0.1 s into a six-second slot. Reject a take over 5.8 s after bounded speed retries. No truncation. Five silent prediction holds have no spoken VTT cue. The film burns in teacher text, the official logo and a separate University watermark. Check for duplicate caption display when configuring the player. Keep playback user initiated.

| Required reference | Specific check in this cut | Release finding |
| --- | --- | --- |
| WhatsApp rectifier clip · change redirects action | 01:00 and 03:48–04:24. Follow the control, active order and changed base from credit-first to transfer-first. Verify the effect is clear muted. | Full decoded review pending |
| Buck converter clip · expressive traveller and consequence | 00:00 host’s goal, 02:24 prediction, 02:30–02:42 surprise at the shortfall, 05:42 restored waveform and reaction. Verify timing and visibility of the answer. | Full decoded review pending |

Automated checks compare ledger results against the campus, exercise all 10,800 frame calls, verify cue boundaries and reject malformed clips. A headless Edge visual encode produced 360 seconds at 1080 × 1920 and 30 fps. The first English timing pass measured 55 takes and a maximum 5.075 s. These checks cannot establish speech clarity or final approval.

Before release record exact master digest, reviewer, complete listening and visual timestamps, observed actions and inferences, corrections and recheck. Confirm academic alignment, branding on all frames, phone legibility, narration and asset rights, captions, transcript, both covers and owner approval. Follow [reference gates](../ANIMATED-VIDEO-STYLE.md) and [publishing instructions](../YOUTUBE-PUBLISHING.md). Use only the [Trading playlist](https://www.youtube.com/playlist?list=PLQI_nXKGgF40), after coordinator approval. Preserve existing films. No channel change, assigned watch ID or deployment in this work.

## Private review package

TR102-M1-L1-review.zip · 107,035,770 bytes · SHA-256 `E9ECE8F6D057531983514134C5E6C65C9F76743A9E65E2A966A96371EC8FFFA1`. Six root entries matched their source digests. Extract together and open watch.html. The offline player starts paused. Timestamp controls and layout were tested in Edge at widths 375 and 1280.

TR102-M1-L1.mp4 · 102,518,485 bytes · SHA-256 `6804E33719D402523502561FDD5D3D54A460F98920419C604856669BE9883968`. Decoded 1080 × 1920, duration 360.021333 seconds including AAC padding. Peak amplitude 0.768. All 55 speech slots had signal, and only the five expected prediction slots were silent. Sixteen settled video samples were inspected, including the prediction at 02:25, shortfall at 02:34, restored waveform at 05:46 and chess target at 05:59.6. Sampling does not replace full listening and visual reference review. Keep the release holds above.
