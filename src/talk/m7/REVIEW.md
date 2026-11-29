# M7 visual staging · slides 62–63

Run `npm run build` and `npm run preview -- --port 4175 --strictPort`. Open
the [staging deck](http://127.0.0.1:4175/talk/m7/) in desktop Firefox. Left
and Right step between holds and S opens speaker notes. The deck ends on the
three-line closing at slide 63. [Issue #47](https://github.com/ap0calypse644/the-science-of-trustless-systems/issues/47)

The seven editable static holds follow the locked case study and closing.
Slide 62B has separate public-ledger and encrypted-update holds so the
glass-house callback has its own pause and the audience-only arithmetic is
clearly separated from the public network view. The issue and checkout supplied
the written briefs without original M7 concept images. The diagrams use
original SVG, the approved M2 characters, and bundled Kalam and Patrick Hand.
[Final creative checkpoint](../../../docs/final-creative-checkpoint.md) · [Font notices](../../review/fonts/)

## Holds

| Hold | Visual beat |
| --- | --- |
| [62A](http://127.0.0.1:4175/talk/m7/#/62-decentralized-settlement) | Move from a central institution to distributed settlement on the Ethereum network. |
| [62B1](http://127.0.0.1:4175/talk/m7/#/62-glass-house-ledger) | In the slide 32 glass-house callback, everyone can read the three public balances. |
| [62B2](http://127.0.0.1:4175/talk/m7/#/62-encrypted-transfer) | Apply the encrypted debit and credit. The audience inset shows the authored arithmetic. |
| [62C](http://127.0.0.1:4175/talk/m7/#/62-transfer-validity) | Alice keeps the witness and sends π. The network verifies the proof bound to this encrypted update. |
| [62D](http://127.0.0.1:4175/talk/m7/#/62-threshold-audit) | An approved request uses three of five holders’ contributions to decrypt the selected record for authorized audit. |
| [62E](http://127.0.0.1:4175/talk/m7/#/62-confidential-transfers) | Bring together settlement, confidential computation, proof of validity and threshold-controlled audit. |
| [63](http://127.0.0.1:4175/talk/m7/#/63-closing) | Hold on the exact three approved lines in centered Kalam. |

## Proposed motion and print

The following production proposals are for a later authorized pass. The
production deck and print view each have 61 entries.

| Slide | Choreography proposal | Print proposal |
| --- | --- | --- |
| 62 | Move from the institution to the network, hold on the transparent ledger, replace the balances with encrypted symbols, and apply the two signed deltas. Send π to the network along the public-input and private-witness paths. Show audit policy approval, selected ciphertext, participating contributions and the selected-record output. End on the four layers. | Exact final four-layer Confidential Transfers hold. |
| 63 | Show the full closing at entry and leave it on screen before verbal AMA. | Exact three-line closing. |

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
  classroom example. The updates assume
  compatible encryption keys and a signed encoding with sufficient range.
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

Run `npm run typecheck`, `npm run build` and `npm test -- tests/m7-staging.spec.ts`.
Run `npm test` for the complete regression. Installed Firefox captures and
verification logs for the three viewport sizes are under
`test-results/visual-review/m7-staging/`. Physical projector and dual-display
rehearsal remain separate.
