import { expect, test, type BrowserContext } from '@playwright/test';

const route = '/talk/m6e/';
const ids = [
  '49-private-paper', '49-paper-back', '49-unreadable-paper', '49-calculator-dilemma', '49-title-question',
  '50-private-inputs', '50-encrypt-inputs', '50-add-ciphertexts', '50-return-ciphertext', '50-decrypt-sum', '50-audience-equation',
  '51-textbook-rsa-keys', '51-encrypt-2-and-4', '51-multiply-ciphertexts', '51-decrypt-product',
  '51-multiplicative-homomorphism', '51-homomorphic-encryption',
  '52-two-operations', '52-plaintext-tree', '52-encrypted-tree', '52-fully-homomorphic',
  '53-normal-exposure', '53-local-encryption', '53-encrypted-evaluation', '53-encrypted-response', '53-local-decryption',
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
  await context.routeWebSocket(/.*/, (socket) => {
    failures.push(socket.url());
    void socket.close();
  });
  context.on('weberror', (error) => failures.push(error.error().message));
  context.on('requestfailed', (request) => failures.push(`${request.url()} (${request.failure()?.errorText})`));
  context.on('response', (response) => { if (response.status() >= 400) failures.push(response.url()); });
  return failures;
}

for (const [width, height] of [[1920, 1080], [1280, 720], [1024, 768]]) {
  test(`all 26 holds navigate offline, fit and respond to direct hashes at ${width} × ${height}`, async ({ page, context, baseURL }) => {
    const failures = await offline(context, baseURL!);
    await page.setViewportSize({ width, height });
    await page.goto(route);
    const present = page.locator('.reveal.ready section.present');
    const all = page.locator('.slides > section');
    await expect(present).toHaveAttribute('id', ids[0]);
    expect(await all.evaluateAll((sections) => sections.map(({ id }) => id))).toEqual(ids);
    await expect(page.locator('.presenter, .scene-root, .slides input, .slides button')).toHaveCount(0);

    for (const [index, id] of ids.entries()) {
      if (index) await page.keyboard.press('ArrowRight');
      await expect(present).toHaveAttribute('id', id);
      await expect(present.locator('h1')).toHaveCount(index < 4 ? 0 : 1);
      await expect(present.locator('.notes')).toContainText(/Disclose aloud|Tell the audience this is a staged/);
      const metrics = await present.locator('.talk-sheet').evaluate(async (sheet) => {
        await document.fonts.ready;
        const canvas = sheet.getBoundingClientRect();
        const title = sheet.querySelector('h1')?.getBoundingClientRect();
        const bbox = sheet.querySelector('svg')!.getBBox();
        return {
          sheet: [canvas.left, canvas.top, canvas.right, canvas.bottom],
          topMargin: title ? (title.bottom - canvas.top) * 900 / canvas.height : 0,
          art: [bbox.x, bbox.y, bbox.x + bbox.width, bbox.y + bbox.height],
          background: getComputedStyle(sheet).backgroundColor,
        };
      });
      expect(Math.min(...metrics.sheet.slice(0, 2)), id).toBeGreaterThanOrEqual(-1);
      expect(metrics.sheet[2], id).toBeLessThanOrEqual(width + 1);
      expect(metrics.sheet[3], id).toBeLessThanOrEqual(height + 1);
      expect(metrics.art[0], id).toBeGreaterThan(48);
      expect(metrics.art[1], id).toBeGreaterThan(metrics.topMargin + 20);
      expect(metrics.art[2], id).toBeLessThan(1552);
      expect(metrics.art[3], id).toBeLessThan(875);
      expect(metrics.background).toBe('rgb(255, 255, 255)');
    }
    const fonts = await page.evaluate(() => [...document.fonts].filter((font) => font.status === 'loaded').map((font) => font.family));
    expect(fonts).toEqual(expect.arrayContaining(['Kalam', 'Patrick Hand']));
    await page.keyboard.press('ArrowLeft');
    await expect(present).toHaveAttribute('id', ids.at(-2)!);
    await expect(page).toHaveURL(`${baseURL}${route}#/${ids.at(-2)}`);
    for (const id of ids) {
      await page.goto(`${route}#/${id}`);
      await expect(present).toHaveAttribute('id', id);
    }
    await page.reload();
    await expect(present).toHaveAttribute('id', ids.at(-1)!);
    expect(failures).toEqual([]);
  });
}

