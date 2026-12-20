# How a wrong answer passes the test

Hephzibah Behulah University · AI · Computing, Data & Cybersecurity  
Programming & Software Systems · Foundation to Applied Practice  
AI101 Python and Computational Thinking · M1 Values and expressions · AI101-M1-L1  
[Catalogue v0.2.0](../../curriculum/catalogue.json) · Companion script 1 · Planned 06:24 · English

## Teaching brief

An adult beginner can follow this story without a Python installation. The question is whether conserving a count can certify the output of an integer packing program. At the end, learners should be able to construct a counterexample, state both conditions on quotient and remainder, justify uniqueness and distinguish a bounded test from a general argument.

The school desk, characters and data are fictional. Use the same 47 plus 6 delivery, size eight and 34-at-six assessment as the [values module draft](https://github.com/HephzibahBehulahHQ/HephzibahBehulahUniversity/pull/64). The original companion expands the case into a study of program correctness. Deterministic Python operations provide the method. No learning model or real records are involved.

## Picture and narration plan

Use 1920 × 1080 at 30 fps for this horizontal classroom episode. Keep the table, pack rail, loose tray and two independent check cards in stable positions. Pip wears a distinctive folded-paper badge and works at the desk throughout. Animate individual moves with a count-preserving layout. Use expressive eyes and hand movements for the mistaken count, the challenge and the repair. Avoid baby talk. Keep each formula on a separate line. Pair every colour change with a shape and a readable word. Frame the arithmetic as a program specification.

One warm teacher speaks all quoted lines below. The unquoted direction describes a non-motion reading alternative and the intended visual action. The 24 intervals are planning marks. Use natural pacing, notice the marked prediction pauses and retime to the recorded voice. Split the spoken track into short synchronized captions at phrase boundaries. Do not put an entire interval into one cue. Include meaningful sounds, allow reading time and keep captions away from code, controls and both marks. The quoted lines form the draft transcript. Verify the transcript against the final audio.

### 00:00–00:16

Pip, an adult campus events organiser, scans two conflicting packing slips. A queue of six club representatives advances. Pip’s eyebrows shoot up.

> Pip has fifty-three badges and six teams waiting. One program says six full packs. Another says five. Both reports account for every badge. Which program would you trust, and how would you test it?

### 00:16–00:32

Track one badge from the loose tray into the eighth slot of a pack. Lock a brace around its eight compartments.

> Each team needs exactly eight badges. Pip has to make as many complete packs as possible. Let’s turn that last phrase into a precise requirement a program can check.

### 00:32–00:48

Pip labels two input boxes “count” and “size”. An empty pack marked zero folds flat. Pip replaces it with an eight-slot tray.

> Our inputs are whole numbers. The badge count can be zero. The pack size must be positive. If a pack held zero badges, asking how many packs fit would make no sense.

### 00:48–01:04

Pip slides two quoted tags together. Show `"47" + "6"` and then `"476"`. Pip looks from the long label to the small tray.

> The first delivery lists forty-seven. The next lists six. Watch what happens if those entries are text. Python joins the characters, giving the string four seven six. That label still needs interpreting.

### 01:04–01:20

Remove the quotation marks as Pip switches to the supplied integer values. Highlight `badges = 47 + 6` followed by `size = 8`.

> With integers, plus means addition. Python works out forty-seven plus six, then gives the result the name badges. We now have fifty-three badges. The name size holds eight.

### 01:20–01:36

Pip divides a paper drawing of a pack at the fifth slot. Label `53 / 8` and `6.625`. A waiting representative shakes their head at the partial pack.

> Ordinary division gives six point six two five. That tells you how many pack lengths the badges fill. But a team cannot collect five eighths of a complete pack.

### 01:36–01:52

Pip closes six packs along a rail. Animate the code line `packs = badges // size`. Keep the loose pile visible.

> In Python, two forward slashes mean floor division. With our nonnegative count and positive size, this returns the number of full packs. Six times eight uses forty-eight badges.

### 01:52–02:08

Move the five remaining badges into a shallow tray. Pip places `loose = badges % size` beside it. Show the output `6 5`.

> The percent symbol here means remainder. It gives the five badges left after packing. Our two answers are six full packs and five loose badges. Can we verify them without repeating the division?

### 02:08–02:24

Pip feeds six labelled blocks of eight and five dots through an adding counter. It lands on 53. Label `n = q × s + r`.

> Call the original count n, the pack size s, the complete packs q and the remainder r. Multiply packs by size and add what’s loose. The result must equal the original count.

### 02:24–02:40

Pip reopens the sixth pack. Eight badges spill into the five loose ones. The total counter stays at 53. Pip freezes, then points at the crowded tray.

> Here’s the trap. Pip just opened one full pack. Five packs now sit beside thirteen loose badges. Does the total check catch the mistake? Take a moment to calculate.

### 02:40–02:56

Hold four seconds for a response while Pip counts five groups. Reveal `5 × 8 + 13 = 53`. The sixth representative is still waiting.

> Five times eight plus thirteen is fifty-three. The check passes. We preserved every badge and lost a complete pack. A correct total alone cannot certify this result.

### 02:56–03:12

Pip aligns a transparent eight-slot tray over the loose pile. Eight badges fit. Mark `0 ≤ r < s` and trace the strict upper edge.

> What else must be true? The loose count cannot be negative. And it has to be smaller than one pack. Thirteen breaks that second rule. Eight loose would break it too.

### 03:12–03:28

Pip slides eight badges back to the waiting team and resets the loose counter to five. Show both checks independently with labelled ticks.

> Move eight back into a pack. Six packs and five loose now pass both checks. But are we just lucky with fifty-three, or can both checks identify a unique answer every time?

### 03:28–03:44

Replace the numbered trays with two general candidate rows. Keep `n` and `s` fixed. Pip puts one extra complete pack onto the lower row.

> Imagine two different answers for the same inputs. Suppose the second has at least one more full pack. To keep the same total, its loose count must drop by at least one pack size.

### 03:44–04:00

Pip moves a pointer along the remainder scale from zero through seven. An eight-step move drops beyond the left end. Zoom back to the symbolic scale `0 … s − 1`.

> Yet every allowed loose count lies between zero and one less than the size. Even the largest possible gap between two legal remainders is too small to pay for that extra pack.

### 04:00–04:16

Pip overlays the candidate rows. Identical pack counts line up. The loose counts snap into alignment under the fixed total.

> So the two pack counts must agree. And once the pack count is fixed, the total fixes the loose count. We’ve shown why at most one pair can satisfy both requirements.

### 04:16–04:32

Show `q = n // s` and `r = n % s` on two readable lines. Pip places the results under the two conditions.

> Python’s integer floor division and remainder give us that pair for every allowed input. The equations explain what counts as correct. Now we can test a different implementation against those requirements.

### 04:32–04:48

Pip picks a tray of sixteen badges and an eight-slot pack. The faulty output reads `1, 8`. Show both checks with blank answer boxes.

> Try an exact multiple. Sixteen badges, eight per pack. A second implementation reports one pack and eight loose. Which check fails? What should the program have returned?

### 04:48–05:04

Give four seconds to predict. Pip closes the second tray, grins and points to `2, 0`. Keep `8 < 8` marked false in words.

> The total passes. Eight is not smaller than eight, so the remainder check fails. The correct result is two packs and zero loose. The equality case matters.

### 05:04–05:20

Pip advances a badge counter through 7, 8 and 9. On each change, show one pair at a time. Leave the final three-row table visible.

> Try seven, eight and nine. You should see zero packs and seven loose, then one pack and zero loose, then one pack and one loose. These inputs sit just around the first boundary.

### 05:20–05:36

Pip scrolls a compact tick chart labelled “501 counts × 50 sizes”. A separate row shows 25,050 expected checks. Label it “Planned test”.

> Extend that idea to the practice lab. Counts run from zero through five hundred. Sizes run from one through fifty. That gives twenty-five thousand and fifty input pairs. Check both conditions for every pair.

### 05:36–05:52

Pip circles the tested rectangle on an expanding number grid. A point at count 501 appears just outside. The rest of the grid remains unmarked.

> A clean run would give evidence for that entire rectangle of inputs. It would tell you nothing directly about five hundred and one. That’s the difference between checking a finite set and proving a general claim.

### 05:52–06:08

Pip changes the labels to “34 badges” and “6 per pack”. A clerk offers `4, 10`. Pip hands the viewer two blank check cards.

> Now change the pack size. Thirty-four badges, six per pack. The desk reports four packs and ten loose. Write both checks, repair the answer and explain why no second legal answer can exist.

### 06:08–06:24

Pause four seconds while Pip arranges four trays. Move six of the ten loose badges into a fifth tray. Show `5 × 6 + 4 = 34` and `0 ≤ 4 < 6`. End on the lesson ID and a moving cursor.

> Five packs and four loose. Both checks pass. Try zero badges and the first exact pack in the lesson. Explain what your tests can establish.

## Accompanying Python exercise

The learner can inspect the code on paper or run this separate extension in Python 3. The campus module 1 download introduces the expressions. This exercise previews loops and tests from later modules. For the proof, restrict the candidates to whole pack and loose counts for integer n ≥ 0 and integer s > 0. For the code, the supplied ranges enforce the input assumptions.

```python
checked = 0
for n in range(501):
    for s in range(1, 51):
        q = n // s
        r = n % s
        if n != q * s + r or not (0 <= r < s):
            raise AssertionError((n, s, q, r))
        checked += 1
print(checked)
```

**Expected result** — 25050. The upper endpoint of each range is excluded. Ask the learner to write a prediction before running the program. In a separate trial, insert the following lines immediately before the condition at the same indentation as the assignment to r.

```python
if q > 0:
    q -= 1
    r += s
```

**Expected counterexample** — The first failure in this loop order is (1, 1, 0, 1). The total still equals one, but the remainder equals the pack size. Removing the remainder bound would let every deliberately altered pair pass. Remove the three inserted lines and restore both checks for the final run. Keep the changed line, the first failure, a corrected pair, the tested domain and a reasoned limitation. Only describe a run as observed after recording actual interpreter output.

### Non-motion answer key

| Input count | Pack size | Full packs | Loose | Interpretation |
|---:|---:|---:|---:|---|
| 53 | 8 | 5 | 13 | Conserves the total but leaves a full pack in the loose tray |
| 53 | 8 | 6 | 5 | Both conditions hold |
| 16 | 8 | 1 | 8 | Fails the strict bound at equality |
| 16 | 8 | 2 | 0 | Exact multiple |
| 0 | 8 | 0 | 0 | Empty input |
| 7 | 8 | 0 | 7 | Just below one pack |
| 8 | 8 | 1 | 0 | First exact pack |
| 9 | 8 | 1 | 1 | Just above one pack |
| 34 | 6 | 4 | 10 | Transfer case fails the remainder test |
| 34 | 6 | 5 | 4 | Corrected transfer case |

For two solutions with the same n and s, subtract their reconstruction equations. The absolute difference of their remainders would equal s times the absolute difference of their quotients. The former is smaller than s. The latter is either zero or at least s. Both differences must therefore vanish. Python supplies a solution for the stated inputs. A bounded run alone does not establish that fact for arbitrary inputs.

**Further transfer** — A venue reports seven full rows and eleven standing guests from 81 guests with ten seats per row. Assume every possible seat should be filled before counting anyone as standing. Explain why conservation alone accepts the report and give the unique corrected pair. Expected reasoning gives 7 × 10 + 11 = 81, yet eleven can fill another row. Eight full rows and one standing guest satisfy both conditions. State why reserved seats would change the model.

## Source and production record

The [Python tutorial](https://docs.python.org/3/tutorial/introduction.html) supports text concatenation, numeric expressions and operator meanings. The [Python expression reference](https://docs.python.org/3/reference/expressions.html#binary-arithmetic-operations) specifies integer floor division, remainder and reconstruction. The [control flow tutorial](https://docs.python.org/3/tutorial/controlflow.html#the-range-function) explains excluded range endpoints. The examples, proof presentation, character direction and voice copy are original.

**Thumbnail brief** — Pip holds the overcrowded tray next to an illuminated total of 53. Outline an empty eight-slot pack beside the tray. Title “Both totals match?” Keep the face, two reports and official branding legible at small size.

**Release mapping** — Target [AI faculty playlist](https://www.youtube.com/playlist?list=PLVMbjellWDTI) and [campus lesson](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/AI101/AI101-M1-L1). Verify the integrated campus route and teaching exercise before linking. Preserve the existing playlist and video order. No watch ID, media export, upload or publication is claimed. Keep the module 1 assessment formative.

**Visual and narration gates** — Follow the [mandatory reference and voice reviews](../ANIMATED-VIDEO-STYLE.md) and [publishing instructions](../YOUTUBE-PUBLISHING.md). Use original animation sources and licensed audio. Burn in the official HB logo at its original aspect ratio and a separate readable Hephzibah Behulah University watermark on every frame. Verify both marks throughout cuts and on phone crops. Keep a clean audio mix, review full playback with sound and muted, document voice rights and disclose synthesis when used. Retain the editable source, production master, narration, captions and corrected transcript. No autoplay audio.

| Required reference | Planned comparison | Evidence from final export |
|---|---|---|
| WhatsApp rectifier clip | Compare route changes near 00:09 and 00:17 with the reopened pack at 02:24 and the repair at 03:12. The visible badge transfer should explain why only one check changes state. | Pending |
| Buck converter clip | Compare the traveller at 00:05–00:10 and the visible result near 00:15 with Pip moving the badges, reacting to a passing total and recovering the sixth pack at 02:24–03:28. | Pending |

**Hold publication** until both rows pass with actual observed times and learner inferences. Record reviewer, exact export, measured runtime of at least 120 seconds, voice and sound review, academic and rights checks, timed subtitles, non-motion access, code output, corrections, thumbnail and signed-out checks on both destinations. Review each final cut after edits. The script and timing plan do not count as export evidence.
