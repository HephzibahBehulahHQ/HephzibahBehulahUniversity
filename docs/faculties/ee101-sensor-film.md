# EE101 · Why did the voltage drop?

**Private production review. Hold campus and YouTube publication.** This is an original companion to the [sensor challenge](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/practice/EE101) in Elektroniker, Electrical Foundations. It follows EE101-M4-L4 and connects all four modules. It adds no catalogue lesson, grade or credit. Use the existing Elektroniker playlist only after approval. Keep the independent assignment separate.

## Review copy

Use EE101-sensor-clear-review.mp4, EE101-sensor-clear-review.vtt, EE101-sensor-transcript.txt, EE101-sensor-cover.png and EE101-sensor-cover-wide.png. The earlier unqualified review video and captions are superseded. No review media belong in the site build. Master SHA-256 `68EE885A4385DFCFF7CC955FC9C3C2AF93EF5123E8EB3AEBE3125D9BA17BABB4`, 56,156,051 bytes. The 1080 × 1920 AVC animation has 6,000 frames at 30 fps. The decoded MP4 runs 200.021333 s with a 24 kHz mono AAC voice track. The 36 English cues and four prediction pauses cover the 200-second timeline.

## Study without motion

A student who can apply Ohm’s law should be able to predict how a parallel load changes voltage and source current, then distinguish agreement with a measurement limit from proof of accuracy. Use the ideal DC simulation only. Bee is a cartoon guide. White arrows indicate conventional current direction. Arrow speed and the little dial are illustrative. Read values from the labels and use the calibrated comparison axis for the interval.

- **00:00–00:40** Bee wants to explain a falling output. Rewind to an open switch. In the model a 9 V ideal source drives 3 kΩ above 6 kΩ. The output spans the junction and the zero-volt return. The total is 9 kΩ. The current is 1 mA, giving 6 V across the lower resistor.
- **00:40–01:25** Predict the output before switching. The sensor adds 6 kΩ across the same nodes as the original 6 kΩ. Two equal conductances add, so the lower equivalent is 3 kΩ. Equal upper and lower sections divide 9 V into two drops of 4.50 V.
- **01:25–01:50** Predict the source current separately. Total resistance is now 6 kΩ. Source current rises to 1.50 mA. The two branches take 0.75 mA each, adding to 1.50 mA at the return. The increased drop across the upper resistor accounts for the lower output.
- **01:50–02:45** A fictional meter draws no current and displays 4.48 V. The limit is ±(0.5% of the display + 2 counts of 0.01 V). The positive magnitude is 0.0224 + 0.0200 = 0.0424 V. The interval [4.4376, 4.5224] V includes 4.50 V. The absolute difference of 0.02 V fits within the limit. A systematic offset remains possible.
- **02:45–03:20** Keep the model fixed and change only the display to 4.40 V. Recalculate before revealing the answer. The limit becomes 0.022 + 0.020 = 0.042 V and the interval becomes [4.358, 4.442] V. The prediction is above the upper endpoint. This discrepancy alone cannot identify its cause. Revisit the source value, sensor resistance and meter assumptions.
- **Your turn** In sensor practice, give the two endpoints for 4.48 V, compare the loaded prediction and name one limitation. Save your explanation in the personal practice report. It is ungraded. The independent assignment uses a different circuit.

## Reference gate and evidence

Codex Electrical contributor sampled the exact clear-review master above using the documented reference timings in [the animation guide](../ANIMATED-VIDEO-STYLE.md). The private clips were not replayed for this pass. No reference artwork or audio was reused.

| Required reference | New export and learner inference | Review |
|---|---|---|
| WhatsApp rectifier clip, path changes at 00:09 and 00:17 | 00:12 shows an open sensor path. At 00:55.1–00:56.9 the switch closes and the second highlighted path joins the circuit. At 01:22 the output is 4.5 V. Students can trace the extra load back to the same two nodes. | Sampled. Full human viewing pending. |
| Buck converter clip, traveller at 00:05–00:10 and illuminated result at 00:15 | Bee investigates the drop at 00:00, moves to the virtual switch at 00:40, pulls it at 00:55 and reacts as the branches conduct. At 02:37 the prediction lands inside the interval. At 03:02 the narrower, shifted range excludes it. | Sampled. Full human viewing pending. |

The silent thinking windows are 00:50–00:55, 01:30–01:35, 02:30–02:35 and 02:55–03:00. Initial frame review found a clipped lower endpoint in the transfer case and an overlapping label. The corrected render uses a 4.34–4.54 V axis. Both marks were detected on 52 decoded samples including the opening and final second. Decoded peak was 0.835. All spoken and quiet slots matched the expected activity. The first mix was heard in ten consecutive windows. All six revised lines were heard from the corrected mix. Confirm the pronunciation of “endpoint” at 03:00, perform full final listening and viewing and check accessibility on phones before approval.

## Reproduction and rights

Use the approved official logo in proposal/assets/hb-official.jpg. The vector staging, Bee, captions and script were made for this lesson. No music, recordings or third-party character assets were added. The synthetic English teacher uses Kokoro-82M v1.0 ONNX, q8 WASM, af_heart, speed 1. The source follows the University production renderer and mix. Confirm model, voice, brand, font and distribution rights and applicable disclosures before release.

Use an isolated secure production origin with no member session. Load proposal/renderer.js, proposal/narration.js, proposal/sensor-film.js and proposal/sensor-production.js in order. Decode the official logo as an image. Call `await SensorProduction.produce(logo, console.log)` once per fresh page. The production helper loads the pinned public browser libraries and model, generates the takes and returns local blobs plus two cover canvases. Save them for private review. Keep PCM takes, visual master and timing data private. For this export, generation and muxing ran in stages with identical settings. The helper packages those steps for future renders. Recheck each new file independently.

The scientific basis is the existing [sensor practice](../../proposal/sensor.js), [course evidence guide](../EE101-COURSE-EVIDENCE.md) and EE101-M2, M3 and M4 notes. The meter specification is fictional. Faculty review, voice and rights clearance, complete motion review, platform crops, learner controls and paired release verification remain open. No publication is authorized by this record.