test('the paper handoff leads to the final freeze and calculator dilemma', async ({ page }) => {
  await page.goto(route);
  const panels = page.locator('.slides > section[id^="49-"]');
  for (let i = 0; i < 5; ++i) {
    const panel = panels.nth(i);
    await expect(panel.locator('[data-character]')).toHaveCount(2);
    expect(await panel.locator('[data-character]').evaluateAll((actors) => actors.map((actor) => actor.getAttribute('data-character'))))
      .toEqual(['alice', 'charlie']);
    await expect(panel.locator('[data-story-paper]')).toHaveAttribute('data-story-paper', i < 2 ? 'private-numbers' : 'ciphertext');
    await expect(panel.locator('[data-prop=calculator]')).toHaveCount(i < 3 ? 0 : 1);
    await expect(panel.locator('.art')).not.toContainText(/homomorphic|RSA|18\s+27.*◇/i);
  }
  await expect(panels.last().locator('h1')).toHaveText('Can you calculate what you cannot see?');
  expect(await panels.nth(3).locator('.art').innerHTML()).toBe(await panels.last().locator('.art').innerHTML());
  await expect(panels.last().locator('.notes')).toContainText('ordinary calculator has no way to interpret');
});

test('addition hides inputs and result from the evaluator and keeps the symbolic annotation separate', async ({ page }) => {
  await page.goto(`${route}#/50-private-inputs`);
  const panels = page.locator('.slides > section[id^="50-"]');
  const inputs = await panels.first().locator('[data-party="alice"] [data-plain]').evaluateAll((nodes) =>
    nodes.map((node) => Number(node.getAttribute('data-plain'))));
  expect(inputs).toEqual([5, 7]);
  await expect(panels.nth(1).locator('[data-party="alice"] [data-cipher] .cipher-code')).toHaveText(['c₁', 'c₂']);
  await expect(panels.nth(2).locator('[data-cipher-add]')).toContainText('⊕');
  await expect(panels.nth(2).locator('[data-cipher-add] [data-cipher] .cipher-code')).toHaveText(['c₁', 'c₂', 'cΣ']);
  await expect(panels.nth(3).locator('[data-transfer]')).toHaveAttribute('data-transfer', 'encrypted-return');
  for (let i = 0; i < 6; ++i) {
    const panel = panels.nth(i);
    await expect(panel.locator('[data-party="charlie"] [data-plain], [data-party="charlie"] [data-secret-key]')).toHaveCount(0);
    await expect(panel.locator('[data-party="alice"] [data-secret-key]')).toHaveCount(i === 0 ? 0 : 1);
    await expect(panel.locator('[data-local-decryption]')).toHaveCount(i < 4 ? 0 : 1);
  }
  await expect(panels.nth(4).locator('[data-local-decryption] [data-plain]')).toHaveAttribute('data-plain', String(inputs[0] + inputs[1]));
  await expect(panels.last().locator('[data-audience-only]')).toContainText('Encrypted 5 ⊕ encrypted 7 → encrypted result for 12');
  await expect(panels.last().locator('[data-party="charlie"]')).not.toContainText(/encrypted [57]|12/i);
  await expect(panels.last().locator('.notes')).toContainText('need not match the bits of a fresh encryption');
});

