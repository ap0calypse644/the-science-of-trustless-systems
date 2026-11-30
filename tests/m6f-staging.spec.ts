import { expect, test, type BrowserContext } from '@playwright/test';

const route = '/talk/m6f/';
const ids = [
  '54-request-id', '54-exposed-id', '54-prove-the-claim',
  '55-thirty-problems', '55-secret-method', '55-first-verification', '55-thirty-solved', '55-knowledge-withheld',
  '56-expanded-cubic-formula', '57-six-claims',
] as const;
const section = (id: typeof ids[number]) => `.slides > section[id="${id}"]`;

async function offline(context: BrowserContext, baseURL: string): Promise<string[]> {
  const origin = new URL(baseURL).origin;
  const failures: string[] = [];
  await context.route('**/*', (route) => {
    if (new URL(route.request().url()).origin === origin) return route.continue();
    failures.push(route.request().url());
    return route.abort();
  });
  await context.routeWebSocket(/.*/, (socket) => { failures.push(socket.url()); void socket.close(); });
  context.on('weberror', (error) => failures.push(error.error().message));
  context.on('requestfailed', (request) => failures.push(`${request.url()} (${request.failure()?.errorText})`));
  context.on('response', (response) => { if (response.status() >= 400) failures.push(response.url()); });
  return failures;
}

async function fontsReady(element: Element): Promise<void> {
  element.getBoundingClientRect();
  await element.ownerDocument.fonts.ready;
}

for (const [width, height] of [[1920, 1080], [1280, 720], [1024, 768]]) {
  test(`ten staging holds fit and navigate offline at ${width} × ${height}`, async ({ page, context, baseURL }) => {
    const failures = await offline(context, baseURL!);
    await page.setViewportSize({ width, height });
    await page.goto(route);
    const current = page.locator('.reveal.ready section.present');
    await expect(current).toHaveAttribute('id', ids[0]);
    expect(await page.locator('.slides > section').evaluateAll((elements) => elements.map(({id}) => id))).toEqual(ids);
    await expect(page.locator('.scene-root, .presenter, .slides button, .slides input')).toHaveCount(0);
    for (const [index, id] of ids.entries()) {
      if (index) await page.keyboard.press('ArrowRight');
      await expect(current).toHaveAttribute('id', id);
      await expect(current.locator('.notes')).toContainText('Say aloud');
      const bounds = await current.locator('.talk-sheet').evaluate(async (sheet) => {
        await document.fonts.ready;
        const canvas = sheet.getBoundingClientRect();
        const title = sheet.querySelector('h1')!.getBoundingClientRect();
        const art = sheet.querySelector('svg')!.getBBox();
        return {
          canvas: [canvas.left, canvas.top, canvas.right, canvas.bottom],
          titleBottom: (title.bottom - canvas.top) * 900 / canvas.height,
          art: [art.x, art.y, art.x + art.width, art.y + art.height],
          paper: getComputedStyle(sheet).backgroundColor,
        };
      });
      expect(Math.min(...bounds.canvas.slice(0, 2)), id).toBeGreaterThanOrEqual(-1);
      expect(bounds.canvas[2], id).toBeLessThanOrEqual(width + 1);
      expect(bounds.canvas[3], id).toBeLessThanOrEqual(height + 1);
      expect(bounds.art[0], id).toBeGreaterThan(43);
      expect(bounds.art[1], id).toBeGreaterThan(bounds.titleBottom + 18);
      expect(bounds.art[2], id).toBeLessThan(1558);
      expect(bounds.art[3], id).toBeLessThan(880);
      expect(bounds.paper).toBe('rgb(255, 255, 255)');
    }
    const fonts = await page.evaluate(() => [...document.fonts].filter(({status}) => status === 'loaded').map(({family}) => family));
    expect(fonts).toEqual(expect.arrayContaining(['Kalam', 'Patrick Hand']));
    await page.keyboard.press('ArrowLeft');
    await expect(page).toHaveURL(`${baseURL}${route}#/56-expanded-cubic-formula`);
    for (const id of ids) {
      await page.goto(`${route}#/${id}`);
      await expect(current).toHaveAttribute('id', id);
    }
    await page.reload();
    await expect(current).toHaveAttribute('id', ids.at(-1)!);
    expect(failures).toEqual([]);
  });
}

