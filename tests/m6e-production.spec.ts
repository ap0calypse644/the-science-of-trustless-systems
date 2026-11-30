import { expect, test, type Locator, type Page } from '@playwright/test';

const ids = [
  '49-can-you-calculate', '50-add-first-decrypt-later', '51-textbook-rsa',
  '52-fully-homomorphic-encryption', '53-fhe-in-the-real-world',
] as const;
const holds = [[5, 13, 22, 31, 36], [0, 8, 19, 27, 35, 41], [7, 16, 24, 31, 42, 51], [0, 10, 25, 38], [8, 17, 27, 36, 46]];
const current = (page: Page) => page.locator('.reveal.ready section.present');
const active = (page: Page) => current(page).locator('.scene-root');
const status = (page: Page) => page.locator('.playback-state');

async function open(page: Page, slide: number): Promise<void> {
  await page.goto(`/talk/#/${ids[slide]}`);
  await expect(current(page)).toHaveAttribute('id', ids[slide]);
  await expect(active(page)).toHaveAttribute('data-m6e-frame', /^5[0-3]-|^49-/);
}

async function seek(page: Page, at: number): Promise<void> {
  await page.getByRole('slider', { name: 'Seek' }).evaluate((input: HTMLInputElement, value) => {
    input.valueAsNumber = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }, at);
  await expect(status(page)).toContainText(`· ${at.toFixed(2)} /`);
}

async function horizontalPosition(node: Locator): Promise<number> {
  return node.evaluate((element: SVGGraphicsElement) => {
    const svg = element.ownerSVGElement!.getBoundingClientRect();
    const bounds = element.getBoundingClientRect();
    return (bounds.x + bounds.width / 2 - svg.x) / svg.width * 1600;
  });
}

