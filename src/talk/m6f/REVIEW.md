# M6f production review · slides 54–57

Run `npm run build` and `npm run preview -- --port 4175 --strictPort`. Open
the [staging deck](http://127.0.0.1:4175/talk/m6f/) in desktop Firefox. Left
and Right move between holds. S opens notes. [Issue #43](https://github.com/ap0calypse644/the-science-of-trustless-systems/issues/43)

The owner locked ten holds across slides 54–57 at `37d627f`.
Production in draft PR #44 awaits independent and owner review. Slide 55 gives the
first substitution its own hold before the remaining examples and the tally.
Slide 56 uses one static, fully expanded expression for a root. Its branch
pairing and exceptional cases are in the speaker notes. The original approved
concept images were unavailable in the checkout and task inputs. The stills
follow the locked written brief.
[Owner approval](https://github.com/ap0calypse644/the-science-of-trustless-systems/pull/44#issuecomment-7262756292) · [Final creative checkpoint](../../../docs/final-creative-checkpoint.md)

| Hold | Visual beat |
| --- | --- |
| [54A](http://127.0.0.1:4175/talk/m6f/#/54-request-id) | Alice asks for access and Charlie asks for ID for an age check. |
| [54B](http://127.0.0.1:4175/talk/m6f/#/54-exposed-id) | The synthetic credential shows name, birth date, address, ID number and photo. |
| [54C](http://127.0.0.1:4175/talk/m6f/#/54-prove-the-claim) | The remaining claim is Age ≥18. Alice asks whether she can prove just that. |
| [55A](http://127.0.0.1:4175/talk/m6f/#/55-thirty-problems) | Italy, 1535. Fior presents the challenge. |
| [55B](http://127.0.0.1:4175/talk/m6f/#/55-secret-method) | Tartaglia works at the desk and seals the method. |
| [55C](http://127.0.0.1:4175/talk/m6f/#/55-first-verification) | Check the first illustrative answer by substitution. |
| [55C2](http://127.0.0.1:4175/talk/m6f/#/55-thirty-solved) | Group the four illustrative solutions beside Tartaglia’s reported 30/30. |
| [55D](http://127.0.0.1:4175/talk/m6f/#/55-knowledge-withheld) | The competitors react while the method stays sealed. |
| [56](http://127.0.0.1:4175/talk/m6f/#/56-expanded-cubic-formula) | The expanded formula takes up the canvas above the two small figures. |
| [57](http://127.0.0.1:4175/talk/m6f/#/57-six-claims) | Six illustrated claims pair with their privacy goals. |

## Production playback and print

On slides 54 and 55, Space plays to the next checkpoint, J/K step back and
forward, R resets and S opens speaker notes. Each animated slide opens and
revisits paused at 0. Each finishing hold stays on screen until the presenter
advances. Slides 56 and 57 appear complete on entry. The print deck contains
57 pages. [Print view](http://127.0.0.1:4175/talk/?print)

| Production slide | Checkpoints in seconds | Print composition |
| --- | --- | --- |
| [54](http://127.0.0.1:4175/talk/#/54-prove-it-without-showing-it) | 0 service opening, 6 request for ID, 16 five disclosed fields, 29 age predicate and question. | Final dilemma with the muted ID silhouette. |
| [55](http://127.0.0.1:4175/talk/#/55-mathematical-duel) | 0 contest opening, 7 challenge stack, 24 method sealed at the desk, 32 first checked substitution, 42 four examples and reported tally, 52 locked method and closing lines. | Challenge beside the checked classroom example and the sealed method. |
| [56](http://127.0.0.1:4175/talk/#/56-cubic-formula) | Static. | Same expanded formula and two small figures. |
| [57](http://127.0.0.1:4175/talk/#/57-what-can-you-prove) | Static. | Same six claims, privacy captions and closing line. |

The slide 55 correction removes the example caption from 55C, 55C2, their
animated transitions and the print layout. The presenter discloses that
the examples were authored for the lecture. [Owner correction](https://github.com/ap0calypse644/the-science-of-trustless-systems/pull/44#issuecomment-7263031340)

## Technical and historical notes

- Slide 54 uses a fictional credential and the scenario date of 30 November
  2026. The notes address issuer trust, signature validity, holder binding,
  credential status and the reference date. The displayed predicate is the
  question the provider wants checked. [W3C Verifiable Credentials, data minimization](https://www.w3.org/TR/vc-data-model-2.0/#data-minimization)
- For slide 55, each contestant set thirty problems. Fior had learned the rule
  for a class of depressed cubics from del Ferro. Tartaglia independently found
  a rule for that class shortly before the deadline and reported solving all
  thirty problems. The reenactment avoids assigning a precise day to the
  discovery. The desk sequence and four modern equations are authored for the
  lecture. The notes explain the limits of using the contest as a proof
  analogy. [Tartaglia’s account in MacTutor](https://mathshistory.st-andrews.ac.uk/HistTopics/Tartaglia_v_Cardan/) · [Strick’s historical account](https://mathshistory.st-andrews.ac.uk/Strick/cardan.pdf)
- On slide 55, substitution gives `8 + 4 = 12`, `27 + 15 = 42`,
  `64 + 12 = 76` and `125 + 35 = 160`. The first substitution is shown
  explicitly on screen.
- Slide 56 expands both scaled Cardano radicands. If
  `Δ₀ = b² − 3ac` and `Δ₁ = 2b³ − 9abc + 27a²d`, the
  product of the two radicands is `Δ₀³`. The notes prescribe pairing
  their cube roots so `UV = Δ₀`. For the depressed cubic this gives
  `uv = −p/3`. Choose a root of a nonzero radicand and compute its
  partner from the product. If both radicands are zero, use the
  triple root `−b/(3a)`. The same branch indexing counts repeated
  roots with multiplicity. The focused test verifies the on-screen terms
  and checks known roots and residuals under both square-root choices across
  six cases. A separate 75-digit decimal audit matches known roots for seven
  polynomials, including negative leading coefficient and repeated roots.
  [Chalmers algebra lecture, Cardano’s method](https://www.math.chalmers.se/Math/Grundutb/GU/MVA200/H16/lec5.pdf) · [Cubic formula and multiplicities](https://mathworld.wolfram.com/CubicFormula.html)
- Slide 57 presents claims and their privacy goals. The speaker notes
  cover issuer-backed credentials, balance commitments, binding to submitted
  data, applicable rules, metadata and identity linkage, and authentication
  entropy and session binding. [W3C Verifiable Credentials, privacy considerations](https://www.w3.org/TR/vc-data-model-2.0/#privacy-considerations)

Alice and Charlie reuse the approved stick figures. The synthetic
credential, scholars, desk, locks, icons and formula are original editable
SVG. Kalam and Patrick Hand use the existing bundled font files. The math
uses local serif fallback glyphs and authored radical and fraction paths.
[Font notices](../../review/fonts/)

Run `npm test` for the full Firefox and Chromium regression. Use
`npm test -- tests/m6f-staging.spec.ts tests/m6f-production.spec.ts` for
focused checks. Installed Firefox captures, print proof and verification
logs are under `test-results/visual-review/m6f-production/`. Physical
projector and dual-display rehearsal remain separate review steps.
