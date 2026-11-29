import { expect, test, type BrowserContext } from '@playwright/test';

const route = '/talk/m6c/';
const holds = [
  '42-missing-key', '42-key-in-the-open', '42-keys-all-the-way-down', '42-key-mountain',
  '43-open-padlock', '43-public-and-private', '43-locked-box-journey', '43-encrypt-and-decrypt',
  '44-caesar-to-cyberspace',
];
const section = (id: string) => `.slides > section[id="${id}"]`;

async function offline(context: BrowserContext, baseURL: string): Promise<string[]> {
  const origin = new URL(baseURL).origin;
  const failures: string[] = [];
  await context.route('**/*', (entry) => {
    if (new URL(entry.request().url()).origin === origin) return entry.continue();
    failures.push(entry.request().url());
    return entry.abort();
  });
  await context.routeWebSocket(/.*/, (socket) => {
    failures.push(socket.url());
    void socket.close();
  });
  context.on('weberror', (error) => failures.push(error.error().message));
  context.on('requestfailed', (request) => failures.push(request.url()));
  context.on('response', (response) => { if (response.status() >= 400) failures.push(response.url()); });
  return failures;
}

for (const [width, height] of [[1920, 1080], [1280, 720], [1024, 768]]) {
  test(`nine stills navigate offline and fit at ${width} × ${height}`, async ({ page, context, baseURL }) => {
    const failures = await offline(context, baseURL!);
    await page.setViewportSize({ width, height });
    await page.goto(route);
    await expect(page.locator('.reveal')).toHaveClass(/ready/);
    await page.evaluate(() => document.fonts.ready);
    const present = page.locator('section.present');

    expect(await page.locator('.slides > section').evaluateAll((nodes) => nodes.map((node) => node.id))).toEqual(holds);
    await expect(page.locator('.presenter, .scene-root, .slides input, .slides button')).toHaveCount(0);

    for (const [index, hold] of holds.entries()) {
      if (index) await page.keyboard.press('ArrowRight');
      await expect(present).toHaveAttribute('id', hold);
      const bounds = await present.locator('.m6c-sheet').evaluate((sheet) => {
        const canvas = sheet.getBoundingClientRect();
        const title = sheet.querySelector('h1')!.getBoundingClientRect();
        const art = sheet.querySelector('svg')!.getBBox();
        return {
          canvas: [canvas.left, canvas.top, canvas.right, canvas.bottom],
          titleSides: [title.left - canvas.left, canvas.right - title.right],
          titleBottom: 900 * (title.bottom - canvas.top) / canvas.height,
          art: [art.x, art.y, art.x + art.width, art.y + art.height],
          background: getComputedStyle(sheet).backgroundColor,
        };
      });
      expect(Math.min(bounds.canvas[0], bounds.canvas[1]), hold).toBeGreaterThanOrEqual(-1);
      expect(bounds.canvas[2], hold).toBeLessThanOrEqual(width + 1);
      expect(bounds.canvas[3], hold).toBeLessThanOrEqual(height + 1);
      expect(Math.min(...bounds.titleSides), hold).toBeGreaterThan(8);
      expect(bounds.art[0], hold).toBeGreaterThan(55);
      expect(bounds.art[1], hold).toBeGreaterThan(bounds.titleBottom + 16);
      expect(bounds.art[2], hold).toBeLessThan(1545);
      expect(bounds.art[3], hold).toBeLessThan(874);
      expect(bounds.background).toBe('rgb(255, 255, 255)');
      await expect(present.locator('.notes')).toContainText('Disclose aloud');
    }

    await page.keyboard.press('ArrowLeft');
    await expect(present).toHaveAttribute('id', '43-encrypt-and-decrypt');
    await expect(page).toHaveURL(`${baseURL}${route}#/43-encrypt-and-decrypt`);
    for (const hold of holds) {
      await page.goto(`${route}#/${hold}`);
      await expect(present).toHaveAttribute('id', hold);
    }
    await page.reload();
    await expect(present).toHaveAttribute('id', holds.at(-1)!);
    expect(failures).toEqual([]);
  });
}

test('Bob goes from missing K1 to reading the same conversation as Eve, and wrapping only shifts the key requirement', async ({ page }) => {
  await page.goto(route);
  await expect(page.locator('.reveal')).toHaveClass(/ready/);
  const missing = page.locator(section('42-missing-key'));
  await expect(missing.locator('[data-key-kind="shared"]')).toHaveCount(1);
  await expect(missing.locator('.cipher-fill + .device-base ~ text.code-text')).toHaveText('8F 2C A7 91 …');
  await expect(missing.locator('.missing')).toHaveText('Key missing');
  const open = page.locator(section('42-key-in-the-open'));
  await expect(open.locator('[data-insecure-channel]')).toContainText('Key sent in the open');
  await expect(open.locator('[data-key-copy]')).toContainText('Copied K1');
  await expect(open.locator('text.message-text')).toHaveText(Array(3).fill('MEET AT DAWN'));
  await expect(open.locator('text').filter({ hasText: 'See you there.' })).toHaveCount(2);
  const recursion = page.locator(section('42-keys-all-the-way-down'));
  expect(await recursion.locator('[data-wraps]').evaluateAll((rows) => rows.map((row) => [row.getAttribute('data-wraps'), row.getAttribute('data-needs')]))).toEqual([
    ['Key 1', 'Key 2'], ['Key 2', 'Key 3'], ['Key 3', 'Key 4'],
  ]);
  await expect(recursion.locator('.notes')).toContainText('pre-existing trusted confidential channel');
  const mountain = page.locator(section('42-key-mountain'));
  await expect(mountain.locator('[data-key-pile] [data-key-kind="shared"]')).toHaveCount(48);
  await expect(mountain.locator('[data-instance="buried-alice"]')).toHaveCount(1);
});

