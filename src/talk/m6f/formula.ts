import { still, text } from './art';
import { scholar } from './scholars';

const deltaOne = '2b³ − 9abc + 27a²d';
const deltaZero = 'b² − 3ac';
const negativeDeltaOne = '−2b³ + 9abc − 27a²d';

function cubeTerm(y: number, sign: '+' | '−'): string {
  const first = sign === '+';
  return `<g data-cubic-term="${first ? 'plus' : 'minus'}">
    ${text(373, y + 16, first ? '−b + ωᵏ' : '+ ω⁻ᵏ', 'symbol')}
    <path class="formula-rule" d="M462 ${y + 18}l12-5 17 32 20-88H1548"/>
    ${text(462, y + 9, '3', 'small')}
    <g data-cubic-radicand>
      ${text(527, y + 4, negativeDeltaOne, 'left symbol')}
      ${text(928, y + 4, sign, 'symbol')}
      <path class="formula-rule" d="M952 ${y - 7}l9-3 11 24 12-49H1541"/>
      ${text(993, y + 4, `(${deltaOne})² − 4(${deltaZero})³`, 'left symbol inner-symbol')}
      <path class="formula-rule" d="M525 ${y + 21}H1541"/>
      ${text(1032, y + 58, '2', 'symbol')}
    </g>
  </g>`;
}

const formulaNotes = `Say aloud that this is a modern general cubic formula and the figures are a fictional visual joke. The historical page never showed this expression. There is no derivation to follow on the slide.

For a nonzero a, define Δ₀=b²−3ac and Δ₁=2b³−9abc+27a²d. Pick one square root S of Δ₁²−4Δ₀³. The displayed radicands are (−Δ₁+S)/2 and (−Δ₁−S)/2. Let U and V be compatible cube roots of those two radicands: UV=Δ₀. If one radicand is nonzero, select a cube root of that radicand and obtain the other cube root by dividing Δ₀ by the selected root. This includes the one-zero case, where the other cube root is zero. If both radicands are zero, take U=V=0 and x=−b/(3a) is a triple root. For repeated roots, the three valid branch indices are still used and the corresponding values can coincide. Either choice of S merely exchanges the two radicands.

With x=y−b/(3a), the depressed cubic has p=(3ac−b²)/(3a²). For its radicals u=U/(3a) and v=V/(3a), the pairing condition is uv=−p/3. Multiply the compatible U and V by inverse powers ωᵏ and ω⁻ᵏ, respectively, where ω=e^(2πi/3), and take k=0,1,2 to list the roots with multiplicity. Independent principal cube roots need not obey the pairing. This formulation also covers complex intermediate values when all three roots are real. Source: https://www.math.chalmers.se/Math/Grundutb/GU/MVA200/H16/lec5.pdf`;

export const formulaStill = still('56-expanded-cubic-formula', 'Fine, Here’s the Formula',
  'A large, fully expanded modern formula for the root of a general cubic sits above two small Renaissance figures.',
  `<g data-general-cubic>
    ${text(800, 210, 'ax³ + bx² + cx + d = 0     (a ≠ 0)', 'math')}
    <g data-expanded-formula aria-label="x sub k equals negative b plus two compatible cube root terms weighted by omega to k and omega to negative k, all divided by 3 a.">
      ${cubeTerm(345, '+')}
      ${cubeTerm(486, '−')}
      ${text(202, 603, 'xₖ =', 'formula-prefix')}
      <path class="formula-rule" d="M300 588H1548"/>
      ${text(924, 640, '3a', 'formula-prefix')}
    </g>
    <g data-branch-rule>
      ${text(800, 715, 'Choose the two cube roots so their product is b² − 3ac.', 'statement')}
      <text x="800" y="765" class="symbol">ω = e<tspan baseline-shift="super" font-size="62%">2πi/3</tspan>     •     k = 0, 1, 2</text>
    </g>
  </g>
  ${scholar('Tartaglia', 'proud', 336, 766, .46)}
  ${scholar('Fior', 'shocked', 1338, 766, .46, true)}`, formulaNotes);
