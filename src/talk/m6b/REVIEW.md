# M6b visual staging · slides 37–41

The owner approved the 20 editable stills at `8725006`. The production deck on
this branch contains 41 slides. M6b motion and print await owner review.
See the [production review instructions](../../../README.md#m6b-production-review)
for direct slide URLs, timings and additional pauses. This review follows
the written checkpoint and existing approved character art. Original concept
images were unavailable in the checkout. [Issue #34](https://github.com/ap0calypse644/the-science-of-trustless-systems/issues/34) · [Creative checkpoint](../../../docs/m6-creative-checkpoint.md)

Run `npm run build` and `npm run preview -- --port 4175 --strictPort`. Open
[the staging deck](http://127.0.0.1:4175/talk/m6b/) in installed Firefox.
Left/Right changes holds. S opens speaker notes. These are the visual compositions and
intended production beats for review.

| Hold | Composition and intended motion |
| --- | --- |
| [37A · Shuffled alphabet](http://127.0.0.1:4175/talk/m6b/#/37-shuffled-alphabet) | Start with the two aligned rows from slide 36. Keep the upper row fixed and move each lower tile to its position in `QWERTYUIOPASDFGHJKLZXCVBNM`. The still depicts both starting and landing orders. Emphasize A→Q, B→W, C→E. |
| [37B · Keyspace](http://127.0.0.1:4175/talk/m6b/#/37-keyspace) | Count 26 choices for the first place, 25 for the next and so on. Reveal the factorial including the identity. Compare with Caesar’s 25 nontrivial shifts. |
| [37C · Brute-force joke](http://127.0.0.1:4175/talk/m6b/#/37-brute-force-joke) | Alice celebrates as Eve’s discarded attempts pile up. Pause for the reply. |
| [38A · Repeated letters](http://127.0.0.1:4175/talk/m6b/#/38-repeated-letters) | Eve picks up the complete intercepted letter. The magnifier and emphasis draw attention to T and Z. Ask what repeats. |
| [38B · Library counts](http://127.0.0.1:4175/talk/m6b/#/38-library-counts) | Move to the books and tally sheet. Add marks as Eve counts representative English letters. |
| [38C · Frequency comparison](http://127.0.0.1:4175/talk/m6b/#/38-frequency-comparison) | Grow the two sets of bars on the same percentage scale. Eve notices the tallest bars. Ask whether the most common symbol could stand for E. |
| [39A · Intercepted message](http://127.0.0.1:4175/talk/m6b/#/39-intercepted-message) | Hold the complete ciphertext. Let the audience look for repetition. |
| [39B · Letter counts](http://127.0.0.1:4175/talk/m6b/#/39-letter-counts) | Highlight repeated T and Z, grow the bars and retain zero-count letters. The chart covers all 26 symbols. |
| [39C · Word deductions](http://127.0.0.1:4175/talk/m6b/#/39-word-deductions) | Guess T→E and Z→T. Pause at T_E, then test THE, THE LETTER and MEET ME. Reveal the new candidate mappings in order. |
| [39D · Plaintext reveal](http://127.0.0.1:4175/talk/m6b/#/39-plaintext-reveal) | Resolve to all five lines, then hold Eve’s question and Alice’s facepalm. |
| [39E · Same patterns](http://127.0.0.1:4175/talk/m6b/#/39-same-patterns) | Carry the bar lengths over while the labels change. The six leaders remain 42, 35, 13, 12, 12 and 11. |
| [40A · Fixed substitution](http://127.0.0.1:4175/talk/m6b/#/40-fixed-substitution) | Lift five E tokens from the previous plaintext. Apply the same substitution to each and hold five T tokens. |
| [40B · Rotating substitution](http://127.0.0.1:4175/talk/m6b/#/40-rotating-substitution) | Step the toy wheel between the five mappings. Reveal T X K R B and disclose aloud that the sequence is illustrative. |
| [40C · Machine assembly](http://127.0.0.1:4175/talk/m6b/#/40-machine-assembly) | Assemble the wheels, wiring, keys and cabinet. Alice changes into a radio operator as the era changes. |
| [40D · Enigma reveal](http://127.0.0.1:4175/talk/m6b/#/40-enigma-reveal) | Hold the complete machine and shift attention to the three window letters. |
| [41A · Open machine](http://127.0.0.1:4175/talk/m6b/#/41-machine-open) | Open the same cabinet, identify the four components, and preview the step before signal. |
| [41B · Signal path](http://127.0.0.1:4175/talk/m6b/#/41-signal-path) | Advance the window to AAB, trace the blue outgoing rail through the uncabled plugboard and rotors III–II–I, then the dashed return through I–II–III to lamp B. |
| [41C · Five keypresses](http://127.0.0.1:4175/talk/m6b/#/41-five-keypresses) | Begin at AAA. For each A, show the new window first, then the lamp. Land on windows AAB through AAF and output BDZGO. |
| [41D · Recover message](http://127.0.0.1:4175/talk/m6b/#/41-recover-message) | Send BDZGO. Eve hears it while Bob resets his matching machine to AAA and recovers AAAAA. |
| [41E · Matching settings](http://127.0.0.1:4175/talk/m6b/#/41-matching-settings) | Line up rotor order, reflector, starting windows and ring settings. Explain the uncabled plugboard aloud, then ask how the operators share settings. |

## Print candidates

- **37** · The 26-position mapping and factorial comparison.
- **38** · The English and ciphertext profiles on a common percentage scale.
- **39** · An abbreviated word deduction beside the unchanged-count comparison.
- **40** · The five fixed and toy rotating outputs, or the assembled cabinet with its windows.
- **41** · The schematic trace and five keypresses, including the starting settings.

## Teaching references and limits

- The message, counts and substitution on 37–39 are fixed examples. Al-Kindi’s surviving treatise describes counting relative frequencies and checking combinations. The English bars use the highest six values from Norvig’s analysis of Google Books. Ciphertext percentages use the 173-letter classroom sample. Ranks depend on corpus and sample. They give clues to test against word patterns. [Al-Kindi’s treatise, critical edition and translation](https://catalogue.bnf.fr/ark:/12148/cb46585841t) · [Manuscript and critical-edition references](https://www.islam.museum/en/invention/frequency-analysis-al-kindi/) · [Norvig’s published corpus analysis](https://www.norvig.com/mayzner.html#letter)
- The machine assembly on 40 is a teaching metaphor. The notes credit the early Polish work of Rejewski, Różycki and Zygalski and the continuing work at Bletchley Park. [Rejewski’s account](https://historiainformatyki.pl/dokument.php?handle=1&sygn=VII%2F1%2F13) · [The Polish Connection, TNMOC](https://www.tnmoc.org/bh-3-the-polish-connection)
- The Enigma I example uses rotor order I–II–III left to right, reflector B, ring settings AAA, starting windows AAA and an uncabled plugboard. Its path shows external contacts and omits the identity entry wheel and stepping details outside these five presses. The staged letters are precomputed. A separate test checks the measured wiring in both directions. [Enigma I wiring](https://www.cryptomuseum.com/crypto/enigma/wiring.htm) · [Independent BDZGO reference](https://github.com/NuMetriq/enigma-simulator#try-an-example)

## Art and verification

The stills and all new art are editable HTML and SVG under `src/talk/m6b/`.
Alice, Bob and Eve reuse the approved local character drawings. The cabinet,
rotors, books and charts are original project art. The cabinet uses the
three-rotor Enigma I as a historical reference. Local font files and their
licenses come from the existing bundle. [Enigma I artifact reference](https://www.cryptomuseum.com/crypto/enigma/i/index.htm) · [Kalam license](../../../public/review-font-licenses/kalam.txt) · [Patrick Hand license](../../../public/review-font-licenses/patrickhand.txt)

| Files | Purpose |
| --- | --- |
| `src/talk/m6b/substitution.ts`, `frequency.ts`, `rotors.ts` | The stills and presenter notes for slides 37–41 |
| `src/talk/m6b/examples.ts`, `machine.ts` | Fixed examples and the shared open and closed Enigma cabinet |
| `src/talk/m6b/art.ts`, `staging.css`, `stills.ts` | SVG helpers, scoped styling and the ordered 20-hold list |
| `talk/m6b/index.html`, `src/talk/main.ts`, `vite.config.ts` | The staging HTML entry and its deck dispatch |
| `tests/m6b-staging.spec.ts` | Offline navigation, layout, example verification and preserved routes |

Run `npm test -- tests/m6b-staging.spec.ts` for the Firefox and Chromium checks.
The installed Firefox captures and logs are saved locally under
`test-results/visual-review/m6b-staging/`. Physical projector and audience-distance
readability await rehearsal.

## Production files and checks

`substitution-motion.ts`, `frequency-motion.ts`, `rotor-motion.ts` and
`enigma-motion.ts` render from elapsed time using the existing scene
controller. `production.ts` defines the named pauses and `print.ts` defines
the five print compositions. The approved staging art remains the source
for all primary hold frames. `tests/m6b-production.spec.ts` compares those
frames against staging and verifies the intermediate states and controls.

Local installed Firefox captures, the PDF and logs are under
`test-results/visual-review/m6b-production/`.