test('the ID reveals five fields and the selective claim exposes only the age predicate', async ({ page }) => {
  await page.goto(route);
  const request = page.locator(section('54-request-id'));
  await expect(request.locator('.art')).toContainText('18 or older');
  await expect(request.locator('[data-credential]')).toHaveCount(0);
  const card = page.locator(section('54-exposed-id')).locator('[data-credential="synthetic"]');
  await expect(card).toContainText('Sample ID · classroom example');
  const fields = await card.locator('[data-id-field]').evaluateAll((nodes) => nodes.map((node) => node.getAttribute('data-id-field')));
  expect(fields.sort()).toEqual(['Address', 'Date of birth', 'ID number', 'Name', 'Photo']);
  await expect(card).toContainText('4 February 2004');
  const last = page.locator(section('54-prove-the-claim'));
  await expect(last.locator('[data-id-field]')).toHaveCount(0);
  await expect(last.locator('[data-age-claim]')).toHaveText('Age ≥18');
  await expect(last.locator('.art')).toContainText('Can Alice prove just this?');
  await expect(last.locator('.art')).not.toContainText(/2004|Paper Lane|Alice Example|SAMPLE-054/);
  await expect(last.locator('.notes')).toContainText('30 November 2026');
  await expect(last.locator('.notes')).toContainText('validate the issuer’s signature');
});

test('the historical reenactment separates the reported tally from four verified classroom substitutions', async ({ page }) => {
  await page.goto(`${route}#/55-thirty-problems`);
  const challenge = page.locator(section('55-thirty-problems'));
  await expect(challenge.locator('.art')).toContainText('Italy, 1535');
  await expect(challenge.locator('[data-problem-stack]')).toHaveAttribute('data-problem-stack', '30');
  await expect(challenge.locator('[data-scholar]')).toHaveCount(2);
  await expect(challenge.locator('.notes')).toContainText('each set thirty problems');
  await expect(challenge.locator('.notes')).toContainText('shared it with Fior');
  const desk = page.locator(section('55-secret-method'));
  await expect(desk.locator('[data-desk], [data-realization], [data-locked-formula]')).toHaveCount(3);
  for (const panel of await page.locator('.slides > section[id^="55-"]').all()) {
    await expect(panel.locator('[data-character], [data-expanded-formula]')).toHaveCount(0);
    await expect(panel.locator('.art')).not.toContainText('Illustrative modern equation');
  }
  const first = page.locator(section('55-first-verification'));
  await expect(first.locator('[data-duel-example]')).toContainText('2³ + 2(2) = 12');
  await expect(first.locator('.notes')).toContainText('They are not transcriptions of the historical contest questions.');
  const solved = page.locator(section('55-thirty-solved'));
  await expect(solved.locator('[data-duel-tally]')).toContainText('30/30 Tartaglia’s reported tally');
  await expect(solved.locator('[data-duel-example]')).toHaveText([
    /x³ \+ 2x = 12.*→ 2/s, /x³ \+ 5x = 42.*→ 3/s, /x³ \+ 3x = 76.*→ 4/s, /x³ \+ 7x = 160.*→ 5/s,
  ]);
  const examples = await solved.locator('[data-duel-example]').evaluateAll((nodes) => nodes.map((node) => [
    Number(node.getAttribute('data-coefficient')), Number(node.getAttribute('data-root')), Number(node.getAttribute('data-rhs')),
  ]));
  expect(examples).toEqual([[2,2,12], [5,3,42], [3,4,76], [7,5,160]]);
  for (const [p,x,q] of examples) expect(x ** 3 + p * x).toBe(q);
  const result = page.locator(section('55-knowledge-withheld'));
  await expect(result.locator('[data-locked-formula]')).toHaveCount(1);
  await expect(result.locator('.handwritten')).toHaveText(['He demonstrated what he knew', 'without revealing how he knew it.']);
  await expect(result.locator('.notes')).toContainText('not a formal zero-knowledge proof');
});

type Complex = readonly [real: number, imaginary: number];
const add = ([ar, ai]: Complex, [br, bi]: Complex): Complex => [ar + br, ai + bi];
const multiply = ([ar, ai]: Complex, [br, bi]: Complex): Complex => [ar * br - ai * bi, ar * bi + ai * br];
const scale = ([r, i]: Complex, scalar: number): Complex => [r * scalar, i * scalar];
const absolute = ([r, i]: Complex): number => Math.hypot(r, i);
const conjugate = ([r, i]: Complex): Complex => [r, -i];