test('textbook RSA values and the correspondence are exact under independent modular arithmetic', async ({ page }) => {
  await page.goto(`${route}#/51-textbook-rsa-keys`);
  const keys = page.locator(section('51-textbook-rsa-keys'));
  await expect(keys.locator('[data-rsa-key="public"] .math')).toHaveText('(3, 33)');
  await expect(keys.locator('[data-rsa-key="private"] .math')).toHaveText('(7, 33)');
  await expect(keys.locator('[data-rsa-step="encrypt"] tspan')).toHaveText('3');
  await expect(keys.locator('[data-rsa-step="decrypt"] tspan')).toHaveText('7');
  const panels = page.locator('.slides > section[id^="51-"]');
  await expect(panels.locator('.visible-risk')).toHaveText(Array(6).fill('Textbook RSA · insecure toy example'));
  await expect(panels.locator('[data-character]')).toHaveCount(0);
  for (const art of await panels.locator('.art').all()) await expect(art).not.toContainText(/gcd|φ|p = 3/);
  await expect(keys.locator('.notes')).toContainText('gcd(3, 20) = 1');
  await expect(keys.locator('.notes')).toContainText('RSAES-OAEP uses randomized encoding');

  const [p, q, e, d, n] = [3n, 11n, 3n, 7n, 33n];
  const phi = (p - 1n) * (q - 1n);
  expect(p * q).toBe(n);
  expect(phi % e).toBe(2n); // e is prime, so e and φ are coprime.
  expect(e * d % phi).toBe(1n);
  const samples = await panels.nth(1).locator('[data-rsa-message]').evaluateAll((nodes) => nodes.map((node) =>
    [node.getAttribute('data-rsa-message')!, node.getAttribute('data-rsa-ciphertext')!]));
  expect(samples).toEqual([['2', '8'], ['4', '31']]);
  const [a, b] = samples.map(([m, c]) => {
    expect(BigInt(m) ** e % n).toBe(BigInt(c));
    return BigInt(m);
  });
  const combined = (a ** e % n) * (b ** e % n) % n;
  expect(combined).toBe(17n);
  expect(combined ** d % n).toBe(a * b);
  for (let x = 0n; x < n; ++x) {
    for (let y = 0n; y < n; ++y) {
      expect((x ** e % n) * (y ** e % n) % n).toBe(((x * y) % n) ** e % n);
    }
  }
  await expect(panels.nth(2).locator('[data-rsa-step="multiply"]')).toHaveText('8 × 31 mod 33 = 17');
  const decryption = panels.nth(3).locator('[data-rsa-step="decrypt-output"]');
  await expect(decryption.locator('tspan')).toHaveText('7');
  await expect(decryption).toHaveText(/D\(17\) = 17.* mod 33 = 8/);
  await expect(panels.nth(4).locator('[data-rsa-step="correspondence"] tspan')).toHaveText(['e', 'e', 'e']);
  await expect(panels.last().locator('[data-rsa-step="parallel"] .he-arrow.encrypted')).toHaveCount(6);
});

