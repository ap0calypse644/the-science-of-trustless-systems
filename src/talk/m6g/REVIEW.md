# M6g visual staging · slides 58–61

Run `npm run build` and `npm run preview -- --port 4175 --strictPort`, then open
the [staging deck](http://127.0.0.1:4175/talk/m6g/) in desktop Firefox. Use Left
and Right to step through holds and S to open speaker notes. The route contains
25 approved editable static holds. Each depicted challenge response on
slide 60 has its own hold so the opened cells and the round boundary are visible.
The owner removed the fourth hold on slide 61 and chose the return to the six
applications as the ending. [Owner visual review](https://github.com/ap0calypse644/the-science-of-trustless-systems/pull/46#issuecomment-7263540386)

Issue #45 and the checkout supplied the written briefs without M6g concept
images. The staging uses the approved M2 characters, the exact six slide 57
icon fragments, the addition and multiplication gate motif from slide 52,
and the existing local fonts. [Locked creative checkpoint](../../../docs/final-creative-checkpoint.md)

## Holds

| Slide and link | Visual beat |
| --- | --- |
| [58A](http://127.0.0.1:4175/talk/m6g/#/58-six-applications) | Bring back the six application illustrations. |
| [58B](http://127.0.0.1:4175/talk/m6g/#/58-predicates) | Replace the spoken claims with six illustrative predicates. |
| [58C](http://127.0.0.1:4175/talk/m6g/#/58-arithmetic-circuits) | Six distinct arithmetic gate diagrams feed a common proof framework. |
| [58D](http://127.0.0.1:4175/talk/m6g/#/58-public-and-private) | Public inputs and a private witness meet in `C(x, w) = 1`. |
| [58E](http://127.0.0.1:4175/talk/m6g/#/58-reducibility) | Name reducibility and give its plain-language description. |
| [59A](http://127.0.0.1:4175/talk/m6g/#/59-public-puzzle) | Charlie presents the public board. Alice keeps the solution. |
| [59B](http://127.0.0.1:4175/talk/m6g/#/59-sudoku-rules) | Compare one row, one column and one box using unchanged givens. |
| [59C1](http://127.0.0.1:4175/talk/m6g/#/59-cell-four) | A blank cell assigned 4 gives a zero factor. |
| [59C2](http://127.0.0.1:4175/talk/m6g/#/59-cell-twelve) | Assigning 12 gives a nonzero product of 19,958,400. |
| [59C3](http://127.0.0.1:4175/talk/m6g/#/59-distinct-and-given) | Express a pair inequality with an inverse and keep the top-left clue at 5. |
| [59D](http://127.0.0.1:4175/talk/m6g/#/59-constraint-view) | Pull back from one cell to the three families of constraints. |
| [59E](http://127.0.0.1:4175/talk/m6g/#/59-private-solution) | Alice’s private solution and Charlie’s public puzzle frame the proof question. |
| [60A](http://127.0.0.1:4175/talk/m6g/#/60-private-permutation) | Alice and the audience see the first relabeling. Charlie’s side stays clear. |
| [60B](http://127.0.0.1:4175/talk/m6g/#/60-sealed-board) | A board of 81 individual commitments is fixed before the challenge. |
| [60C](http://127.0.0.1:4175/talk/m6g/#/60-challenge-options) | The verifier has 28 equally likely choices across four challenge types. |
| [60D1](http://127.0.0.1:4175/talk/m6g/#/60-first-row) | Round 1 opens the first row. |
| [60D2](http://127.0.0.1:4175/talk/m6g/#/60-fifth-column) | Round 2 opens the fifth column. |
| [60D3](http://127.0.0.1:4175/talk/m6g/#/60-bottom-left-box) | Round 3 opens the bottom-left box. |
| [60D4](http://127.0.0.1:4175/talk/m6g/#/60-original-clues) | Round 4 opens only the original clues and compares equality patterns. |
| [60D5](http://127.0.0.1:4175/talk/m6g/#/60-third-column) | Round 5 opens the third column. |
| [60D6](http://127.0.0.1:4175/talk/m6g/#/60-soundness-bound) | The upper bound for accepting a false statement drops with repetition. |
| [60E](http://127.0.0.1:4175/talk/m6g/#/60-zero-knowledge-proof) | Name zero-knowledge proofs and show the three properties. |
| [61A](http://127.0.0.1:4175/talk/m6g/#/61-one-proof) | Recap the round counter and hold on Alice’s question. |
| [61B](http://127.0.0.1:4175/talk/m6g/#/61-prove-and-verify) | The public relation and inputs reach both parties. Only the proof crosses between them. |
| [61C](http://127.0.0.1:4175/talk/m6g/#/61-general-proof-system) | Six applications share a general-purpose proof system through their distinct constraints. |

## Proposed motion and print

These are review proposals for a later authorized production pass. The
production deck and print view each have 57 entries.

| Slide | Choreography proposal | Print proposal |
| --- | --- | --- |
| 58 | Keep the six icons in order, replace each claim with its predicate, transform the representations into different wired gates, and bring the outputs to one framework. Isolate `x` and `w` before revealing reducibility. | Six applications, corresponding circuits and the common framework. |
| 59 | Hold on the puzzle handoff, zoom into each type of unit, focus on the blank cell for the two inputs, and return to the whole board as the constraint families appear. End with the public/private question. | Public board beside the cell, pair and clue equations. |
| 60 | Keep the mapping in the Alice/audience lane. Show all cells covered before the first request. For each subsequent round show a fresh sealed board before its request, then open only the requested cells. Hold the five distinct answers, chart and properties. | Sealed board and a challenge next to completeness, soundness and zero knowledge. |
| 61 | Advance 1, 20, 100, 200, 500 before the one-proof question. Send only π across the prove/verify diagram, then close the reducibility loop on the six applications, their distinct constraints and one general-purpose proof system. | The Prove/Verify workflow, including both public-input paths and Alice’s private witness. |

## Fixture and source audit

The puzzle and solution in [fixtures.ts](fixtures.ts) are the exact 81-digit
sequences from the locked brief. A separate bounded board search recovered the
authored solution as the only solution. Playwright verifies all 27 units and the
30 clues and checks that each drawn public grid preserves its clues. The product
at 4 is zero and the integer product at 12 is `11!/2 = 19,958,400`. The notes
give the characteristic and inverse caveats, including why a nonzero integer
need not have an integer inverse. There are 972 unit-pair checks before
deduplication, 81 cell restrictions and 30 given equations.

Slide 60 adapts Protocol 1, §3.1, from Gradwohl, Naor, Pinkas and Rothblum. The
fixed puzzle and transcript, authored permutations and SVG seals are the
classroom adaptation. The paper uses actual hiding and binding commitments
and random verifier challenges. If the selected challenge is a unit, the nine
openings must exhaust the agreed alphabet. For the clue challenge, the
openings preserve the equivalence classes of the public clues. Each response
is confined to its own round. The stage art omits unopened values from the
verifier boards. The Alice/audience mapping is a separate visual. The bundle
contains the authored fixtures, as a simulation requires. The presenter
identifies the simulation aloud. [Primary Sudoku paper](https://www.wisdom.weizmann.ac.il/~naor/PAPERS/sudoku.pdf)

| Round | Permutation of 1–9 | Openings in board order |
| --- | --- | --- |
| 1, first row | `7 4 9 1 8 2 6 3 5` | `8 9 1 2 6 3 5 7 4` |
| 2, fifth column | `3 6 2 8 9 4 1 5 7` | `1 7 8 4 9 6 2 3 5` |
| 3, bottom-left box | `6 9 3 5 1 7 4 8 2` | `2 7 6 9 8 4 3 5 1` |
| 4, original clues | `9 7 5 1 3 8 2 6 4` | `3 5 2 8 9 4 3 4 6 8 6 8 5 1 6 5 9 2 7 8 8 7 6 1 9 4 3 6 2 4` |
| 5, third column | `2 1 8 7 5 6 9 4 3` | `7 1 4 3 6 8 2 9 5` |

Under binding and independent, uniform challenges, a false statement fails
at least one of the 28 checks. The chart uses the exact formula `(27/28)^k`.
Its vertical axis is logarithmic and the horizontal positions are ordered
round-count categories. Independent high-precision arithmetic gives the
following proportions. Slide labels show percentages to four significant digits.

| Rounds | Upper bound as a proportion | Chart label |
| ---: | ---: | ---: |
| 1 | 0.96428571428571428571429 | 96.43% |
| 20 | 0.48318634928258214559986 | 48.32% |
| 100 | 0.026337423167417996785517 | 2.634% |
| 200 | 0.00069365985909964622633440 | 0.06937% |
| 500 | 1.2672619884249743366164 × 10⁻⁸ | 0.000001267% |

The notes distinguish soundness for false statements from knowledge
soundness. They explain the simulator intuition, the assumptions and why the
public puzzle can determine the solution independently of the transcript.
The Sudoku protocol checks Sudoku directly. The symbolic slide 61 workflow
assumes system-specific parameters and suitable proving and verification
material. Its notes distinguish those workflow choices from the zero-knowledge
property, which alone implies neither noninteractivity nor succinctness.

## Verification paths

Run `npm run typecheck`, `npm run build`, and
`npm test -- tests/m6g-staging.spec.ts`. Run `npm test` for the complete browser
suite. Installed Firefox captures for all holds at 1920×1080, 1280×720 and
1024×768 and verification logs for the corrected deck are under
`test-results/visual-review/m6g-61-ending/`.
Physical projector and dual-display rehearsal are separate review steps.
