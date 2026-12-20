# EV101 · Module 1 · Canon and literary forms

Evangelist · Biblical Studies · Reading the Bible in Context · Foundation

The [curriculum](../../proposal/curriculum-data.js) identifies EV101-M1-L1 through L4. All four steps use text. Keep the existing Luke 10 film with EV101-M3-L1. No channel change is needed.

## Outcome and teaching sequence

Learners identify which source can answer a question about a collection, its arrangement or a passage. They support one interpretation with a specific detail and describe a limit.

| Lesson | Task | Evidence |
| --- | --- | --- |
| EV101-M1-L1 | Locate Psalms in two indexes, then compare the entries for Tobit. | Different headings show arrangement. Inclusion or absence from a named list concerns contents. |
| EV101-M1-L2 | Compare tree and chaff in Psalm 1 with Nathan’s story in 2 Samuel. | Identify the two images, then the moment David’s judgement turns back on him. |
| EV101-M1-L3 | Sort six reading questions by the evidence needed. | Contents, arrangement, literary form, contents, literary form, arrangement. |
| EV101-M1-L4 | Check five decisions and write a source-cited reading. | Recognition by a community, different headings, a limited claim about two lists, contrasting images and the judgement Nathan applies to David. Answers in display order are 2, 1, 3, 2, 1. |

## Source notes

- [Sefaria’s Tanakh index](https://www.sefaria.org/texts/Tanakh) groups the Jewish Scriptures under Torah, Prophets and Writings. Locate II Samuel in Prophets and Psalms in Writings.
- The [USCCB Catholic Bible index](https://bible.usccb.org/bible) includes Tobit under Biblical Novellas and Psalms under Wisdom Books. Use the canonical order tab. These headings describe this index.
- [Westminster Confession of Faith, chapter 1, sections 2–3](https://opc.org/wcf.html) gives a Reformed Protestant example. Its Old Testament list includes II Samuel and Psalms and omits Tobit. Do not generalise this one confession to all Christian communities or equate reading a book with affirming its canonical status.
- [Psalm 1:1–4, World English Bible Classic](https://ebible.org/eng-web/PSA001.htm) supplies the comparisons of the tree and windblown chaff. Stability is a proposed reading. No prediction of individual success follows from the exercise.
- [2 Samuel 12:1–7, New American Bible, Revised Edition](https://bible.usccb.org/bible/2samuel/12) distinguishes the rich man in the parable from David in the surrounding narrative. Read the exchange through verse 7 to see how Nathan applies the case.

All lesson summaries are paraphrases. Learners can work from the text and notes without audiovisual material. Ask for the edition, verse, observed detail, interpretation and one limitation. Accept alternative readings supported by the passage. No statement of personal faith or private experience is required.

## Integration and review

Load [ev-first.js](../../proposal/ev-first.js) before campus.js. Place `EVFirst.start` on EV101 alongside the Close reading entry. Use `EVFirst.layout(i)` and `EVFirst.after(i)` for every lesson in EV101-M1, including lesson 1, with one-based numeric indices. Call `EVFirst.mount()` after the DOM is populated. The module uses existing pilot.css styles. Keep the EV101-M3 lookup separate.

Choices receive formative feedback. The written note remains unscored and survives an on-page retry. Changing an answer clears the prior result and download control. Text exports include lesson ID, source links, answers, explanations and any written note. A learner can open the private text file in an editor. The module adds no server submission, storage, import or credit.

In-memory checks covered navigation, the text opening, four disclosures, partial and full scores, whitespace rejection, retries, stale feedback and evidence content. After integration, run `node scripts/check-ev-first.cjs` with the campus Playwright setup or call `verifyEVFirst(t)`. Verify desktop and phone layouts, the keyboard disclosures, downloadable evidence and the return to lesson 1. Human subject and accessibility review remain pending.