for (const [width, height] of [[1920, 1080], [1280, 720], [1024, 768]]) {
  test(`all 26 primary compositions exactly match staging at ${width} × ${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/talk/m6e/');
    await expect(current(page)).toHaveAttribute('id', '49-private-paper');
    const approved = await page.locator('.slides > section').evaluateAll((sections) => sections.map((section) => ({
      id: section.id,
      art: section.querySelector('.talk-sheet')!.outerHTML,
    })));
    expect(approved).toHaveLength(26);
    await open(page, 0);
    for (const [index, times] of holds.entries()) {
      if (index) await page.keyboard.press('ArrowRight');
      await expect(current(page)).toHaveAttribute('id', ids[index]);
      const stills = approved.filter(({id}) => id.startsWith(ids[index].slice(0, 2)));
      expect(stills).toHaveLength(times.length);
      for (const [i, still] of stills.entries()) {
        await seek(page, times[i]);
        await expect(active(page)).toHaveAttribute('data-m6e-frame', still.id);
        const sheet = active(page).locator('.talk-sheet');
        expect(await sheet.evaluate((node) => node.outerHTML)).toBe(still.art);
        const bounds = (await sheet.boundingBox())!;
        expect(Math.min(bounds.x, bounds.y)).toBeGreaterThanOrEqual(-1);
        expect(bounds.x + bounds.width).toBeLessThanOrEqual(width + 1);
        expect(bounds.y + bounds.height).toBeLessThanOrEqual(height + 1);
      }
    }
  });
}

test('a single page is handed over, retrieved and encrypted before the calculator freeze', async ({ page }) => {
  await open(page, 0);
  const root = active(page);
  const paper = root.locator('[data-story-paper]');
  await seek(page, 2.9);
  await expect(paper).toHaveAttribute('data-story-paper', 'private-numbers');
  expect(await horizontalPosition(paper)).toBeGreaterThan(710);
  await seek(page, 7);
  expect(await horizontalPosition(paper)).toBeGreaterThan(795);
  await seek(page, 9.6);
  expect(await horizontalPosition(paper)).toBeLessThan(800);
  await seek(page, 15);
  await expect(paper).toHaveAttribute('data-story-paper', 'private-numbers');
  await seek(page, 16.8);
  await expect(paper).toHaveAttribute('data-story-paper', 'ciphertext');
  const sealingPosition = await horizontalPosition(paper);
  expect(sealingPosition).toBeLessThan(700);
  await seek(page, 19);
  expect(await horizontalPosition(paper)).toBeGreaterThan(sealingPosition + 24);
  await seek(page, 27);
  await expect(root.locator('[data-prop="calculator"]')).toHaveCount(1);
  await expect(root.locator('h1')).toHaveCount(0);
  await seek(page, 31);
  const complete = await root.locator('svg').innerHTML();
  await seek(page, 32);
  await expect(root.locator('h1')).toHaveCSS('opacity', '0');
  expect(await root.locator('svg').innerHTML()).toBe(complete);
  await seek(page, 36);
  await expect(root.locator('h1')).toHaveText('Can you calculate what you cannot see?');
  expect(await root.locator('svg').innerHTML()).toBe(complete);
  await expect(root).not.toContainText(/homomorphic|RSA/i);
});

test('additive inputs cross encrypted, the returned result opens locally and audience meaning stays separate', async ({ page }) => {
  await open(page, 1);
  const root = active(page);
  const evaluator = root.locator('[data-party="charlie"]');
  const key = root.locator('[data-secret-key]');
  for (const at of [6.5, 8, 12, 17.6, 23, 29, 33, 38, 41]) {
    await seek(page, at);
    await expect(key).toHaveAttribute('transform', 'translate(357 549)');
    await expect(evaluator.locator('[data-plain], [data-secret-key], [data-audience-only]')).toHaveCount(0);
  }
  await seek(page, 12);
  expect(await horizontalPosition(evaluator.locator('[data-cipher="c₁"]'))).toBeGreaterThan(650);
  expect(await horizontalPosition(evaluator.locator('[data-cipher="c₁"]'))).toBeLessThan(915);
  await expect(evaluator.locator('[data-cipher="cΣ"]')).toHaveCSS('opacity', '0');
  await seek(page, 23);
  const returned = root.locator('[data-party="alice"] [data-cipher="cΣ"]');
  const traveling = await horizontalPosition(returned);
  expect(traveling).toBeGreaterThan(600);
  expect(traveling).toBeLessThan(990);
  await expect(root.locator('[data-plain="12"]')).toHaveCount(0);
  await seek(page, 30);
  await expect(root.locator('[data-plain="12"]')).toHaveCSS('opacity', '0');
  await seek(page, 35);
  await expect(root.locator('[data-local-decryption] [data-plain]')).toHaveAttribute('data-plain', '12');
  await seek(page, 41);
  await expect(root.locator('[data-audience-only]')).toContainText('encrypted result for 12');
  await expect(evaluator).not.toContainText(/encrypted [57]|12/i);
});

test('RSA rules and exact modular outputs reveal in their approved order', async ({ page }) => {
  await open(page, 2);
  const root = active(page);
  await seek(page, 3);
  await expect(root.locator('[data-rsa-step="decrypt"]')).toHaveCSS('opacity', '0');
  await seek(page, 7);
  await expect(root.locator('[data-rsa-key="public"] .math')).toHaveText('(3, 33)');
  await expect(root.locator('[data-rsa-key="private"] .math')).toHaveText('(7, 33)');
  await seek(page, 13);
  await expect(root.locator('[data-rsa-step="encrypt-output"]').last()).toHaveCSS('clip-path', /inset/);
  await seek(page, 16);
  await expect(root.locator('[data-rsa-ciphertext="8"]')).toHaveAttribute('data-rsa-message', '2');
  await expect(root.locator('[data-rsa-ciphertext="31"]')).toHaveAttribute('data-rsa-message', '4');
  await seek(page, 20);
  await expect(root.locator('[data-rsa-step="multiply"]')).toHaveCSS('clip-path', /inset/);
  await seek(page, 24);
  await expect(root.locator('[data-rsa-step="multiply"]')).toHaveText('8 × 31 mod 33 = 17');
  await seek(page, 31);
  await expect(root.locator('[data-rsa-step="plaintext-check"]')).toContainText('2 × 4 = 8');
  await seek(page, 42);
  await expect(root.locator('[data-rsa-step="correspondence"] tspan')).toHaveText(['e', 'e', 'e']);
  await seek(page, 47);
  await expect(root.locator('.handwritten')).toHaveCSS('opacity', '0');
  await expect(root.locator('[data-rsa-step="parallel"] .he-arrow.encrypted')).toHaveCount(6);
  await expect(root.locator('.visible-risk')).toContainText('insecure toy example');
  await expect(root.locator('[data-character]')).toHaveCount(0);
  await expect(root).not.toContainText(/gcd|φ/);
  await seek(page, 51);
  await expect(root.locator('.handwritten')).toHaveText('Homomorphic Encryption');
});

test('the same circuit switches domains before only its final value is decrypted', async ({ page }) => {
  await open(page, 3);
  const root = active(page);
  const edges = (kind: string) => root.locator(`[data-tree="${kind}"] [data-edge-from]`).evaluateAll((elements) =>
    elements.map((node) => [node.getAttribute('data-edge-from'), node.getAttribute('data-edge-to')]));
  await seek(page, 4);
  const moving = root.locator('[data-input="a"]');
  expect(await horizontalPosition(moving)).toBeGreaterThan(355);
  await seek(page, 10);
  const plain = await edges('plaintext');
  await expect(root.locator('[data-gate] .plain-label')).toHaveText(['7', '7', '49']);
  await seek(page, 16);
  expect(await edges('ciphertext')).toEqual(plain);
  await expect(root.locator('[data-tree="ciphertext"] [data-cipher] .cipher-code')).toHaveText(['c₁', 'c₂', 'c₃', 'c₄']);
  await expect(root.locator('[data-tree="ciphertext"]')).not.toContainText(/E\(|49/);
  await expect(root.locator('[data-keyholder] [data-plain]')).toHaveCSS('opacity', '0');
  await seek(page, 19.6);
  await expect(root.locator('[data-motion-art] [data-cipher]')).toHaveAttribute('data-cipher', 'c₇');
  await seek(page, 25);
  await expect(root.locator('[data-keyholder] [data-plain]')).toHaveAttribute('data-plain', '49');
  await expect(root.locator('[data-audience-only] text').filter({ hasText: /E\(7\)/ })).toHaveCount(2);
  await seek(page, 32);
  await expect(root.locator('[data-expanded-circuit]')).toHaveAttribute('transform', /scale/);
  await expect(root.locator('.handwritten')).toHaveCSS('opacity', '0');
  await seek(page, 38);
  await expect(root.locator('.handwritten')).toContainText('Fully Homomorphic Encryption');
  await expect(root.locator('[data-character]')).toHaveCount(0);
});

test('ordinary exposure resets before the encrypted workflow and the key stays with Alice', async ({ page }) => {
  await open(page, 4);
  const root = active(page);
  const server = root.locator('[data-service-party="charlie"]');
  const key = root.locator('[data-secret-key]');
  await seek(page, 4.4);
  expect(await horizontalPosition(server.locator('[data-document="plain"]'))).toBeGreaterThan(650);
  await seek(page, 8);
  await expect(server.locator('[data-document="plain"]')).toHaveCount(1);
  await seek(page, 11.8);
  await expect(root).toContainText('Alternative · encrypt before sending');
  for (const at of [12, 17, 22.55, 27, 29, 33.5, 36, 41.5]) {
    await seek(page, at);
    await expect(server.locator('[data-document="plain"], [data-document="answer"], [data-secret-key]')).toHaveCount(0);
    expect(Math.abs((await horizontalPosition(key)) - 457)).toBeLessThan(5);
  }
  await seek(page, 22.55);
  const outgoing = await horizontalPosition(server.locator('[data-document="cipher-input"]'));
  expect(outgoing).toBeGreaterThan(640);
  expect(outgoing).toBeLessThan(1020);
  await seek(page, 33.5);
  const incoming = await horizontalPosition(root.locator('[data-service-party="alice"] [data-document="cipher-response"]'));
  expect(incoming).toBeGreaterThan(610);
  expect(incoming).toBeLessThan(1010);
  await seek(page, 38.2);
  await expect(root.locator('[data-document="answer"]')).toHaveCSS('opacity', '0');
  await seek(page, 46);
  await expect(key).toHaveAttribute('transform', 'translate(200 670)');
  await expect(root.locator('[data-service-party="alice"] [data-document="answer"]')).toContainText('Review topics');
  await expect(root.locator('.handwritten')).toHaveText('The server computes. Alice decrypts.');
  await expect(current(page).locator('.notes')).toContainText('timing, traffic sizes');
});

test('direct and backward seeks give the same frames, and rapid visits clean up', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  const samples = [[2.9, 7, 9.25, 15.8, 19, 27, 33.9], [3.6, 12, 17.6, 23, 32.8, 38],
    [4.8, 13, 19, 27.4, 38, 47], [4, 8.3, 11.8, 16, 19.6, 23.9, 32], [4.4, 11.8, 15.5, 22.55, 29, 33.5, 38.2, 44.6]];
  for (const [i, times] of samples.entries()) {
    await open(page, i);
    const start = await active(page).innerHTML();
    for (const at of times) {
      await seek(page, at);
      await expect(active(page)).toHaveAttribute('data-m6e-frame', /^motion-/);
      const intermediate = await active(page).innerHTML();
      await seek(page, holds[i].at(-1)!);
      await seek(page, at);
      expect(await active(page).innerHTML(), `${ids[i]} · ${at}`).toBe(intermediate);
    }
    await page.keyboard.press('r');
    expect(await active(page).innerHTML()).toBe(start);
    await page.keyboard.press('ArrowLeft');
    const removed = page.locator(`section[id="${ids[i]}"] .scene-root`);
    await expect(removed).toBeEmpty();
    await expect(removed).not.toHaveAttribute('data-m6e-frame');
    await page.keyboard.press('ArrowRight');
    await expect(current(page)).toHaveAttribute('id', ids[i]);
    expect(await active(page).innerHTML()).toBe(start);
  }
  for (const key of ['ArrowLeft', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'ArrowRight']) {
    await page.keyboard.press(key);
  }
  await expect(current(page)).toHaveAttribute('id', ids.at(-1)!);
  await expect(page.locator('.scene-root[data-m6e-frame]')).toHaveCount(1);
  expect(errors).toEqual([]);
});

test('keyboard timing, speed, notes and both print flows work with external requests blocked', async ({ page, context, baseURL }) => {
  const failures: string[] = [];
  const origin = new URL(baseURL!).origin;
  await context.route('**/*', (route) => {
    if (new URL(route.request().url()).origin === origin) return route.continue();
    failures.push(route.request().url());
    return route.abort();
  });
  await context.routeWebSocket(/.*/, (socket) => { failures.push(socket.url()); void socket.close(); });
  context.on('weberror', (error) => failures.push(error.error().message));
  context.on('requestfailed', (request) => failures.push(request.url()));
  context.on('response', (response) => { if (response.status() >= 400) failures.push(response.url()); });

  await open(page, 4);
  await page.keyboard.press('+');
  await expect(page.locator('.playback-speed')).toHaveText('1.25×');
  await seek(page, 7.65);
  await page.keyboard.press('Space');
  await expect(status(page)).toContainText('Paused · The ordinary provider sees the document · 8.00');
  await page.keyboard.press('k');
  await expect(active(page)).toHaveAttribute('data-m6e-frame', '53-local-encryption');
  await page.keyboard.press('j');
  await expect(active(page)).toHaveAttribute('data-m6e-frame', '53-normal-exposure');
  await seek(page, 45.7);
  await page.keyboard.press('Space');
  await expect(status(page)).toContainText('Ended');
  await expect(current(page)).toHaveAttribute('id', ids[4]);
  const popup = page.waitForEvent('popup');
  await page.keyboard.press('s');
  const speaker = await popup;
  const preview = speaker.frameLocator('#current-slide iframe');
  await expect(preview.locator('section.present .scene-root')).toHaveAttribute('data-m6e-frame', '53-client-document');
  await expect(speaker.getByText(/CryptoNets is a primary research example/)).toBeVisible();
  await page.bringToFront();
  await page.keyboard.press('ArrowLeft');
  await expect(preview.locator('section.present .scene-root')).toHaveAttribute('data-m6e-frame', '52-two-operations');
  await expect(speaker.getByText(/arbitrary finite circuits/)).toBeVisible();
  await speaker.close();

  await page.goto('/talk/?print');
  await expect(page.locator('.print-deck .talk-sheet')).toHaveCount(63);
  await expect(page.locator('.m6e-sheet')).toHaveCount(5);
  for (const i of [1, 4]) {
    const print = page.locator(`section[id="${ids[i]}"]`);
    const transfers = print.locator('[data-print-channel]');
    await expect(transfers).toHaveCount(2);
    expect(await transfers.evaluateAll((groups) => groups.map((group) => {
      const route = group.querySelector('path')!;
      return Math.sign(route.getPointAtLength(route.getTotalLength()).x - route.getPointAtLength(0).x);
    }))).toEqual([1, -1]);
    await expect(print.locator('[data-secret-key]')).toHaveCount(1);
  }
  await expect(page.locator(`[id="${ids[2]}"] [data-print-rsa-keys]`)).toHaveCount(1);
  await expect(page.locator(`[id="${ids[3]}"] [data-keyholder] [data-plain]`)).toHaveAttribute('data-plain', '49');
  expect(failures).toEqual([]);
});
