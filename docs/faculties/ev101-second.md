# EV101 · Module 2 · Historical context

Evangelist · Biblical Studies · Reading the Bible in Context · Foundation

The [curriculum](../../proposal/curriculum-data.js) identifies EV101-M2-L1 through L4. These four lessons use text. The existing Luke 10 film stays with EV101-M3-L1. No channel change is needed.

## Outcome

Learners test a fictional exhibition caption against two ancient accounts in translation and one modern reference article. A defensible label cites a verse and a line, explains one parallel, and states a limit. The question concerns the reach of historical evidence. Personal belief is outside the assessment.

## Source record

1. [Ezra 1, New American Bible, Revised Edition](https://bible.usccb.org/bible/ezra/1). Separate the narrator in verse 1, the reported proclamation in 2–4 and the response in 5–11. Use verses 7–8 for the transfer of temple vessels. Keep the modern notes beneath the chapter distinct from the numbered verses.
2. [Cyrus Cylinder translation at Livius](https://www.livius.org/sources/content/cyrus-cylinder/cyrus-cylinder-translation). Use the numbered lines 30–33. Susa occurs in line 30, the return of divine images and inhabitants in 32 and Marduk in 33. These lines do not name Jerusalem. Identify the royal voice and distinguish the translation from the website’s introduction.
3. [Encyclopaedia Iranica, The Cyrus cylinder](https://www.iranicaonline.org/articles/cyrus-iv/). Use this modern reference for the Akkadian inscription on clay, its Babylonian setting and the conquest in 539 BCE. A date for the conquest cannot establish the date of composition of Ezra.

The school exhibition and proposed caption are fictional. The lesson paraphrases the sources. A shared theme can illuminate the setting without establishing identical wording. The silence of a short extract about Jerusalem cannot disprove the account in Ezra. Avoid generalizing from the royal account to every displaced community.

## Teaching and assessment

| Lesson | Task | Evidence |
| --- | --- | --- |
| EV101-M2-L1 | Give each source a job and date the event. | A card with speaker, place, action, verse or line and one open question. |
| EV101-M2-L2 | Repair the exhibition caption. | Separate royal claims about sacred images from the account of temple rebuilding and vessels. |
| EV101-M2-L3 | Sort six claims by the assigned extracts. | Ezra, cylinder, neither, neither, cylinder, Ezra. |
| EV101-M2-L4 | Check five choices and write an exhibition label. | In order, the conquest, Jerusalem and Susa, the reference article, a restoration theme, and the limits of silence. Display positions are 2, 1, 3, 2, 1. |

Read each label for two source names, one verse, one line, an accurate comparison and a limit. Ask which claim a visitor could check. Accept a different comparison if its sources support it. Only choices receive a numerical self-check. No grade or credit is issued. A retry preserves the written label on that page. Changes clear stale feedback. Private plain text exports contain source links, answers, feedback and any label. Open them with a text editor. No server save, submission or import is provided.

## Coordinator handoff

Load [ev-second.js](../../proposal/ev-second.js) before campus.js. Place `EVSecond.start` on EV101 alongside the other module entries. Route EV101-M2 only through `EVSecond.layout(i)` and `EVSecond.after(i)` with numeric values 1–4. Call `EVSecond.mount()` after the DOM is populated. Reuse pilot.css.

In-memory checks covered navigation, three source links, the four panels, partial and full scores, whitespace validation, retries, stale feedback and text evidence. After integration, run `node scripts/check-ev-second.cjs` with the campus Playwright setup or call `verifyEVSecond(t)`. Verify desktop and phone layouts, the keyboard disclosures, downloadable evidence and the return to lesson 1. Human subject and accessibility review remain pending.
