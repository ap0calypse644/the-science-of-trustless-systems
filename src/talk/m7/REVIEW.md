# M7 production review · slides 62–63

Run `npm run build` and `npm run preview -- --port 4175 --strictPort`. Open
[slide 62](http://127.0.0.1:4175/talk/#/62-confidential-transfers),
[slide 63](http://127.0.0.1:4175/talk/#/63-closing), or the
[63-page print view](http://127.0.0.1:4175/talk/?print) in desktop Firefox.
Slide 62 starts paused. Space plays to the next checkpoint, J and K step
between checkpoints, R resets, and + and − adjust speed. Left and Right
navigate slides. S opens speaker notes with slide-opening previews.
Slide 63 is visible immediately and Right stays on it.
[Owner production authorization](https://github.com/ap0calypse644/the-science-of-trustless-systems/pull/48#issuecomment-7264255232)

The seven editable static holds follow the locked case study and closing.
Slide 62B has separate public-ledger and encrypted-update holds so the
glass-house callback has its own pause and the audience-only arithmetic is
clearly separated from the public network view. The issue and checkout supplied
the written briefs without original M7 concept images. The diagrams use
original SVG, the approved M2 characters, and bundled Kalam and Patrick Hand.
[Final creative checkpoint](../../../docs/final-creative-checkpoint.md) · [Font notices](../../review/fonts/)

## Approved holds

The [static archive](http://127.0.0.1:4175/talk/m7/) preserves the seven holds
locked at `5d2c418de3d3715b489a21e918c33310a28ff7c9`. Left and Right step
between holds in that archive. [Owner visual approval](https://github.com/ap0calypse644/the-science-of-trustless-systems/pull/48#issuecomment-7264246049)

| Hold | Production time | Visual beat |
| --- | ---: | --- |
| [62A](http://127.0.0.1:4175/talk/m7/#/62-decentralized-settlement) | 0 s | Central institution and distributed settlement on the Ethereum network. |
| [62B1](http://127.0.0.1:4175/talk/m7/#/62-glass-house-ledger) | 7 s | In the slide 32 glass-house callback, everyone can read the three public balances. |
| [62B2](http://127.0.0.1:4175/talk/m7/#/62-encrypted-transfer) | 18 s | The signed encrypted debit and credit give candidate balances. The audience inset shows the authored arithmetic. |
| [62C](http://127.0.0.1:4175/talk/m7/#/62-transfer-validity) | 32 s | Alice keeps the witness and sends π. The network verifies the proof bound to this encrypted update. |
| [62D](http://127.0.0.1:4175/talk/m7/#/62-threshold-audit) | 46 s | An approved request uses three of five holders’ contributions to decrypt the selected record for authorized audit. |
| [62E](http://127.0.0.1:4175/talk/m7/#/62-confidential-transfers) | 53 s | Recap settlement, confidential computation, proof of validity and threshold-controlled audit. |
| [63](http://127.0.0.1:4175/talk/m7/#/63-closing) | Static | Hold on the exact three approved lines in centered Kalam. |

## Motion and print

| Time on slide 62 | Intermediate action |
| --- | --- |
| 0–7 s | A record travels from the institution to the network. The public glass-house ledger comes into view and reveals its rows. |
| 7–18 s | Switch to the encrypted-ledger design. Reveal the separate audience inset and move the two signed encrypted changes into the network rows. The caption marks candidate balances pending verification. |
| 18–32 s | Trace the bound public statement to both parties. Reveal the witness beside Alice and send π to the network. The verification result appears after delivery. |
| 32–46 s | Mark the balance update accepted after verification. Show audit policy approval, the selected encrypted record and the available holders. Holders 1, 3 and 5 contribute before the selected output appears. |
| 46–53 s | Assemble the four-layer recap and reveal “Four ideas. One system.” |

[Print page 62](http://127.0.0.1:4175/talk/?print#62-confidential-transfers)
uses the exact four-layer recap. [Print page 63](http://127.0.0.1:4175/talk/?print#63-closing)
uses the exact static closing.

## Fixtures and assumptions

- **Settlement.** The network example reduces dependence on one settlement
  authority and retains software, consensus, and operator assumptions.
  Applications and issuers can retain separate controls on the same network.
  [Ethereum technical introduction](https://ethereum.org/developers/docs/intro-to-ethereum/) · [Token contract standard](https://ethereum.org/developers/docs/standards/tokens/erc-20/)
- **Encrypted update.** Alice pays Bob 1,200 units for this authored example.
  The before and after balances are (5,000, 3,000, 8,000) and
  (3,800, 4,200, 8,000). Each total is 16,000. The public view carries symbolic
  ciphertexts and signed encrypted deltas for the two changed rows, with
  Charlie’s ciphertext unchanged. The inset gives the audience the full
  classroom example. The transition compares two ledger designs.
  Previously public data remains in the transparent design’s history. The
  “After” column shows candidate values pending verification and authorization.
  The updates assume compatible encryption keys and a signed encoding with sufficient range.
  Additive homomorphic encryption suffices for the balance arithmetic.
  Transaction metadata visibility depends on the design.
  [Paillier’s additive cryptosystem](https://www.cs.tau.ac.il/~fiat/crypt07/papers/Pai99pai.pdf)
- **Proof binding.** The slide 61 callback shows both sides using the actual
  before and after encrypted balances and the transfer context. Alice proves
  funds are sufficient, the update has matching signed amounts and valid
  ranges, and the debit is authorized. The verifier checks the proof against
  that public statement. Ordering ciphertext integers would provide no
  sufficient-balance check. The proof and any authenticated transaction rules
  must enforce the relation and authorization relevant to the design.
  [Circuit satisfiability and zero knowledge](https://eprint.iacr.org/2016/260)
- **Selected audit.** Holders 1, 3 and 5 contribute on an approved request for
  record R. Three of five is illustrative. The policy decides when the
  holders may cooperate. Threshold cryptography specifies how many
  contributions the operation needs, and a threshold of holders can collude.
  No key is reconstructed in this drawing. The outcome is access to the
  selected record under the example assumptions. The diagram makes no claim
  about a particular deployment or general audit eligibility.
  [NIST threshold cryptography report](https://doi.org/10.6028/NIST.IR.8214)

The presenter discloses the authored balances, transfer, proof outcome,
record and threshold aloud. The closing uses exactly the three lines
recorded in the creative checkpoint. The numbered lecture ends there.
[Owner’s closing revision](https://github.com/ap0calypse644/the-science-of-trustless-systems/issues/47)

## Verification paths

Run `npm run typecheck`, `npm run build` and
`npm test -- tests/m7-production.spec.ts tests/m7-staging.spec.ts`.
Run `npm test` for the complete regression. Installed Firefox captures,
verification logs, and the local 63-page review PDF are under
`test-results/visual-review/m7-production/`. The PDF is a review artifact.
Physical projector and dual-display rehearsal remain pending.
