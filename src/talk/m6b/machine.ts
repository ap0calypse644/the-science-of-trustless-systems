import { character } from '../../illustration/character';
import { text } from './art';

const keyboard = ['QWERTZUIO', 'ASDFGHJK', 'PYXCVBNML'] as const;

function keys(kind: 'lamp' | 'key', y: number): string {
  const pitch = kind === 'lamp' ? 52 : 57;
  return `<g data-bank="${kind}">${keyboard.map((row, index) => Array.from(row, (letter, col) => {
    const x = 410 + (col - (row.length - 1) / 2) * pitch;
    const cy = y + index * (kind === 'lamp' ? 33 : 38);
    return `<g data-${kind}="${letter}" transform="translate(${x} ${cy})">
      <circle class="${kind}-face" r="${kind === 'lamp' ? 15 : 17}"/>
      ${text(0, 8, letter, 'machine-glyph')}
    </g>`;
  }).join('')).join('')}</g>`;
}

/** Original cabinet art. Both views share the deck, fascia, lamps, keys and plugboard. */
export function machine(x: number, y: number, scale: number, open = false): string {
  return `<g data-enigma-machine transform="translate(${x} ${y}) scale(${scale})">
    ${open ? `<path data-lid-open class="casing" d="M24 147 L44 14 Q406 5 758 15 L785 149Z"/>
      <path class="wood-side" d="M55 25 Q402 19 742 25 L756 133 H47Z"/>
      <path class="casing" d="M86 46 H707 L713 114 H78Z"/>
      <path class="metal-detail" d="M114 133h115 m362 0h115"/>`
    : '<path class="casing" d="M26 147 L32 106 Q398 98 763 105 L786 146Z"/>'}
    <path class="casing" d="M26 145 L785 145 816 479 7 480Z"/>
    <path class="metal" d="M46 158 Q415 153 767 158 L789 455 29 455Z"/>
    <path class="dark-metal" d="M139 229 L680 229 715 451 105 451Z"/>
    <path class="dark-detail" d="M127 334 H691"/>
    <path class="wood-side" d="M7 479 L816 479 802 554 Q395 570 19 554Z"/>
    <path class="dark-metal" d="M101 490 H719 L710 542 H111Z"/>
    <g data-plugboard>
      ${Array.from(keyboard.join(''), (letter, i) => {
        const x = 134 + (i % 13) * 45.4;
        const y = i < 13 ? 504 : 526;
        return `<g data-plug="${letter}"><circle class="plug" cx="${x}" cy="${y}" r="6"/>
          <circle class="plug" cx="${x + 14}" cy="${y}" r="6"/></g>`;
      }).join('')}
    </g>
    <path class="metal-detail" d="M48 510h29 m672 0h27 M40 467h733"/>
    <path class="dark-metal" d="M257 164H564L574 230H245Z"/>
    <g data-rotor-bank>${['I', 'II', 'III'].map((label, index) => {
      const x = 311 + index * 99;
      return `<g data-rotor="${label}" transform="translate(${x} 0)">
        ${open ? `<path class="wheel-cover" d="M-42 188 Q-36 152 0 151Q34 151 42 188L30 213H-35Z"/>
          <path class="metal-detail" d="M-28 173l8 13 m12-22l4 22 m14-22l-2 22 m15-15l-5 15"/>` : ''}
        <rect class="key-face" x="-24" y="176" width="48" height="42" rx="4"/>
        ${text(0, 205, 'A', 'machine-glyph')}
      </g>`;
    }).join('')}</g>
    ${keys('lamp', 247)}
    ${keys('key', 355)}
  </g>`;
}

export function operator(who: 'alice' | 'bob', x: number, y: number, scale: number, facing: 'left' | 'right' = 'right'): string {
  return `<g data-radio-operator="${who}" transform="translate(${x} ${y}) scale(${facing === 'left' ? -scale : scale} ${scale})">
    ${character(who, { pose: 'hold', expression: 'stand' })}
    <path class="metal-detail" d="M-46-4 Q-47-54-4-60 Q37-60 40-17 M-44-2q-5 25 2 33q7 11 31 10"/>
    <rect class="dark-metal" x="-54" y="-11" width="14" height="37" rx="6"/>
    <rect class="dark-metal" x="33" y="-19" width="13" height="31" rx="6"/>
  </g>`;
}

export function rotorSpool(x: number, y: number, scale: number): string {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <path class="dark-metal" d="M-69-88L27-88 29 88H-69Z"/>
    <ellipse class="metal" cx="27" rx="64" ry="88"/>
    <ellipse class="wheel-cover" cx="-69" rx="58" ry="88"/>
    <ellipse class="dark-metal" cx="-69" rx="22" ry="33"/>
    <path class="metal-detail" d="M-96-61l14 14 m-31 10 20 9 m-23 23h23 m-16 30 17-8 m-4 35 16-13 m39-88-13 11 m27 16-18 8 m22 24h-22 m8 34-16-11"/>
    <path class="dark-detail" d="M-35-74H17 M-19-48H53 M-10-21H71 M-9 10H75 M-13 40H63 M-24 66H48"/>
  </g>`;
}