test('the plaintext and ciphertext circuits share their gates and edges, with only the final decryption', async ({ page }) => {
  await page.goto(`${route}#/52-plaintext-tree`);
  const plain = page.locator('[data-tree="plaintext"]');
  const encrypted = page.locator('[data-tree="ciphertext"]');
  const edges = [
    ['a', 'left'], ['b', 'left'], ['c', 'right'], ['d', 'right'], ['left', 'result'], ['right', 'result'],
  ];
  for (const tree of [plain, encrypted]) {
    expect(await tree.locator('[data-edge-from]').evaluateAll((nodes) => nodes.map((node) =>
      [node.getAttribute('data-edge-from'), node.getAttribute('data-edge-to')]))).toEqual(edges);
    expect(await tree.locator('[data-operation]').evaluateAll((nodes) => nodes.map((node) =>
      [node.getAttribute('data-gate'), node.getAttribute('data-operation')]))).toEqual([
      ['left', '+'], ['right', '+'], ['result', '×'],
    ]);
  }
  const values = await plain.locator('[data-input] [data-plain]').evaluateAll((nodes) =>
    nodes.map((node) => Number(node.getAttribute('data-plain'))));
  expect(values).toEqual([3, 4, 5, 2]);
  const left = values[0] + values[1];
  const right = values[2] + values[3];
  await expect(plain.locator('[data-gate] .plain-label')).toHaveText([left, right, left * right].map(String));
  await expect(encrypted.locator('[data-cipher] .cipher-code')).toHaveText(['c₁', 'c₂', 'c₃', 'c₄']);
  await expect(encrypted.locator('[data-gate] .cipher-code')).toHaveText(['c₅', 'c₆', 'c₇']);
  await expect(encrypted).not.toContainText(/E\(|49/);
  await expect(page.locator('[data-audience-only] text').filter({ hasText: /E\(7\)/ })).toHaveCount(2);
  await expect(page.locator('[data-keyholder] [data-cipher]')).toHaveAttribute('data-cipher', 'c₇');
  await expect(page.locator('[data-keyholder] [data-plain]')).toHaveAttribute('data-plain', '49');
  await expect(page.locator('[data-expanded-circuit] text')).toHaveText(['+', '×', '+', '×', '×', '+', '×']);
});

test('the AI example isolates readable content and key custody across both directions', async ({ page }) => {
  await page.goto(`${route}#/53-normal-exposure`);
  const panels = page.locator('.slides > section[id^="53-"]');
  const channels = ['plaintext-to-server', '', 'ciphertext-to-server', 'ciphertext-to-client', 'ciphertext-to-client'];
  for (const [index, channel] of channels.entries()) {
    const panel = panels.nth(index);
    const server = panel.locator('[data-service-party="charlie"]');
    await expect(panel.locator('[data-privacy-boundary]')).toHaveCount(1);
    await expect(server.locator('[data-document="plain"]')).toHaveCount(index === 0 ? 1 : 0);
    await expect(server.locator('[data-secret-key], [data-document="answer"]')).toHaveCount(0);
    await expect(panel.locator('[data-service-party="alice"] [data-secret-key]')).toHaveCount(index ? 1 : 0);
    await expect(panel.locator('.art')).not.toContainText(/OpenAI|ChatGPT|Google|Microsoft|milliseconds/i);
    if (channel) {
      const arrow = panel.locator(`[data-channel="${channel}"] path`).first();
      expect(await arrow.getAttribute('d')).toMatch(index >= 3 ? /^M933 392L635 392$/ : /^M63[03] 392L933 392$/);
    } else await expect(panel.locator('[data-channel]')).toHaveCount(0);
  }
  await expect(panels.last().locator('[data-service-decryption] [data-document="answer"]')).toContainText('Review topics');
  await expect(panels.last().locator('.art')).toContainText('The server computes. Alice decrypts.');
  await expect(panels.last().locator('.notes')).toContainText('timing, traffic sizes');
});

test('speaker preview follows direct staging navigation and all prior deck entries load offline', async ({ page, context, baseURL }) => {
  const failures = await offline(context, baseURL!);
  const loadedFonts = async (element: Element) => {
    element.getBoundingClientRect();
    await element.ownerDocument.fonts.ready;
  };
  await page.goto(`${route}#/52-encrypted-tree`);
  await expect(page.locator('.reveal.ready section.present')).toHaveAttribute('id', '52-encrypted-tree');
  await page.locator('section.present .talk-sheet').evaluate(loadedFonts);
  const popup = page.waitForEvent('popup');
  await page.keyboard.press('s');
  const speaker = await popup;
  const preview = speaker.frameLocator('#current-slide iframe');
  await expect(preview.locator('section.present')).toHaveAttribute('id', '52-encrypted-tree');
  await expect(speaker.getByText(/Fully homomorphic encryption supports evaluation/)).toBeVisible();
  await preview.locator('section.present .talk-sheet').evaluate(loadedFonts);
  await page.bringToFront();
  await page.keyboard.press('ArrowRight');
  await expect(preview.locator('section.present')).toHaveAttribute('id', '52-fully-homomorphic');
  await preview.locator('section.present .talk-sheet').evaluate(loadedFonts);
  await page.keyboard.press('ArrowRight');
  await expect(preview.locator('section.present')).toHaveAttribute('id', '53-normal-exposure');
  await expect(speaker.getByText(/CryptoNets is a primary research example/)).toBeVisible();
  await preview.locator('section.present .talk-sheet').evaluate(loadedFonts);
  await speaker.close();

  await page.goto('/talk/#/48-points-determine-curve');
  await expect(page.locator('.reveal.ready .slides > section')).toHaveCount(63);
  await expect(page.locator('section.present')).toHaveAttribute('id', '48-points-determine-curve');
  await page.keyboard.press('k');
  await expect(page.locator('.playback-state')).toContainText('One bold cubic');
  await page.keyboard.press('r');
  await expect(page.locator('.playback-state')).toContainText('0.00 /');
  await page.locator('section.present .talk-sheet:visible').evaluate(loadedFonts);
  await page.goto('/talk/?print');
  await expect(page.locator('.print-deck .talk-sheet')).toHaveCount(63);
  await expect(page.locator('.print-deck .slides > section').nth(60)).toHaveAttribute('id', '61-from-sudoku-to-anything');
  await expect(page.locator('.m6e-sheet')).toHaveCount(5);
  await page.locator('.print-deck').evaluate(loadedFonts);
  for (const path of ['/', '/review/', '/library/', '/engine/']) {
    const response = await page.goto(path);
    expect(response?.ok(), path).toBe(true);
    await expect(page.locator('main'), path).toBeVisible();
    await page.locator('main').evaluate(loadedFonts);
  }
  for (const archive of ['staging', 'm5a', 'm5b', 'm5c', 'm5d', 'm5e', 'm5f', 'm5g', 'm5h', 'm6a', 'm6b', 'm6c', 'm6d']) {
    await page.goto(`/talk/${archive}/`);
    const artwork = page.locator('.reveal.ready section.present .talk-sheet');
    await expect(artwork, archive).toBeVisible();
    await artwork.evaluate(loadedFonts);
  }
  expect(failures).toEqual([]);
});
