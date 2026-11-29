import { still, text } from './art';

const icons = {
  id: `<path class="icon-blue" d="M-71-45l145-3 2 89-146 6z"/>
    <path class="ink-line" d="M-54-25H-9v50h-45zm63 7h44M9 0h50M9 17h35"/>
    <circle class="icon-blue" cx="-32" cy="-9" r="7"/><path class="ink-line" d="M-44 12q11-16 25 0"/>`,
  wallet: `<path class="icon-green" d="M-64-25l12-26 107-3-10 39z"/>
    <path class="icon-green" d="M-70-27l126 1q17 0 17 12L71 40Q69 50 55 49l-125-1z"/>
    <path class="icon-green" d="M35-7h43v31H35q-19-16 0-31z"/><circle class="ink-line" cx="49" cy="8" r="4"/>`,
  password: `<path class="icon-purple" d="M-73-28Q-73-42-59-42H58Q74-42 74-28V29Q74 43 59 43H-60Q-73 43-73 29Z"/>
    <path class="ink-line" d="M-49 0h22m-11-11v22m-8-19 16 16m0-16-16 16m35-8h22M0-11v22m-8-19 16 16m0-16-16 16m35-8h22m-11-11v22m-8-19 16 16m0-16-16 16"/>
    <path class="ink-line" d="M60-17v34"/>`,
  ballot: `<path class="icon-purple" d="M-58 3l15-22 95 2L66 3l-4 45-122-3Z"/>
    <path class="ink-line" d="M-59 4h125m-89-8h56"/>
    <path class="icon-purple" d="M-22-54l53-12 16 51-55 14Z"/>
    <path class="ink-line" d="M-7-35l11 7 12-17"/>`,
  diploma: `<path class="paper" d="M-64-41l137 2-10 91-138-2z"/>
    <path class="ink-line" d="M-50-22h92M-51-5h60m-61 17h51"/>
    <path class="gold" d="M21 27l-3 36 15-9 13 9 5-36"/>
    <circle class="gold" cx="34" cy="22" r="18"/>
    <path class="ink-line" d="M27 22l5 6 9-12"/>`,
  ledger: `<path class="icon-blue" d="M-65-47l125-2 3 96-129 2z"/>
    <path class="ink-line" d="M-43-46V48m21-71H45m-67 24H42m-64 22h69m-23-46v46"/>
    <path class="icon-blue" d="M-76-30h22m-22 32h22m-22 30h22"/>
    <path class="ink-line" d="M31-11h9m-9 22h9"/>`,
} as const;

const cases = [
  { id: 'age', kind: 'Age verification', claim: ['I’m at least 18'], limit: 'without revealing identity or DOB', icon: 'id' },
  { id: 'funds', kind: 'Proof of funds', claim: ['I can afford this'], limit: 'without revealing my balance', icon: 'wallet' },
  { id: 'authentication', kind: 'Authentication', claim: ['I know the secret'], limit: 'without sending the secret', icon: 'password' },
  { id: 'voting', kind: 'Voting', claim: ['My ballot is valid'], limit: 'without revealing my vote', icon: 'ballot' },
  { id: 'credentials', kind: 'Credentials', claim: ['I’m qualified'], limit: 'without my entire academic record', icon: 'diploma' },
  { id: 'transactions', kind: 'Confidential transactions', claim: ['My transaction', 'satisfies the rules'], limit: 'without revealing private amounts', icon: 'ledger' },
] as const;

export const applicationsStill = still('57-six-claims', 'What Can You Prove?',
  'Six examples pair a claim with the private information it need not disclose.',
  cases.map(({id, kind, claim, limit, icon}, i) => {
    const x = 300 + 500 * (i % 3);
    const y = i < 3 ? 250 : 544;
    return `<g data-proof-case="${id}" transform="translate(${x} ${y})">
      <g data-proof-icon="${icon}">${icons[icon]}</g>
      ${text(0, 102, kind, 'case-label')}
      ${claim.map((line, j) => text(0, 150 + 37 * j, line, 'case-claim')).join('')}
      ${text(0, i < 3 ? 199 : 218, limit, 'case-limit')}
    </g>`;
  }).join('')
    + text(800, 844, 'Prove the statement. Keep the secret.', 'handwritten'),
  `Say aloud that these are illustrative claims, with actual guarantees depending on the statement and the system. Age and qualifications depend on authentic, issuer-backed credentials. Proof of funds needs a trusted or publicly committed balance and an amount defined by the verifier. A ballot or transaction is valid relative to the public rules and must be bound to the actual submitted ballot or transaction. A proof does not inherently hide metadata or prevent identity linkage.

For authentication, a secret needs adequate entropy and a design that does not expose material usable for offline guessing. Bind authentication to a fresh session so it cannot simply be replayed. Explain the examples verbally without teaching a protocol on this slide. Credential data-minimization reference: https://www.w3.org/TR/vc-data-model-2.0/#data-minimization`);

export { cases as applicationCases, icons as applicationIcons };
