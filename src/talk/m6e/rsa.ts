import { arrow, still, text } from './art';

const title = 'How Is That Even Possible?';
const caveat = text(800, 835, 'Textbook RSA · insecure toy example', 'section-label visible-risk');

export const rsa = {
  n: 33,
  e: 3,
  d: 7,
  messages: [2, 4],
  ciphertexts: [8, 31],
  combined: 17,
  result: 8,
} as const;

const notes = `Disclose aloud that these fixed numbers are the exact outputs of the tiny textbook RSA example. “Mod 33” means take the remainder after dividing by 33. Key derivation is verbal only: p = 3, q = 11, n = 33, φ(n) = 20; gcd(3, 20) = 1 and 3 × 7 = 21 ≡ 1 (mod 20). Public key (e, n) = (3, 33), private key (d, n) = (7, 33).

Multiplication of raw ciphertexts modulo n corresponds to multiplication of plaintexts modulo n. The ordinary product 2 × 4 fits below 33, so the decrypted residue is 8. The previous slide uses an additive scheme, a separate example.

Textbook RSA here is insecure: factoring the tiny modulus is trivial, raw RSA is deterministic, and its multiplicativity makes it malleable. RSAES-OAEP uses randomized encoding before the RSA primitive, so multiplying OAEP ciphertexts does not homomorphically multiply the original messages. Sources: https://people.csail.mit.edu/rivest/pubs/RSA78.pdf and https://www.rfc-editor.org/rfc/rfc8017#section-7.1`;

function power(base: string | number, exponent: string | number): string {
  return `${base}<tspan baseline-shift="super" font-size="62%">${exponent}</tspan>`;
}

function formula(x: number, y: number, content: string, role: string, style = 'math'): string {
  return `<text x="${x}" y="${y}" class="${style}" data-rsa-step="${role}">${content}</text>`;
}

const publicKey = `<g data-rsa-key="public">
  ${text(455, 303, 'Public key (e, n)', 'section-label')}${text(455, 381, `(${rsa.e}, ${rsa.n})`, 'math')}
  ${formula(455, 560, `E(m) = ${power('m', rsa.e)} mod ${rsa.n}`, 'encrypt', 'math-compact')}
</g>`;
const privateKey = `<g data-rsa-key="private">
  ${text(1145, 303, 'Private key (d, n)', 'section-label')}${text(1145, 381, `(${rsa.d}, ${rsa.n})`, 'math')}
  ${formula(1145, 560, `D(c) = ${power('c', rsa.d)} mod ${rsa.n}`, 'decrypt', 'math-compact')}
</g>`;

export const rsaKeyRules = publicKey + privateKey;

const encryptions = rsa.messages.map((message, i) => `<g data-rsa-message="${message}" data-rsa-ciphertext="${rsa.ciphertexts[i]}">
  ${formula(800, 413 + 160 * i, `E(${message}) = ${power(message, rsa.e)} mod ${rsa.n} = ${rsa.ciphertexts[i]}`, 'encrypt-output')}
</g>`).join('');
const product = `${rsa.ciphertexts.join(' × ')} = ${rsa.combined}`;

export const rsaStills = [
  still('51-textbook-rsa-keys', title, 'The public and private keys and the textbook RSA encryption and decryption rules.',
    text(800, 215, `Modulus n = ${rsa.n}`, 'section-label') + rsaKeyRules + caveat, notes),
  still('51-encrypt-2-and-4', title, 'Textbook RSA encrypts 2 to 8 and 4 to 31 under the public key.',
    text(800, 271, 'Encrypt with the public key', 'handwritten') + encryptions + caveat, notes),
  still('51-multiply-ciphertexts', title, 'Multiplying the ciphertexts 8 and 31 modulo 33 gives the ciphertext 17.',
    text(800, 326, 'Multiply ciphertexts', 'handwritten')
    + formula(800, 487, `${rsa.ciphertexts.join(' × ')} mod ${rsa.n} = ${rsa.combined}`, 'multiply') + caveat, notes),
  still('51-decrypt-product', title, 'Decrypting the ciphertext product 17 gives 8, which is the plaintext product 2 times 4.',
    text(800, 285, 'Decrypt the result', 'handwritten')
    + formula(800, 438, `D(${rsa.combined}) = ${power(rsa.combined, rsa.d)} mod ${rsa.n} = ${rsa.result}`, 'decrypt-output')
    + formula(800, 634, `Plaintext check: ${rsa.messages.join(' × ')} = ${rsa.result}`, 'plaintext-check', 'math-compact') + caveat, notes),
  still('51-multiplicative-homomorphism', title, 'The algebra shows multiplication is preserved modulo n.',
    formula(800, 374, `E(a)E(b) ≡ ${power('a', 'e')}${power('b', 'e')} ≡ ${power('(ab)', 'e')} ≡ E(ab)`, 'correspondence')
    + text(800, 454, 'modulo n', 'section-label') + text(800, 646, 'Multiplicative Homomorphism', 'handwritten') + caveat, notes),
  still('51-homomorphic-encryption', title, 'Parallel plaintext and ciphertext products correspond under entrywise encryption modulo 33.',
    `${text(276, 348, 'Plaintext', 'section-label plain-label')}
      ${text(276, 554, 'Ciphertext', 'section-label cipher-label')}
      <g data-rsa-step="parallel">
        ${text(556, 352, String(rsa.messages[0]), 'math')}${text(661, 352, '×', 'math')}
        ${text(775, 352, String(rsa.messages[1]), 'math')}${text(887, 352, '=', 'math')}
        ${text(1000, 352, String(rsa.result), 'math')}
        ${text(556, 558, String(rsa.ciphertexts[0]), 'math')}${text(661, 558, '×', 'math')}
        ${text(775, 558, String(rsa.ciphertexts[1]), 'math')}${text(887, 558, '=', 'math')}
        ${text(1000, 558, String(rsa.combined), 'math')}${text(1195, 549, `(mod ${rsa.n})`, 'section-label')}
        ${[556, 775, 1000].map((x) => arrow(x, 384, x, 479, 'encrypted') + text(x + 54, 435, 'E', 'small cipher-label')).join('')}
      </g>
      ${text(800, 714, 'Homomorphic Encryption', 'handwritten')}${caveat}`, notes),
] as const;
