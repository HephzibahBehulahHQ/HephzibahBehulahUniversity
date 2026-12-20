# PO201-M1 · Electoral systems

Comparative Political Institutions · Applied · PO101 prerequisite · Ten estimated study hours including independent work. Branch `codex/po201-first-study` from `4488948`. Check the [catalogue](../../proposal/curriculum-data.js) before integration.

## Teaching notes

Use the [UK Parliament account of electoral systems](https://www.parliament.uk/about/how/elections-and-voting/voting-systems/) for single-seat plurality and the [European Parliamentary Research Service briefing](https://www.europarl.europa.eu/thinktank/en/academic/EPRS_BRI%282024%29762352) for the 2024 explanation of d’Hondt. The fictional 2030 Bay Council exercise uses those mechanisms in isolation. It models no real election, legal threshold, tie procedure, election forecast or voter recommendation.

1. **PO201-M1-L1.** A candidate with 42 votes beats 38 and 20 without a majority. Ask how a district’s number of seats differs from its voter count.
2. **L2.** Three districts give two wins to A and one to B. Pooled votes are A 100, B 127, C 73. The first three winning quotients are B 127, A 100, C 73. Pooling changes both geography and formula. Keep candidate votes fixed as group votes solely for the comparison.
3. **L3.** B receives seat four with 63.5. A receives seat five with 50. Check independently by listing each total divided by 1 through 5, sorting all quotients and retaining the largest five. The next quotient is B at 127/3. No winning ties occur.
4. **L4.** Check the brief for both method sources, calculation, allocation, limitation and neutral treatment of district representation and proportionality. Extend the exercise by comparing the share of votes and seats for every group as magnitude rises. Name which assumption stays fixed and why the calculations cannot predict political behaviour.

## Future cartoon · Three chairs

A separate L2 plan. At 00:00–00:25 a cartoon tally clerk carries three chairs to three districts. At 00:25–00:55 two chairs go to A and one to B. At 00:55–01:20 a folding map pools the districts. Ask who receives the next chair after B. At 01:20–01:50 the clerk flips B’s divisor to two and reacts as A overtakes B. At 01:50–02:15 C takes the last seat. The clerk checks that the original 300 votes remain accounted for.

| Required reference | Planned parallel | Export evidence |
| --- | --- | --- |
| WhatsApp rectifier | Pooling changes the route from individual contests to one list count | Pending |
| Buck converter | Clerk follows each chair and reacts to a new quotient | Pending |

No export or reviewer. Apply [both gates](../ANIMATED-VIDEO-STYLE.md#mandatory-reference-gate), fact and rights review, official logo, separate continuous watermark, measured runtime at least 120 seconds, captions, transcript, muted and phone checks before release.

## Integration

Load [electoral-systems.js](../../proposal/electoral-systems.js), include it in the build and register `'PO201-M1':window.ElectoralStudy`. Run [verifyElectoral](../../scripts/check-electoral-systems.cjs) on an integrated Playwright page at 320 and 1440 pixels. Both forms export private text files. No submission or credit. Browser, accessibility and academic review remain pending.
