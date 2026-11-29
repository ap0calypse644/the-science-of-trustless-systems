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
Owner review covers each composition and the proposed treatment of slide 53.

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

## Proposed motion and print

| Slide | Motion for separate authorization | Proposed print composition |
| --- | --- | --- |
| 49 | Move one sheet between the two characters, pull it back, change the marks and hand it over again. Hold Charlie’s reaction before bringing in the title. | Final frozen dilemma with both actors, encrypted sheet, calculator and question. |
| 50 | Transform the two local number cards into ciphertext tokens, carry them across, combine them, and return the result along the reverse route. Reveal 12 only after local decryption, then show the audience annotation. | Complete flow with the two lanes, private inputs, ciphertext combination, reverse result arrow, local decryption and separate symbolic strip. |
| 51 | Reveal the key rules, encrypt both inputs, then show multiplication, decryption and the plaintext check in order. Align the two rows under the correspondence arrows for the final hold. | Keys and exponentiation rules above the parallel products; keep the visible insecure-toy label. |
| 52 | Rearrange the arithmetic expression into its tree. Preserve the topology while switching domains. Send the final ciphertext to the keyholder and add the larger gates after the result. | The encrypted tree with both intermediate tokens, the separate symbolic strip and the final local decryption. |
| 53 | Review the five holds first. A scripted version could reuse directional paths and keep the key fixed through local encryption, evaluation, return and decryption. The owner can also approve the static progression. | Complete encrypted flow with both transfer directions, the client/server boundary, the local key, and the server computation and local decryption labels. |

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

Run `npm test -- tests/m6e-staging.spec.ts` for the scoped Firefox and Chromium
suite. The draft PR records capture paths, regression results and limitations.