function oneCubeRoot(value: Complex): Complex {
  const argument = Math.atan2(value[1], value[0]) / 3;
  return scale([Math.cos(argument), Math.sin(argument)], Math.cbrt(absolute(value)));
}

test('expanded formula solves nonmonic, repeated, zero-radicand, and complex cases with paired branches', async ({ page }) => {
  await page.goto(`${route}#/56-expanded-cubic-formula`);
  const art = page.locator(section('56-expanded-cubic-formula'));
  await expect(art.locator('[data-general-cubic]')).toContainText('ax³ + bx² + cx + d = 0');
  await expect(art.locator('[data-cubic-term="plus"] .symbol').first()).toHaveText('−b +');
  await expect(art.locator('[data-cubic-term="minus"] .symbol').first()).toHaveText('+');
  for (const [i, sign] of ['+', '−'].entries()) {
    await expect(art.locator('[data-cubic-radicand]').nth(i).locator('text')).toHaveText([
      '−2b³ + 9abc − 27a²d', sign, '(2b³ − 9abc + 27a²d)² − 4(b² − 3ac)³', '2',
    ]);
  }
  await expect(art.locator('[data-expanded-formula] > .formula-prefix')).toHaveText(['x =', '3a']);
  await expect(art.locator('.art')).not.toContainText(/Δ|ω|xₖ|Choose the two cube roots|k = 0/);
  await expect(art.locator('[data-scholar="Tartaglia"], [data-scholar="Fior"]')).toHaveCount(2);
  await expect(art.locator('.notes')).toContainText('UV=Δ₀');
  await expect(art.locator('.notes')).toContainText('uv=−p/3');
  await expect(art.locator('.notes')).toContainText('both radicands are zero');
  await expect(art.locator('.notes')).toContainText('repeated roots');

  const cases: readonly { polynomial: readonly [number,number,number,number]; roots: readonly Complex[] }[] = [
    { polynomial: [1,-6,11,-6], roots: [[1,0],[2,0],[3,0]] },
    { polynomial: [2,-6,0,8], roots: [[-1,0],[2,0],[2,0]] },
    { polynomial: [1,-3,3,-1], roots: [[1,0],[1,0],[1,0]] },
    { polynomial: [1,-3,3,-9], roots: [[3,0],[0,Math.sqrt(3)],[0,-Math.sqrt(3)]] },
    { polynomial: [1,-3,4,-2], roots: [[1,0],[1,1],[1,-1]] },
    { polynomial: [3,0,-12,0], roots: [[-2,0],[0,0],[2,0]] },
  ];
  const omega: Complex = [-.5, Math.sqrt(3) / 2];
  for (const {polynomial: [a,b,c,d], roots} of cases) {
    const delta0 = b*b - 3*a*c;
    const delta1 = 2*b*b*b - 9*a*b*c + 27*a*a*d;
    const discriminant = delta1*delta1 - 4*delta0*delta0*delta0;
    const squareRoot: Complex = discriminant >= 0 ? [Math.sqrt(discriminant),0] : [0,Math.sqrt(-discriminant)];
    for (const sign of [1,-1]) {
      const u3 = scale(add([-delta1,0], scale(squareRoot, sign)), .5);
      const v3 = scale(add([-delta1,0], scale(squareRoot, -sign)), .5);
      const vFirst = absolute(v3) > absolute(u3);
      const first = oneCubeRoot(vFirst ? v3 : u3);
      const norm = absolute(first) ** 2;
      const second = norm === 0 ? [0,0] as const : scale(conjugate(first), delta0 / norm);
      const [u,v] = vFirst ? [second,first] : [first,second];
      expect(absolute(add(multiply(u,v), [-delta0,0]))).toBeLessThan(1e-10);
      expect(absolute(add(multiply(multiply(u,u),u), scale(u3,-1)))).toBeLessThan(1e-9);
      expect(absolute(add(multiply(multiply(v,v),v), scale(v3,-1)))).toBeLessThan(1e-9);
      const unused = [...roots];
      let uk = u;
      let vk = v;
      for (let k = 0; k < 3; ++k) {
        const x = scale(add([-b,0], add(uk,vk)), 1/(3*a));
        const residual = [b,c,d].reduce<Complex>((sum, coeff) => add(multiply(sum,x), [coeff,0]), [a,0]);
        expect(absolute(residual)).toBeLessThan(1e-9);
        const match = unused.findIndex((target) => absolute(add(x, scale(target,-1))) < 1e-10);
        expect(match).toBeGreaterThanOrEqual(0);
        unused.splice(match,1);
        uk = multiply(uk, omega);
        vk = multiply(vk, conjugate(omega));
      }
      expect(unused).toHaveLength(0);
    }
  }
});

