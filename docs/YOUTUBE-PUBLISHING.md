# One channel, five faculty playlists

Use one public YouTube playlist per faculty. Publish each video once, in its faculty playlist. Put department, course, module and lesson in the description and link back to its campus lesson. Do not create public playlists for lower levels. The campus owns that hierarchy.

The official classroom is [Hephzibah Behulah University](https://www.youtube.com/@HephzibahBehulahUniversityHQ), channel ID `UCmeYrGHoxEQHF2WBtL4x88w`. Verify this ID before any uploads or edits. Run `scripts/check-classroom-links.cjs` against the built site.

## Channel Home

Keep one multiple-playlist section first, titled **Hephzibah Behulah University • Five Faculties**. Include only these lists, in this order.

1. [⚡ Elektroniker | Faculty of Electrical, Automation & Design | HBU](https://www.youtube.com/playlist?list=PLD_6dskYLKwI)
2. [📈 Trading | Faculty of Enterprise, Decisions & Interactive Systems | HBU](https://www.youtube.com/playlist?list=PLQI_nXKGgF40)
3. [🤖 AI | Faculty of Computing, Data & Cybersecurity | HBU](https://www.youtube.com/playlist?list=PLTZsxPtNpuyw)
4. [✝️ Evangelist | Faculty of Biblical Studies & Community | HBU](https://www.youtube.com/playlist?list=PLJ9hLccyuX10)
5. [🏛️ Politics | Faculty of Civic Leadership & Policy | HBU](https://www.youtube.com/playlist?list=PLQ4bnZDw_U6w)

Treat personal playlists as out of scope. Never publish private saved videos to fill a faculty. Verify the order in a signed-out browser. YouTube may hide empty playlists. Keep each faculty in catalogue order by department, course, module and lesson. Use manual ordering for out-of-sequence releases.

## Public release check

Before release, run `node scripts/check-classroom-docs.cjs` to check the official channel ID and mapped links across agent instructions, teaching notes and the README. Run `node scripts/check-ev101-captions.cjs` to compare actual English cues with the campus transcript.

Run `node scripts/check-public-faculties.cjs` with the same Playwright and PRODUCT_TEST_CHROMIUM setup as the campus check. This opens a fresh signed-out English browser, verifies the Home shelf title and order, then compares lesson codes and video IDs in each playlist to the shared classroom map. Keep each faculty’s map rows in intended playback order. Add each new lesson to that map once.

Use this as a manual release check. If YouTube shows a challenge, a different layout or a stale result, review the public pages before changing content. The header total can differ from the actual list. Compare individual IDs. Check uncoded videos, caption accuracy, thumbnails, playback and return links separately. The script only inspects visible coded titles and does not play videos.

## Narrated releases

Before uploading a new film, complete the [narration gate](ANIMATED-VIDEO-STYLE.md#narration-gate). Verify the friendly English teacher voice and captions after processing. Preserve earlier publications.

## Metadata template

- Title — a specific question or outcome followed by the course code and lesson number.
- Description — one accurate learning outcome, the direct campus lesson URL, Hephzibah Behulah University, the full faculty / department / course / module / lesson path, sources and timed chapters.
- Artwork — original lesson-specific headline and focal image. Avoid misleading claims. Use the finished portrait cover in assets for vertical releases and a landscape composition for wide placements.
- Media — animated, educational, at least two minutes, burnt-in official logo and University watermark throughout, timed captions and a transcript. Follow the subject and rights checks in AGENTS.md.
- Release — verify intended audience, language, captions and the exact faculty playlist before publishing. Test the public watch page and its playlist. Add the verified ID to videoIds in campus.js. Keep the campus player and transcript accessible when YouTube is unavailable.

## Current teaching map

| Faculty | Department | Lesson | Campus |
| --- | --- | --- | --- |
| Elektroniker | Electrical Foundations | EE101-M1-L1 | [Where did half the current go?](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/EE101/EE101-M1-L1) |
| Elektroniker | Electrical Foundations | EE101-M2-L1 | [Why not 2.5 volts?](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/EE101/EE101-M2-L1) |
| Elektroniker | Electrical Foundations | EE101-M3-L1 | [Series or parallel?](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/EE101/EE101-M3-L1) |
| Elektroniker | Electrical Foundations | EE101-M4-L1 | [Is 3.32 V close enough?](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/EE101/EE101-M4-L1) |
| Elektroniker | Electrical Foundations | EE101-M4-L2 | [Can both meters be right?](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/EE101/EE101-M4-L2) |
| Trading | Finance & Responsible Trading | TR102-M3-L1 | [The fee you forgot](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/TR102/TR102-M3-L1) |
| AI | Machine Learning | AI103-M4-L1 | [The model saw the answer](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/AI103/AI103-M4-L1) |
| Evangelist | Biblical Studies | EV101-M3-L1 | [Who acted as a neighbour?](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/EV101/EV101-M3-L1) |
| Politics | Civic Education & Institutions | PO101-M2-L1 | [Who decides on a federal bill?](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/PO101/PO101-M2-L1) |
| Evangelist | Ministry & Community Care | EV104-M1-L1 | [The eight-minute family meeting](https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/lesson/EV104/EV104-M1-L1) |

## Verified public videos

- [EE101-M1-L1](https://www.youtube.com/watch?v=iqPi6QzjJNc)

- [EE101-M2-L1](https://www.youtube.com/watch?v=-bDupEVb2YE)
- [EE101-M3-L1](https://www.youtube.com/watch?v=pyHzyXwxcwY)
- [EE101-M4-L1](https://www.youtube.com/watch?v=qKt9MPqC8zc)
- [EE101-M4-L2](https://www.youtube.com/watch?v=Ykqe205TCK0)
- [TR102-M3-L1](https://www.youtube.com/watch?v=YPXaEjYZw4Q)
- [AI103-M4-L1](https://www.youtube.com/watch?v=k1e8-N1s51k)
- [EV101-M3-L1](https://www.youtube.com/watch?v=3koYXuQ5_f4)
- [PO101-M2-L1](https://www.youtube.com/watch?v=_1TEUf4z5tY)
- [EV104-M1-L1](https://www.youtube.com/watch?v=yHa4u9hYN3k)
