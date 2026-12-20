# TR204 · City Logistics and Interactive Scenario Design

Trading · Interactive Games & Simulation · Applied · prerequisite TR104. The catalogue suggests 40 hours over five to eight weeks, including reading, testing, revision and independent design. [Blue Arch](../../proposal/tr204.js) is an original text-based district. No third-party game assets, accounts, timers or external software are needed. All routes, times and playtest observations are fictional.

## Learning sequence

| Module | L1 · reasoning | L2 · worked case | L3 · experiment | L4 · independent evidence |
|---|---|---|---|---|
| TR204-M1 Routes and constraints | Directed legs, service windows and feasibility | Enumerate both visit orders | Test dispatch delays and a one-way detour | Explain a boundary case |
| TR204-M2 Agent and vehicle states | Events, guards and identity invariants | Trace failed and accepted commands | Dispatch, refuse, recover and return | Write a negative test |
| TR204-M3 Accessibility and controls | Equivalent input and feedback | Compare the same refusal across displays | Try compact and guided modes | Specify a keyboard regression and further checks |
| TR204-M4 Scenario evaluation | Matched observations and order effects | Reconcile gains and reversals | Audit missing evidence and refusals | Produce an original scenario specification and recorded playtest |

## Tutor calibration

1. Score the start of service, including equality. Arcade first yields 13 travel minutes but misses Bindery. Bindery first takes 19 travel minutes and qualifies. Both return at 23. Delay plus the B → A detour can total two minutes before the latter order fails. The [time-window routing reference](https://developers.google.com/optimization/routing/vrptw) supports the formulation. Two orders are enumerated directly.
2. Load, B, Serve, A, Serve, Return. Expect minutes 0, 7, 9, 15, 17, 23. Try a second load, premature return and duplicate service. Compare identities and timestamps before and after each refusal. Use [W3C state-machine terminology](https://www.w3.org/TR/scxml/) as a conceptual reference. The implementation uses JavaScript.
3. Preserve the same command order across displays. Guided mode adds hints. No mode changes clock rules. Check [keyboard operation](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html), [status feedback](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) and [target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html). Production review still needs assistive technology and [user evaluation](https://www.w3.org/WAI/test-evaluate/involving-users/).
4. The eight illustrative pairs yield three gains, one reversal, four ties and a net increase of 25 percentage points. Removing case six raises this to about 42.86 points across seven complete pairs. These are descriptive differences using [matched observations](https://www.itl.nist.gov/div898/handbook/eda/section3/eda353.htm). No statistical significance or real participant result is claimed.

Ask for the learner’s base trace and an original scenario revision with a testable prediction. Keep predicted outcomes separate from recorded commands and the supplied fictional pairs. Document mode order, input method, one refusal, a recovery and a reason to revise. The final written brief is self-reviewed. Four selected answers per module provide formative feedback only.

## Integration and verification

Load proposal/tr204.js before campus.js and map TR204-M1 through TR204-M4 to window.TR204M1 through window.TR204M4. Each exposes start, layout(n), after(n) and mount(). Shared integration and publication remain with the coordinator.

Signed-out Edge with in-memory registration passed at 320 and 1440 pixels. Repeat after integration.

- Enter #/course/TR204 and traverse all sixteen lessons. Expand the worked questions with Enter. Check page width.
- Compare both orders across six dispatch times and five detour values. Check the return minute and feasibility independently of the displayed trace.
- Try premature travel, a duplicate load, pending-stop travel, an early return, repeated service and travel to a delivered stop. Check six refusals among twelve commands, the unchanged error states and the completed B-first pass. Then test the A-first miss and the post-completion guard.
- Repeat the twelve commands in both modes using Enter and Space. Compare every history item and confirm retained focus. Check command targets at least 44 CSS pixels in both dimensions and the 30-command cap. A 320-pixel visual inspection showed the focused Return button, rejection and recovery hint.
- Compare both evidence settings in all three order groups. Check refusal totals and paired differences. Keep and export cases, reject duplicate snapshots and reopen the text records. Confirm lesson ID, command order, notes and sources.
- Test unanswered choices and missing writing. Score a 3/4 attempt, change an answer and retry to 4/4. Verify a later edit clears the old score from the download.

Work in the tab clears on leaving. A downloaded text record opens in a text editor. No import, public submission, academic approval, enrolment or credit is provided.
