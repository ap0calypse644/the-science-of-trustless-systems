import { character } from '../../illustration/character';
import { server } from '../../illustration/props';
import { arrow, boundary, caption, key, still, text } from './art';

const title = 'FHE in the Real World';
const notes = `Disclose aloud that this is a hypothetical workflow with a fictional confidential document and authored input and response. In the ordinary workflow, the provider receives a readable copy of the document, even if TLS protects it in transit.

In the encrypted workflow Alice locally encodes the input for a compatible model and scheme, then encrypts it under her key. Charlie receives the encrypted input and any necessary publishable evaluation material. Only Alice has the decryption key. With an appropriate secure scheme and parameters, the service evaluates the compiled computation and sends an encrypted result without decrypting either the input or output. Alice decrypts and reads the response locally. This illustrates data confidentiality in the stated model. It does not prove the service evaluated correctly or hide metadata such as timing, traffic sizes or which service Alice contacts.

Supported models and encodings, arithmetic approximations, depth and evaluation costs affect what is practical. This example makes no claim about current consumer services or ordinary-speed full language-model inference. CryptoNets is a primary research example of encrypted inference for a specific neural-network task: https://proceedings.mlr.press/v48/gilad-bachrach16.html`;

type Document = 'plain' | 'cipher-input' | 'cipher-response' | 'answer';

export function documentCard(x: number, y: number, kind: Document): string {
  const encrypted = kind === 'cipher-input' || kind === 'cipher-response';
  const content = kind === 'plain' ? ['Draft plan', 'Internal use'] : kind === 'answer' ? ['Review topics', 'Budget · timeline'] :
    kind === 'cipher-input' ? ['◇ ▪ ⌁', '▧ ⋮ ⊙'] : ['⊙ ◇ ▧', '▪ ⌁ ⋮'];
  return `<g data-document="${kind}" transform="translate(${x} ${y})">
    <path class="he-box ${encrypted ? 'cipher' : 'plain'}" d="M-118-63H81L118-26V63H-118Z"/>
    <path class="he-outline" d="M81-63v37h37"/>
    ${caption(0, -10, content, encrypted ? 'cipher-code' : 'small')}
  </g>`;
}

export function lane(alice: string, charlie: string, handoff: string, takeaway?: string, ordinary = false): string {
  return `${boundary(188, 710)}
    <g data-service-party="alice">
      ${text(339, 229, 'Alice · client', 'section-label')}
      ${character('alice', { x: 228, y: 393, scale: 1.29, pose: 'point' })}
      ${alice}
    </g>
    <g data-service-party="charlie">
      ${text(1225, 229, ordinary ? 'Charlie · AI provider' : 'Charlie · compatible AI service', 'section-label')}
      ${server(1253, 410, true)}${server(1392, 411, true)}
      ${character('charlie', { x: 1070, y: 547, scale: .76, facing: 'left', pose: 'point' })}
      ${charlie}
    </g>
    ${handoff}
    ${takeaway === undefined ? '' : text(800, 834, takeaway, 'handwritten')}`;
}

const input = documentCard(492, 392, 'plain');
const inputCiphertext = documentCard(492, 392, 'cipher-input');
const outputCiphertext = documentCard(492, 392, 'cipher-response');
const clientKey = key(457, 620);

const exposed = `<g data-channel="plaintext-to-server">${arrow(633, 392, 933, 392, 'exposed')}
  ${text(800, 299, 'Readable document', 'small visible-risk')}</g>`;
const outgoing = `<g data-channel="ciphertext-to-server">${arrow(630, 392, 933, 392, 'encrypted')}
  ${text(800, 299, 'Encrypted input', 'cipher-label')}</g>`;
const returning = `<g data-channel="ciphertext-to-client">${arrow(933, 392, 635, 392, 'encrypted')}
  ${text(800, 299, 'Encrypted response', 'cipher-label')}</g>`;

export const serviceStills = [
  still('53-normal-exposure', title, 'Alice wants help analyzing a confidential document. The ordinary workflow gives the AI provider a readable copy.',
    lane(input + text(492, 493, 'Confidential document', 'plain-label'),
      documentCard(1066, 392, 'plain') + text(1254, 747, 'Provider can read it', 'section-label visible-risk'), exposed,
      'Can you review this confidential plan?', true), notes),
  still('53-local-encryption', title, 'Alice encrypts the document locally for the compatible service. Her secret key remains on the client.',
    lane(documentCard(438, 332, 'plain') + documentCard(627, 528, 'cipher-input')
      + arrow(477, 412, 553, 455, 'encrypted') + text(621, 402, 'Encrypt locally', 'cipher-label') + clientKey, '', ''), notes),
  still('53-encrypted-evaluation', title, 'Only the encrypted input crosses to Charlie. The compatible service evaluates the request on ciphertext.',
    lane(inputCiphertext + clientKey,
      documentCard(1066, 392, 'cipher-input')
      + text(1253, 747, 'Compute on encrypted input', 'section-label cipher-label'), outgoing), notes),
  still('53-encrypted-response', title, 'The compatible service returns an encrypted response to Alice.',
    lane(outputCiphertext + clientKey,
      documentCard(1066, 392, 'cipher-response') + text(1253, 747, 'Response stays encrypted', 'section-label cipher-label'),
      returning), notes),
  still('53-local-decryption', title, 'Alice decrypts the response locally and reads the result. Charlie sees only the encrypted exchange.',
    lane(`<g data-service-decryption>${outputCiphertext}${arrow(490, 463, 490, 502, 'encrypted')}
      ${text(600, 491, 'Decrypt locally', 'small plain-label')}
      ${documentCard(490, 582, 'answer')}</g>${key(200, 670)}`,
      text(1238, 747, 'Input and response stay encrypted here', 'small cipher-label'),
      returning, 'The server computes. Alice decrypts.'), notes),
] as const;
