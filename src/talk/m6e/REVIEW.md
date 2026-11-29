# M6e visual staging · slides 49–53

Run `npm run build` and `npm run preview -- --port 4175 --strictPort` from the
repository root. Open the [staging deck](http://127.0.0.1:4175/talk/m6e/)
in desktop Firefox. Left and Right step through the stills. S opens speaker
notes. Each still has its own hash for direct review.
[Scope and authorization](https://github.com/ap0calypse644/the-science-of-trustless-systems/issues/41)

The 26 primary stills follow the proposed 5 + 6 + 6 + 4 + 5 sequence. Slide 49
reserves the heading for the frozen dilemma. Slides 50 and 52 put symbolic
meanings in labeled audience strips, while opaque token IDs identify evaluator
data. Slide 53 uses a fictional internal plan and a synthetic review response.
The owner approved every staging composition at `7916499` and authorized scripted production on all five slides. [Production authorization](https://github.com/ap0calypse644/the-science-of-trustless-systems/pull/42#issuecomment-7261864087)

| Hold | Visual beat |
| --- | --- |
| [49A](http://127.0.0.1:4175/talk/m6e/#/49-private-paper) | Alice offers Charlie a sheet of private numbers. |
| [49B](http://127.0.0.1:4175/talk/m6e/#/49-paper-back) | His curiosity makes Alice pull it back. |
| [49C](http://127.0.0.1:4175/talk/m6e/#/49-unreadable-paper) | Alice hands over the encrypted version. |
| [49D](http://127.0.0.1:4175/talk/m6e/#/49-calculator-dilemma) | Charlie puzzles over the page and his calculator. |
| [49E](http://127.0.0.1:4175/talk/m6e/#/49-title-question) | The scene freezes and the title question appears. |
| [50A](http://127.0.0.1:4175/talk/m6e/#/50-private-inputs) | Private 5 and 7 stay on Alice’s side. |
| [50B](http://127.0.0.1:4175/talk/m6e/#/50-encrypt-inputs) | Alice encrypts the two inputs locally and retains the key. |
| [50C](http://127.0.0.1:4175/talk/m6e/#/50-add-ciphertexts) | Charlie combines c₁ and c₂ with ciphertext addition. |
| [50D](http://127.0.0.1:4175/talk/m6e/#/50-return-ciphertext) | The encrypted result crosses back to Alice. |
| [50E](http://127.0.0.1:4175/talk/m6e/#/50-decrypt-sum) | Only Alice decrypts the result to 12. |
| [50F](http://127.0.0.1:4175/talk/m6e/#/50-audience-equation) | A separate audience strip maps the encrypted inputs and output to their meanings. |
| [51A](http://127.0.0.1:4175/talk/m6e/#/51-textbook-rsa-keys) | The keys and exponentiation rules stand alone. |
| [51B](http://127.0.0.1:4175/talk/m6e/#/51-encrypt-2-and-4) | Encrypt 2 to 8 and 4 to 31. |
| [51C](http://127.0.0.1:4175/talk/m6e/#/51-multiply-ciphertexts) | Multiply ciphertexts to get 17 modulo 33. |
| [51D](http://127.0.0.1:4175/talk/m6e/#/51-decrypt-product) | Decrypt 17 to 8 and check the plaintext product. |
| [51E](http://127.0.0.1:4175/talk/m6e/#/51-multiplicative-homomorphism) | Show the modular correspondence and name multiplicative homomorphism. |
| [51F](http://127.0.0.1:4175/talk/m6e/#/51-homomorphic-encryption) | Line up the plaintext and ciphertext products and name homomorphic encryption. |
| [52A](http://127.0.0.1:4175/talk/m6e/#/52-two-operations) | Recap ciphertext operations for plaintext addition and multiplication. |
| [52B](http://127.0.0.1:4175/talk/m6e/#/52-plaintext-tree) | The arithmetic tree produces two sevens and their product 49. |
| [52C](http://127.0.0.1:4175/talk/m6e/#/52-encrypted-tree) | The same tree uses ciphertext tokens. Only the keyholder decrypts c₇ to 49. |
| [52D](http://127.0.0.1:4175/talk/m6e/#/52-fully-homomorphic) | More gates fill the circuit and the FHE conclusion appears. |
| [53A](http://127.0.0.1:4175/talk/m6e/#/53-normal-exposure) | A readable copy reaches the ordinary provider. |
| [53B](http://127.0.0.1:4175/talk/m6e/#/53-local-encryption) | Alice encrypts locally and keeps her key. |
| [53C](http://127.0.0.1:4175/talk/m6e/#/53-encrypted-evaluation) | The compatible service receives and evaluates the encrypted input. |
| [53D](http://127.0.0.1:4175/talk/m6e/#/53-encrypted-response) | The encrypted response returns to Alice. |
| [53E](http://127.0.0.1:4175/talk/m6e/#/53-local-decryption) | Alice reads the result after local decryption. |

## Production motion and print

The [production deck](http://127.0.0.1:4175/talk/) and the [print view](http://127.0.0.1:4175/talk/?print) each contain 53 slides. Space plays to the next pause. J/K step between checkpoints, R resets, and S opens speaker notes. The opening poses at 0 s on slides 49, 51 and 53 lead into their first approved holds. Slides 50 and 52 start at their first approved holds.

| Production slide | Approved holds at elapsed seconds | Print composition |
| --- | --- | --- |
| [49 Can you calculate what you cannot see?](http://127.0.0.1:4175/talk/#/49-can-you-calculate) | 5 handoff · 13 pullback · 22 encrypted handoff · 31 calculator · 36 title | Frozen dilemma and question |
| [50 Add first, decrypt later](http://127.0.0.1:4175/talk/#/50-add-first-decrypt-later) | 0 private inputs · 8 local encryption · 19 addition · 27 return · 35 decrypt · 41 audience recap | Private inputs, both encrypted transfers, addition, local decryption and audience annotation |
| [51 How Is That Even Possible?](http://127.0.0.1:4175/talk/#/51-textbook-rsa) | 7 keys and rules · 16 encrypt · 24 multiply · 31 decrypt · 42 correspondence · 51 parallel rows | Keys, exponentiation rules, parallel products and visible toy caveat |
| [52 What If We Could Do Both?](http://127.0.0.1:4175/talk/#/52-fully-homomorphic-encryption) | 0 recap · 10 plaintext tree · 25 encrypted tree · 38 expanded circuit | Encrypted tree, audience mapping and final decryption |
| [53 FHE in the Real World](http://127.0.0.1:4175/talk/#/53-fhe-in-the-real-world) | 8 readable exposure · 17 local encryption · 27 evaluation · 36 encrypted response · 46 local decryption | Full encrypted workflow, both directions and local key custody |

Between holds, slide 49 turns the sheet on Alice’s side and raises the
calculator before revealing the title. Slide 50 keeps the key at one position
and sends only ciphertext across the boundary. Slide 51 reveals whole terms
in the formulas and aligns the two products under the encryption arrows.
Slide 52 aligns the same gates before and after the switch to ciphertexts,
then transfers only the final result to the keyholder. Slide 53 clears the
ordinary example before starting the alternative. The secret key stays fixed
through evaluation and response delivery. After local decryption it moves
within Alice’s lane to the position in the approved final still.

Production awaits owner visual and motion review and independent source review.
[Draft PR #42](https://github.com/ap0calypse644/the-science-of-trustless-systems/pull/42)

## Technical notes and provenance

- On 49 the ordinary calculator serves as the visual problem. The notes cue the
  presenter to explain why it cannot calculate from the scribbles directly.
- On 50, Charlie uses the compatible scheme’s ciphertext operation. Alice alone
  decrypts to 12. An evaluated ciphertext can differ from a fresh encryption
  of the same value. Paillier’s original paper gives a concrete example of
  ciphertext-domain multiplication corresponding to plaintext addition.
  [Paillier, EUROCRYPT 1999](https://www.cs.tau.ac.il/~fiat/crypt07/papers/Pai99pai.pdf)
- On 51, textbook RSA uses n = 33, e = 3 and d = 7. The notes explain the
  key relations and why the tiny deterministic malleable example is insecure.
  RSAES-OAEP applies randomized encoding to the messages before the RSA
  primitive, which breaks the direct correspondence with multiplication of
  the original messages.
  [Rivest, Shamir and Adleman, 1978](https://people.csail.mit.edu/rivest/pubs/RSA78.pdf) ·
  [PKCS #1 v2.2, RSAES-OAEP](https://www.rfc-editor.org/rfc/rfc8017#section-7.1)
- On 52, both sums are 7 and their product is 49. The two intermediate E(7)
  labels denote meanings and can correspond to different ciphertexts.
  Arbitrary finite circuits are supported in principle by FHE, with cost and
  representation affecting practical evaluation. Notes distinguish this
  capability from bounded-depth HE.
  [Gentry, STOC 2009](https://doi.org/10.1145/1536414.1536440)
- On 53, Charlie’s service is hypothetical. Only Alice decrypts under the
  stated model. The notes discuss visible metadata, compatible model and
  encoding constraints, evaluation cost, and the separate question of whether
  the provider evaluated correctly. CryptoNets demonstrates one specific
  encrypted inference workload.
  [Gilad-Bachrach et al., ICML 2016](https://proceedings.mlr.press/v48/gilad-bachrach16.html)

The editable compositions follow the locked written brief. Approved concept
images for 49–53 were unavailable in the repository and task inputs. The Alice,
Charlie and server silhouettes reuse the project’s approved illustration
library. The paper, calculator, keys, diagrams and documents are local original
SVG. Kalam and Patrick Hand are bundled locally with their existing notices.
[Final creative checkpoint](../../../docs/final-creative-checkpoint.md) ·
[Font notices](../../review/fonts/)

Run `npm test -- tests/m6e-staging.spec.ts tests/m6e-production.spec.ts` for the scoped Firefox and Chromium suite. The draft PR records capture paths, regression results and limitations.