test('Bob keeps the only unlocking key and the four public-key holds end in the correct flow', async ({ page }) => {
  await page.goto(`${route}#/43-open-padlock`);
  await expect(page.locator('section.present')).toHaveAttribute('id', '43-open-padlock');
  const publicCopies = page.locator(section('43-public-and-private'));
  await expect(publicCopies.locator('[data-lock="open"]')).toHaveCount(3);
  await expect(publicCopies.locator('[data-owner="bob"] [data-key-kind="private"]')).toHaveCount(1);
  await expect(publicCopies.locator('text.tech-label')).toHaveText(['Private key', 'Public key']);
  const journey = page.locator(section('43-locked-box-journey'));
  await expect(journey.locator('[data-box-beat="seals"] [data-message-slip]')).toHaveText('MEET AT DAWN');
  await expect(journey.locator('[data-box-beat="carries"] [data-box="closed"]')).toHaveCount(1);
  await expect(journey.locator('[data-box-beat="intercepts"] [data-box="closed"] [data-lock="closed"]')).toHaveCount(1);
  await expect(journey.locator('[data-box-beat="intercepts"] [data-lock="open"]')).toHaveCount(1);
  await expect(journey.locator('[data-box-beat="opens"] [data-owner="bob"] [data-key-kind="private"]')).toHaveCount(1);
  await expect(journey.locator('[data-box-beat="opens"] [data-message-slip]')).toHaveText('MEET AT DAWN');

  const flow = page.locator(section('43-encrypt-and-decrypt'));
  await expect(flow.locator('[data-flow-node] .tech-label')).toHaveText(['Plaintext', 'Ciphertext', 'Plaintext']);
  await expect(flow.locator('[data-flow-node="plaintext"] .message-text')).toHaveText(['MEET AT DAWN', 'MEET AT DAWN']);
  await expect(flow.locator('[data-crypto-step="encrypt"] .tech-label')).toHaveText('Bob’s public key');
  await expect(flow.locator('[data-crypto-step="decrypt"] .tech-label')).toHaveText('Bob’s private key');
  await expect(flow.locator('.art')).toContainText('Alice needs Bob’s authentic public key.');
  await expect(flow.locator('.notes')).toContainText('the corresponding public key verifies the signature');
});

test('the panorama connects four eras on one landscape', async ({ page }) => {
  await page.goto(`${route}#/44-caesar-to-cyberspace`);
  const present = page.locator('section.present');
  await expect(present.locator('[data-era] > .display-label')).toHaveText(['Caesar', 'Substitution', 'Enigma', 'Modern cryptography']);
  await expect(present.locator('[data-panorama-ground]')).toHaveCount(1);
  await expect(present.locator('[data-era="Caesar"] [data-wheel-ring]')).toHaveCount(2);
  await expect(present.locator('[data-era="Substitution"] .chart-bar')).toHaveCount(6);
  await expect(present.locator('[data-era="Enigma"] [data-enigma-machine]')).toHaveCount(1);
  await expect(present.locator('[data-era="Modern cryptography"] [data-phone]')).toHaveCount(1);
  await expect(present.locator('[data-era="Modern cryptography"] .signature')).toHaveCount(1);
  await expect(present.locator('.notes')).toContainText('Secure communication is only the beginning.');
});

test('the speaker preview follows staging and prior M6c compositions remain available', async ({ page, context, baseURL }) => {
  const failures = await offline(context, baseURL!);
  await page.goto(`${route}#/43-encrypt-and-decrypt`);
  await expect(page.locator('.reveal.ready section.present')).toHaveAttribute('id', '43-encrypt-and-decrypt');
  const opened = page.waitForEvent('popup');
  await page.keyboard.press('s');
  const speaker = await opened;
  await expect(speaker.getByText(/Bob keeps the private key to himself/)).toBeVisible();
  await speaker.close();

  await page.goto('/talk/#/44-caesar-to-cyberspace');
  await expect(page.locator('.reveal.ready .slides > section')).toHaveCount(61);
  await expect(page.locator('section.present')).toHaveAttribute('id', '44-caesar-to-cyberspace');
  await page.goto('/talk/?print');
  await expect(page.locator('.print-deck .slides > section > .talk-sheet')).toHaveCount(61);
  await expect(page.locator('.print-deck [id="44-caesar-to-cyberspace"] .m6c-sheet')).toHaveCount(1);
  await expect(page.locator('.m6c-sheet')).toHaveCount(3);
  expect(failures).toEqual([]);
});
