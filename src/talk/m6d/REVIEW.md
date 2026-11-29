# M6d visual staging review

Run `npm run build` and `npm run preview -- --port 4175 --strictPort`, then open the
[staging deck](http://127.0.0.1:4175/talk/m6d/) in desktop Firefox. Left and Right move
through the 17 stills. S opens the speaker notes. [Staging authorization](https://github.com/ap0calypse644/the-science-of-trustless-systems/issues/38) · [Owner approval and correction](https://github.com/ap0calypse644/the-science-of-trustless-systems/pull/39#issuecomment-7257167034)

| Hold | Visual beat |
| --- | --- |
| [45A](http://127.0.0.1:4175/talk/m6d/#/45-cafe-salaries) | Bob suggests the average. The audience sees three private thoughts. Alice and Charlie decline to share their salaries. |
| [45B](http://127.0.0.1:4175/talk/m6d/#/45-trusted-accountant) | The accountant privately gets all three inputs and announces 4000. Alice asks whether they could find the average while keeping individual salaries private. |
| [46A](http://127.0.0.1:4175/talk/m6d/#/46-alice-splits) | Alice splits 4000 into 1250, 2400 and 350 in Alice, Bob, Charlie recipient order. |
| [46B](http://127.0.0.1:4175/talk/m6d/#/46-all-three-split) | Bob splits 5000 into 3100, 1100 and 800. Charlie splits 3000 into 600, 1700 and 700. |
| [46C](http://127.0.0.1:4175/talk/m6d/#/46-private-exchange) | Six private sends and three retained cards. Recipient inboxes distinguish each sender and the retained card. |
| [46D](http://127.0.0.1:4175/talk/m6d/#/46-local-sums) | The three local totals are 4950, 5200 and 1850. |
| [46E](http://127.0.0.1:4175/talk/m6d/#/46-announce-sums) | They announce their local totals, which add to 12000 for an average of 4000. |
| [46F](http://127.0.0.1:4175/talk/m6d/#/46-same-numbers) | Regroup the same cards by origin. The original totals still add to 12000. |
| [47A](http://127.0.0.1:4175/talk/m6d/#/47-three-locks) | Three distinct keys match three independently required padlocks. |
| [47B](http://127.0.0.1:4175/talk/m6d/#/47-any-two) | The chest requires all three. The desired policy accepts any pair. |
| [48A](http://127.0.0.1:4175/talk/m6d/#/48-bold-cubic) | One bold cubic with zero marked points. |
| [48B](http://127.0.0.1:4175/talk/m6d/#/48-one-point) | One marked point and eight dotted alternatives. |
| [48C](http://127.0.0.1:4175/talk/m6d/#/48-two-points) | Two marked points and six new dotted alternatives through both. |
| [48D](http://127.0.0.1:4175/talk/m6d/#/48-three-points) | Three marked points and four new dotted alternatives through all three. |
| [48E](http://127.0.0.1:4175/talk/m6d/#/48-four-points) | Four marked points determine a unique polynomial of degree at most three. |
| [48F](http://127.0.0.1:4175/talk/m6d/#/48-seven-points) | Three further points bring the total to seven on the same curve. |
| [48G](http://127.0.0.1:4175/talk/m6d/#/48-five-remain) | Two previous points disappear. The five remaining points still determine the polynomial. |

## Production motion and print

Open the [48-slide production deck](http://127.0.0.1:4175/talk/) or
[48-page print view](http://127.0.0.1:4175/talk/?print). Space plays to the next
pause or pauses playback. J/K step between pauses, R resets and S opens notes.

| Production slide | Approved holds at elapsed seconds | Print composition |
| --- | --- | --- |
| [45 Salary problem](http://127.0.0.1:4175/talk/#/45-salary-problem) | 8 Café refusal · 25 Accountant | Heading-free café and intermediary |
| [46 Splitting a Secret](http://127.0.0.1:4175/talk/#/46-splitting-a-secret) | 7 Alice splits · 18 All three split · 38 Private exchange · 49 Local sums · 64 Public average · 80 Regroup | Exchange matrix, recipient totals and average |
| [47 Secret Sharing](http://127.0.0.1:4175/talk/#/47-secret-sharing) | 0 Three locks · 12 Any two | Closed chest and keys with the threshold comparison |
| [48 How Many Points Determine a Curve?](http://127.0.0.1:4175/talk/#/48-points-determine-curve) | 5 Bold cubic · 15 One point · 27 Two points · 39 Three points · 48 Four points · 59 Seven points · 68 Five remain | Three fan examples, four-point uniqueness and a 7→5 comparison |

Slide 45 pauses at 17.1 s while private envelopes are in transit. The receipt
and spoken average follow delivery. Slide 46 pauses at 38 s for a verbal
prediction after six handoffs and before any local sums appear. Slide 47 moves
the closed chest directly into the threshold comparison.

On slide 48, the bold curve draws from 0.25 to 4.6 s and stays fixed through
68 s. The first marker starts at 6.2 s and its fan starts at 7.7 s. Each later
fan is cleared within the first 2.55 s after its hold. The next markers start
at 18.7, 30.7 and 42.7 s. The two remaining fans start at 20.1 and 32.1 s.
Markers at x = −3, −1 and 1 appear in that order starting at 50, 52.55 and 55.1 s.
Removal of x = −2 starts at 61.2 s and removal of x = 3 starts at 64 s.

M6d production approved and merged in [PR #39](https://github.com/ap0calypse644/the-science-of-trustless-systems/pull/39) at `dc11b28b2a6ee2eec218ee5b48813bb5a430898b`; issue #38 closed. [Production authorization](https://github.com/ap0calypse644/the-science-of-trustless-systems/pull/39#issuecomment-7257319686)

## Interpolation and teaching notes

Slide 48 uses the cubic p(x) = (x³ − 10x)/8 on −4 ≤ x ≤ 4. The marker order is
0, −2, 2, 3, −3, −1, 1. The last hold retains 0, 2, −3, −1 and 1. A common
denominator of 256 keeps the curve and every alternate coefficient exact.
Each alternate is the bold cubic plus a nonzero term Q(x) times the product
of (x − xᵢ) over the known x-coordinates. The fixed Q coefficients live in
[curves.ts](curves.ts). Unit-interval Bézier segments use the endpoint
values and derivatives, so every marked x lands at a path endpoint.
The tests check all 32 required intersections with integer arithmetic,
the nonzero cubic terms, distinct polynomials, every four-point subset,
and the rendered endpoints.

The speaker notes explain output leakage, the bounds leaked by positive-number shares,
and the role of randomized shares, private channels and adversary assumptions.
The chest depicts a physical access policy. The graph illustrates a reconstruction
threshold over real numbers. [Ben-Or, Goldwasser and Wigderson, STOC 1988](https://doi.org/10.1145/62212.62213) · [Shamir, threshold secret sharing](https://doi.org/10.1145/359168.359176) · [MIT 18.330 interpolation theorem](https://math.mit.edu/icg/resources/teaching/18.330/18.330-Mar15.pdf)

## Artwork and verification

Original concept images were unavailable in the repository and issue. The
stills follow the approved written checkpoint. The café, recurring characters,
envelopes and local Kalam and Patrick Hand fonts are from the existing
illustration library. The accountant worksheet, routing diagrams, chest
and graph are original editable SVG. [Canonical checkpoint](../../../docs/m6-creative-checkpoint.md) · [Font notices](../../review/fonts/)

Run `npm test -- tests/m6d-staging.spec.ts tests/m6d-production.spec.ts` for Firefox and Chromium checks.
The draft PR records the capture locations, regression results and review limits.
