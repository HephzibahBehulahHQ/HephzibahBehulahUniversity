# TR102-M3 · Cash at the deadline

Branch `codex/tr102-liquidity-threshold` from `4fdfe89ac1ed5910a223304c2f39276d5b3c3024`. Trading faculty handoff for coordinator integration into the shared log.

- L1 retains the existing classroom film, links and placement. No new film, upload or media changes.
- L2 teaches how a running balance gives an exact opening threshold. In this fictional no-borrowing case, each balance is opening cash plus cumulative receipts minus cumulative payments. The first outflow is positive in amount, so required opening cash equals the largest cumulative excess of payments over receipts. Retain cents until rounding up for the whole-euro input.
- L3 exposes both day 3 events for split payments. Compare €233 and €234 with delayed collection. The €0.60 gap becomes a €0.40 surplus at the deadline. The till models projected cash only.
- L4 keeps the four scored self-check choices. The separate written task asks for two timelines. Look for an explanation of how two identical closes can mask different cash needs. Give feedback on event order, arithmetic and use of L2. A missing explanation deserves a revision even if all four choices are correct. No academic credit, submitted record or network upload. Download individual attempts as private text before navigating away.

## Evidence and next checks

Files are this note, `proposal/trading.js` and `scripts/check-trading.cjs`. JavaScript syntax checked in memory. Compared the ledger against independent event accumulation for openings 0/130/184/10000, orders 1/3/99/120/180/10000, bills 0/30/50/10000, receipts 0/40/60/10000, both timings and all four plans. All 3,072 rows matched for low, close and minimum. Simulated form checks covered blank notes, 3/4, clearing stale feedback, retry to 4/4 and exported answer evidence. The second bakery closes at €17.60 either way. Minimum opening cash is €152.40 when paid before collection and €112.40 when collection comes first.

Coordinator to run `node scripts/check-trading.cjs` with CAMPUS_BASE_URL pointing at the integrated campus and PRODUCT_TEST_CHROMIUM set to the browser. Actual browser checks at 320 and 1440, keyboard and download behaviour, shared catalogue regression, classroom and playlist verification, academic review and release are pending.
