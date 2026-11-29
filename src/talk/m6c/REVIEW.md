# M6c visual staging review

Run `npm run build` and `npm run preview -- --port 4175 --strictPort`, then open the
[staging deck](http://127.0.0.1:4175/talk/m6c/) in desktop Firefox. Left and Right step
through the nine stills. S opens the speaker notes. [Owner authorization in issue #36](https://github.com/ap0calypse644/the-science-of-trustless-systems/issues/36)

| Hold | Visual beat |
| --- | --- |
| [42A](http://127.0.0.1:4175/talk/m6c/#/42-missing-key) | Alice has the toy shared key K1. Bob sees ciphertext and lacks the key. |
| [42B](http://127.0.0.1:4175/talk/m6c/#/42-key-in-the-open) | Alice sends the key openly. Eve copies it and reads the same conversation as Bob over coffee. |
| [42C](http://127.0.0.1:4175/talk/m6c/#/42-keys-all-the-way-down) | Each attempt to wrap the requested key leaves Bob needing the next key. |
| [42D](http://127.0.0.1:4175/talk/m6c/#/42-key-mountain) | Keys bury Alice. Bob waits. Eve relaxes with her coffee. |
| [43A](http://127.0.0.1:4175/talk/m6c/#/43-open-padlock) | Bob gives Alice an open snap-lock and keeps the unlocking key. |
| [43B](http://127.0.0.1:4175/talk/m6c/#/43-public-and-private) | Identical open locks reach Alice, Charlie and Eve. Only Bob keeps the unlocking key. |
| [43C](http://127.0.0.1:4175/talk/m6c/#/43-locked-box-journey) | One box crosses four story moments. Alice seals it, Charlie carries it, Eve tries another padlock, and Bob opens it with his private key. |
| [43D](http://127.0.0.1:4175/talk/m6c/#/43-encrypt-and-decrypt) | Plaintext becomes ciphertext with Bob’s authentic public key. The ciphertext becomes plaintext with Bob’s private key. |
| [44](http://127.0.0.1:4175/talk/m6c/#/44-caesar-to-cyberspace) | A single white landscape connects Caesar, Substitution, Enigma and Modern cryptography. |

## Motion and print proposals

- **42** Open from the Enigma settings question onto the two modern devices. Keep the ciphertext readable as ciphertext in 42A and pause for a prediction. In 42B route K1 to Bob, fork a copy to Eve and then reveal the readable conversation on both screens. In 42C reveal one wrapping row at a time after Bob asks for the missing key. Carry the same key shapes into the pile payoff at 42D. For print, place the recursion and key pile together on one page.
- **43** Hand the open lock to Alice while the private key stays with Bob. Send three visually identical copies down the branches in 43B. In 43C follow one box through loading, snapping the same lock closed, Charlie’s handoff, Eve’s failed attempt and Bob’s unlock. In 43D carry the lock, key and message forward into their matching diagram positions. Pause at the four review holds. Use the flow for print.
- **44** Use the same static panoramic composition for projection and print. Point out the four eras in order and deliver the transition aloud.

## Artwork and teaching notes

The original concept images were unavailable in the repository and issue. The
stills use the approved written checkpoint and editable library artwork for the
cast, Eve’s hood, the coffee cup, earlier castle scenery, Caesar wheel, Enigma
machine and radio operator, laptop and signature mark. The padlock, key, box,
devices and panorama are original SVG. The alphabet excerpt and chart reuse the
approved substitution mapping and frequency data. Kalam and Patrick Hand are
locally bundled under the SIL Open Font License. [Canonical checkpoint](../../../docs/m6-creative-checkpoint.md) · [Font notices](../../review/fonts/)

The speaker notes disclose the authored ciphertext and key label. On 42 they
give examples of how to establish a shared secret securely and explain why key
wrapping moves the distribution problem. On 43 they qualify recipient public-key
authenticity, distinguish encryption from signatures and cue a verbal explanation
of hybrid encryption. On 44 they describe the panorama as a selection of teaching
examples and identify the castle as a storytelling device. [NIST SP 800-57 Part 1 Rev. 5](https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final) · [RFC 9180 §1 and §5](https://www.rfc-editor.org/rfc/rfc9180.html) · [RFC 8017 §7 and §8](https://www.rfc-editor.org/rfc/rfc8017.html) · [Suetonius, Julius Caesar 56.6](https://penelope.uchicago.edu/thayer/e/roman/texts/suetonius/12caesars/julius%2A.html#56) · [NSA National Cryptologic Museum](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/1632427/nsacss-national-cryptologic-museum-unveils-new-polish-enigma-exhibit/)

## Verification

Run `npm test -- tests/m6c-staging.spec.ts` for the staging checks in Firefox and
Chromium. See the draft PR for capture locations, regression results and review
limits.
