# M6d visual staging review

Run `npm run build` and `npm run preview -- --port 4175 --strictPort`, then open the
[staging deck](http://127.0.0.1:4175/talk/m6d/) in desktop Firefox. Left and Right move
through the 18 stills. S opens the speaker notes. [Owner authorization](https://github.com/ap0calypse644/the-science-of-trustless-systems/issues/38)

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
| [47B](http://127.0.0.1:4175/talk/m6d/#/47-charlie-on-holiday) | Alice and Bob unlock theirs. Charlie is on holiday in sunglasses, and his lock still keeps the chest shut. |
| [47C](http://127.0.0.1:4175/talk/m6d/#/47-any-two) | The chest requires all three. The desired policy accepts any pair. |
| [48A](http://127.0.0.1:4175/talk/m6d/#/48-bold-cubic) | One bold cubic with zero marked points. |
| [48B](http://127.0.0.1:4175/talk/m6d/#/48-one-point) | One marked point and eight dotted alternatives. |
| [48C](http://127.0.0.1:4175/talk/m6d/#/48-two-points) | Two marked points and six new dotted alternatives through both. |
| [48D](http://127.0.0.1:4175/talk/m6d/#/48-three-points) | Three marked points and four new dotted alternatives through all three. |
| [48E](http://127.0.0.1:4175/talk/m6d/#/48-four-points) | Four marked points determine a unique polynomial of degree at most three. |
| [48F](http://127.0.0.1:4175/talk/m6d/#/48-seven-points) | Three further points bring the total to seven on the same curve. |
| [48G](http://127.0.0.1:4175/talk/m6d/#/48-five-remain) | Two previous points disappear. The five remaining points still determine the polynomial. |

## Motion and print proposals

- **45** Let the private thoughts appear while Bob proposes the average. Pause on the refusal, then route three envelopes privately to the accountant. Reveal their receipt sheet and the spoken average, then Alice’s question. Print the café problem beside the intermediary.
- **46** Split Alice’s number into three and repeat for Bob and Charlie. Use the same nine labeled cards during the six private sends, leaving the diagonal cards with their owners. Pause for a verbal prediction before displaying the local sums. Move only the local totals into the public calculation, then bring back the same cards grouped by origin. Print the exchange matrix and totals.
- **47** Show the three individual locks and keys, then open Alice’s and Bob’s locks while the lid stays shut. Reveal Charlie at the beach. Keep the physical chest on the all-three side while revealing each permitted pair on the desired-policy side. Print the chest and holiday beside the threshold contrast.
- **48** Draw the bold curve once and keep it in every hold. Before adding the second, third or fourth marker, clear all dotted curves from the preceding hold. Draw the new dotted set only after the corresponding marker is in place. At four points keep the bold curve alone, add three markers on it, then remove the two pre-existing markers at x = −2 and x = 3. Print the fan-to-uniqueness progression and the 7→5 comparison.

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
illustration library. The accountant worksheet, routing diagrams, chest,
beach vignette and graph are original editable SVG. [Canonical checkpoint](../../../docs/m6-creative-checkpoint.md) · [Font notices](../../review/fonts/)

Run `npm test -- tests/m6d-staging.spec.ts` for Firefox and Chromium checks.
The draft PR records the capture locations, regression results and review limits.