test('the six cases pair the approved claims, privacy captions and icons', async ({ page }) => {
  await page.goto(`${route}#/57-six-claims`);
  const art = page.locator(section('57-six-claims'));
  const actual = await art.locator('[data-proof-case]').evaluateAll((nodes) => nodes.map((node) => [
    node.getAttribute('data-proof-case'),
    node.querySelector('[data-proof-icon]')!.getAttribute('data-proof-icon'),
    [...node.querySelectorAll('.case-claim')].map((text) => text.textContent).join(' '),
    node.querySelector('.case-limit')!.textContent,
  ]));
  expect(actual).toEqual([
    ['age','id','I’m at least 18','without revealing identity or DOB'],
    ['funds','wallet','I can afford this','without revealing my balance'],
    ['authentication','password','I know the secret','without sending the secret'],
    ['voting','ballot','My ballot is valid','without revealing my vote'],
    ['credentials','diploma','I’m qualified','without my entire academic record'],
    ['transactions','ledger','My transaction satisfies the rules','without revealing private amounts'],
  ]);
  await expect(art.locator('.handwritten')).toHaveText('Prove the statement. Keep the secret.');
  await expect(art.locator('.notes')).toContainText('adequate entropy');
  await expect(art.locator('.notes')).toContainText('fresh session');
});

test('speaker notes follow staging and 63 production slides, print pages, archives and diagnostics remain available offline', async ({ page, context, baseURL }) => {
  const failures = await offline(context, baseURL!);
  await page.goto(`${route}#/55-knowledge-withheld`);
  const current = page.locator('.reveal.ready section.present');
  await expect(current).toHaveAttribute('id', '55-knowledge-withheld');
  await current.locator('.talk-sheet').evaluate(fontsReady);
  const opened = page.waitForEvent('popup');
  await page.keyboard.press('s');
  const speaker = await opened;
  const preview = speaker.frameLocator('#current-slide iframe').locator('.reveal.ready section.present');
  await expect(preview).toHaveAttribute('id', '55-knowledge-withheld');
  await expect(speaker.getByText(/classroom reenactment/)).toBeVisible();
  await preview.locator('.talk-sheet').evaluate(fontsReady);
  await page.bringToFront();
  await page.keyboard.press('ArrowRight');
  await expect(preview).toHaveAttribute('id', '56-expanded-cubic-formula');
  await expect(speaker.getByText(/If both radicands are zero/)).toBeVisible();
  await preview.locator('.talk-sheet').evaluate(fontsReady);
  await speaker.close();

  await page.goto('/talk/#/53-fhe-in-the-real-world');
  await expect(page.locator('.reveal.ready .slides > section')).toHaveCount(63);
  await expect(current).toHaveAttribute('id', '53-fhe-in-the-real-world');
  await expect(current.locator('.scene-root')).toHaveAttribute('data-m6e-frame', '53-client-document');
  await page.keyboard.press('k');
  await expect(current.locator('.scene-root')).toHaveAttribute('data-m6e-frame', '53-normal-exposure');
  await page.keyboard.press('r');
  await expect(current.locator('.scene-root')).toHaveAttribute('data-m6e-frame', '53-client-document');
  await current.locator('.scene-root .talk-sheet').evaluate(fontsReady);
  await page.goto('/talk/?print');
  await expect(page.locator('.print-deck .talk-sheet')).toHaveCount(63);
  await expect(page.locator('.print-deck section').nth(60)).toHaveAttribute('id', '61-from-sudoku-to-anything');
  await expect(page.locator('.print-deck .m6f-sheet')).toHaveCount(4);
  await page.locator('.print-deck').evaluate(fontsReady);

  for (const path of ['/', '/review/', '/library/', '/engine/', ...['staging','m5a','m5b','m5c','m5d','m5e','m5f','m5g','m5h','m6a','m6b','m6c','m6d','m6e'].map((name) => `/talk/${name}/`)]) {
    const response = await page.goto(path);
    expect(response?.ok(), path).toBe(true);
    const ready = path.startsWith('/talk/') ? current.locator('.talk-sheet') : page.locator('main');
    await expect(ready, path).toBeVisible();
    await ready.evaluate(fontsReady);
  }
  expect(failures).toEqual([]);
});
