import { expect, test, type Page } from '@playwright/test';

const distribution = '42-key-distribution';
const asymmetric = '43-two-keys';
const panorama = '44-caesar-to-cyberspace';
const production = [
  { id: distribution, holds: [0, 13, 30, 45], samples: [5, 10.7, 17.4, 19.55, 25, 35, 40] },
  { id: asymmetric, holds: [6, 18, 47, 62], samples: [2.7, 12.8, 23, 25.65, 31.8, 36.5, 43.5, 50.5, 56] },
] as const;
const current = (page: Page) => page.locator('section.present');
const active = (page: Page) => current(page).locator('.scene-root');
const status = (page: Page) => page.locator('.playback-state');
const slider = (page: Page) => page.getByRole('slider', { name: 'Seek' });
const visibleOpacity = (node: Element) => Number(getComputedStyle(node).opacity);

async function open(page: Page, id: string): Promise<void> {
  await page.goto(`/talk/#/${id}`);
  await expect(page.locator('.reveal')).toHaveClass(/ready/);
  await expect(current(page)).toHaveAttribute('id', id);
  if (id !== panorama) await expect(active(page)).toHaveAttribute('data-m6c-frame', /^4/);
}

async function seek(page: Page, seconds: number): Promise<void> {
  await slider(page).evaluate((node: HTMLInputElement, value) => {
    node.valueAsNumber = value;
    node.dispatchEvent(new Event('input', { bubbles: true }));
  }, seconds);
  await expect(status(page)).toContainText(`· ${seconds.toFixed(2)} /`);
}

for (const [width, height] of [[1920, 1080], [1280, 720], [1024, 768]]) {
  test(`nine approved compositions match and fit at ${width} × ${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/talk/m6c/');
    await expect(page.locator('.reveal')).toHaveClass(/ready/);
    const stills = await page.locator('.slides > section').evaluateAll((sections) => sections.map((node) => ({
      id: node.id, sheet: node.querySelector('.talk-sheet')!.outerHTML,
    })));
    expect(stills).toHaveLength(9);
    for (const { id, holds } of production) {
      await open(page, id);
      await page.evaluate(() => document.fonts.ready);
      const approved = stills.filter((still) => still.id.startsWith(id.slice(0, 2)));
      expect(approved).toHaveLength(4);
      const sheet = active(page).locator('.talk-sheet');
      for (const [index, { id, sheet: markup }] of approved.entries()) {
        await seek(page, holds[index]);
        await expect(active(page)).toHaveAttribute('data-m6c-frame', id);
        expect(await sheet.evaluate((node) => node.outerHTML)).toBe(markup);
        const bounds = (await sheet.boundingBox())!;
        expect(Math.min(bounds.x, bounds.y)).toBeGreaterThanOrEqual(-1);
        expect(bounds.x + bounds.width).toBeLessThanOrEqual(width + 1);
        expect(bounds.y + bounds.height).toBeLessThanOrEqual(height + 1);
      }
      for (const [index, { sheet: markup }] of approved.entries()) {
        await seek(page, holds.at(-1)!);
        await seek(page, holds[index]);
        expect(await sheet.evaluate((node) => node.outerHTML)).toBe(markup);
      }
    }
    await open(page, panorama);
    expect(await current(page).locator('.talk-sheet').evaluate((node) => node.outerHTML)).toBe(stills.at(-1)!.sheet);
    await expect(active(page)).toHaveCount(0);
    await expect(page.locator('.presenter')).toBeHidden();
  });
}

test('intermediate motion is deterministic on backward seek and cleans up on reset and revisit', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await open(page, distribution);
  for (const { id, holds, samples } of production) {
    await expect(current(page)).toHaveAttribute('id', id);
    const beginning = await active(page).innerHTML();
    for (const time of samples) {
      await seek(page, time);
      await expect(active(page)).toHaveAttribute('data-m6c-frame', /^motion-/);
      const frame = await active(page).innerHTML();
      await seek(page, holds.at(-1)!);
      await seek(page, time);
      expect(await active(page).innerHTML(), `${id} at ${time}s`).toBe(frame);
    }
    await page.keyboard.press('r');
    expect(await active(page).innerHTML()).toBe(beginning);
    await seek(page, samples.at(-1)!);
    await page.keyboard.press('ArrowRight');
    await expect(page.locator(`[id="${id}"] .scene-root`)).toBeEmpty();
    await page.keyboard.press('ArrowLeft');
    await expect(current(page)).toHaveAttribute('id', id);
    expect(await active(page).innerHTML()).toBe(beginning);
    if (id === distribution) await page.keyboard.press('ArrowRight');
  }
  expect(errors).toEqual([]);
});

test('Alice keeps K1 through the transfer and both recipients get it before the conversation appears', async ({ page }) => {
  await open(page, distribution);
  await expect(active(page).locator('.cipher-fill + .device-base ~ .code-text')).toHaveText('8F 2C A7 91 …');
  await expect(active(page).locator('.missing')).toHaveText('Key missing');
  await seek(page, 5);
  const root = active(page);
  const [sent, copied] = await Promise.all(['[data-k1-to-bob]', '[data-k1-to-eve]'].map((selector) =>
    root.locator(selector).getAttribute('transform')));
  expect(sent).not.toBe(copied);
  for (const selector of ['[data-k1-to-bob]', '[data-k1-to-eve]']) {
    await expect(root.locator(selector)).toHaveCSS('opacity', '1');
  }
  await expect(root.locator('[data-network] > [data-key-kind]').first()).toHaveCSS('opacity', '1');
  const messages = root.locator('[data-network] .device .read-line');
  await seek(page, 8.9);
  await expect(root.locator('[data-key-copy]')).toHaveCSS('opacity', '1');
  expect(await root.locator('[data-network] > [data-key-kind]').evaluateAll((nodes) => nodes.map((node) => getComputedStyle(node).opacity))).toEqual(['1', '1']);
  expect(await messages.evaluateAll((lines) => lines.map((node) => Number(getComputedStyle(node).opacity)
    * Number(getComputedStyle(node.closest('.device')!).opacity)))).toEqual([0, 0, 0, 0]);
  await seek(page, 10.7);
  expect(await messages.evaluateAll((lines) => lines.map((node) => Number(getComputedStyle(node).opacity)
    * Number(getComputedStyle(node.closest('.device')!).opacity)))).toEqual([1, 1, 1, 1]);
});

test('wraps, requests and accumulation follow the approved key order', async ({ page }) => {
  await open(page, distribution);
  await seek(page, 17.4);
  const first = active(page).locator('[data-wraps="Key 1"]');
  await expect(first.locator('[data-lock]')).toHaveAttribute('data-lock', 'moving');
  const requests = active(page).locator('[data-wraps] .story-label');
  expect(await requests.evaluateAll((nodes) => nodes.map((node) => Number(getComputedStyle(node).opacity)))).toEqual([0, 0, 0]);
  await seek(page, 19.55);
  expect(await requests.evaluateAll((nodes) => nodes.map((node) => Number(getComputedStyle(node).opacity)))).toEqual([1, 0, 0]);
  await seek(page, 23.4);
  expect(await requests.evaluateAll((nodes) => nodes.map((node) => Number(getComputedStyle(node).opacity)))).toEqual([1, 1, 0]);
  await seek(page, 30);
  expect(await active(page).locator('[data-wraps]').evaluateAll((nodes) => nodes.map((node) =>
    [node.getAttribute('data-wraps'), node.getAttribute('data-needs')]))).toEqual([
    ['Key 1', 'Key 2'], ['Key 2', 'Key 3'], ['Key 3', 'Key 4'],
  ]);
  await seek(page, 36);
  const keys = active(page).locator('[data-key-pile] [data-key-kind]');
  const before = await keys.evaluateAll((nodes) => nodes.filter((node) => Number(getComputedStyle(node).opacity) > 0).length);
  await seek(page, 42);
  const after = await keys.evaluateAll((nodes) => nodes.filter((node) => Number(getComputedStyle(node).opacity) > 0).length);
  expect(before).toBeGreaterThan(0);
  expect(after).toBeGreaterThan(before);
  await seek(page, 45);
  await expect(keys).toHaveCount(48);
});

test('the open lock moves toward Alice and three identical copies arrive while Bob retains his key', async ({ page }) => {
  await open(page, asymmetric);
  const root = active(page);
  await seek(page, 2.7);
  await expect(root.locator('svg > [data-lock]')).toHaveAttribute('data-lock', 'open');
  const mid = await root.locator('svg > [data-lock]').getAttribute('transform');
  expect(mid).not.toContain('translate(796 467)');
  await seek(page, 6);
  await expect(root.locator('svg > [data-lock]')).toHaveAttribute('transform', 'translate(796 467) scale(1.7)');
  await seek(page, 12.8);
  const copies = root.locator('[data-to-frame] > [data-lock="open"]');
  await expect(copies).toHaveCount(3);
  const front = await copies.evaluateAll((nodes) => nodes.map((node) => node.getAttribute('transform')));
  expect(new Set(front).size).toBe(3);
  await expect(root.locator('[data-bob-private] [data-key-kind="private"]')).toHaveCount(1);
  await seek(page, 18);
  await expect(root.locator('[data-owner="bob"] [data-key-kind="private"]')).toHaveCount(1);
  const shapes = await root.locator('[data-lock="open"] .lock-case').evaluateAll((nodes) => nodes.map((node) => node.getAttribute('d')));
  expect(shapes).toHaveLength(3);
  expect(new Set(shapes).size).toBe(1);
});

test('one mounted box loads, locks, travels, stays closed under Eve’s attempt and opens for Bob', async ({ page }) => {
  await open(page, asymmetric);
  await seek(page, 23);
  const root = active(page);
  const parcel = root.locator('[data-journey-box]');
  const source = await parcel.elementHandle();
  await expect(parcel).toHaveAttribute('data-carried-by', 'alice');
  await expect(root.locator('[data-moving-slip]')).toHaveText('MEET AT DAWN');
  await expect(parcel.locator('[data-lock]')).toHaveAttribute('data-lock', 'open');
  await seek(page, 25.65);
  await expect(parcel.locator('[data-lock]')).toHaveAttribute('data-lock', 'moving');
  await seek(page, 31.8);
  await expect(parcel).toHaveAttribute('data-carried-by', 'charlie');
  await expect(parcel.locator('[data-lock]')).toHaveAttribute('data-lock', 'closed');
  await seek(page, 36.5);
  await expect(parcel).toHaveAttribute('data-carried-by', 'eve');
  await expect(root.locator('[data-spare-lock] [data-lock]')).toHaveAttribute('data-lock', 'open');
  await expect(root.locator('[data-attempt-fails]')).toHaveCSS('opacity', '1');
  await expect(parcel.locator('[data-lock]')).toHaveAttribute('data-lock', 'closed');
  await expect(root.locator('[data-bob-unlocks]')).toHaveCSS('opacity', '0');
  await seek(page, 43.5);
  await expect(parcel).toHaveAttribute('data-carried-by', 'bob');
  await expect(parcel.locator('[data-lock]')).toHaveAttribute('data-lock', 'moving');
  await seek(page, 44.85);
  await expect(parcel.locator('[data-lock]')).toHaveAttribute('data-lock', 'open');
  expect(await parcel.evaluate((node, initial) => node === initial, source)).toBe(true);
  expect(await root.locator('[data-moving-slip]').evaluate(visibleOpacity)).toBeGreaterThan(.9);
  await seek(page, 47);
  await expect(root.locator('[data-box-beat]')).toHaveCount(4);
});

test('the moving message and keys become the approved encryption flow and print summary', async ({ page }) => {
  await open(page, asymmetric);
  const root = active(page);
  await seek(page, 50.5);
  await expect(root.locator('[data-to-frame] [data-crypto-step="encrypt"] [data-lock]')).not.toHaveAttribute('transform', 'translate(523 290) scale(1)');
  await seek(page, 62);
  await expect(root.locator('[data-flow-node] .tech-label')).toHaveText(['Plaintext', 'Ciphertext', 'Plaintext']);
  await expect(root.locator('[data-crypto-step="encrypt"] .tech-label')).toHaveText('Bob’s public key');
  await expect(root.locator('[data-crypto-step="decrypt"] .tech-label')).toHaveText('Bob’s private key');
  await expect(root.locator('svg')).toContainText('Alice needs Bob’s authentic public key.');
  const flow = await root.locator('.talk-sheet').evaluate((node) => node.outerHTML);
  await open(page, panorama);
  const staticSheet = await current(page).locator('.talk-sheet').evaluate((node) => node.outerHTML);
  await expect(current(page).locator('.notes')).toContainText('What if we could compute together without revealing our secrets?');
  await page.keyboard.press('Space');
  await expect(current(page)).toHaveAttribute('id', panorama);
  await page.goto('/talk/?print');
  await expect(page.locator('.print-deck .talk-sheet')).toHaveCount(53);
  await expect(page.locator('[data-print-wrap]')).toHaveCount(3);
  await expect(page.locator('[data-print-key-mountain] [data-key-pile]')).toHaveCount(1);
  expect(await page.locator(`[id="${asymmetric}"] .talk-sheet`).evaluate((node) => node.outerHTML)).toBe(flow);
  expect(await page.locator(`[id="${panorama}"] .talk-sheet`).evaluate((node) => node.outerHTML)).toBe(staticSheet);
});

test('presenter beats, real keyboard controls and notes work offline through slide 44', async ({ page, context, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  const unexpected: string[] = [];
  await context.route('**/*', (entry) => {
    if (new URL(entry.request().url()).origin === origin) return entry.continue();
    unexpected.push(entry.request().url());
    return entry.abort();
  });
  await context.routeWebSocket(/.*/, (entry) => { unexpected.push(entry.url()); void entry.close(); });
  context.on('weberror', (error) => unexpected.push(error.error().message));
  context.on('requestfailed', (request) => unexpected.push(request.url()));
  context.on('response', (response) => { if (response.status() >= 400) unexpected.push(response.url()); });

  await open(page, distribution);
  await page.keyboard.press('+');
  await expect(page.locator('.playback-speed')).toHaveText('1.25×');
  await seek(page, 12.5);
  await page.keyboard.press('Space');
  await expect(status(page)).toContainText('Paused · Eve copies K1 · 13.00');
  await page.keyboard.press('k');
  await expect(status(page)).toContainText('Bob asks for Key 2 · 19.55');
  await page.keyboard.press('j');
  await expect(status(page)).toContainText('Eve copies K1 · 13.00');
  await page.keyboard.press('r');
  await expect(active(page)).toHaveAttribute('data-m6c-frame', '42-missing-key');
  const opened = page.waitForEvent('popup');
  await page.keyboard.press('s');
  const speaker = await opened;
  await expect(speaker.getByText(/Alice and Bob could establish a shared secret/)).toBeVisible();
  const preview = speaker.frameLocator('#current-slide iframe');
  await expect(preview.locator('section.present .scene-root')).toHaveAttribute('data-m6c-frame', '42-missing-key');
  await page.bringToFront();
  await page.keyboard.press('ArrowRight');
  await expect(speaker.getByText(/Assume Alice has Bob’s authentic public key/)).toBeVisible();
  await expect(preview.locator('section.present .scene-root')).toHaveAttribute('data-m6c-frame', '43-bob-offers-lock');
  await page.keyboard.press('ArrowRight');
  await expect(preview.locator('section.present')).toHaveAttribute('id', panorama);
  await expect(speaker.getByText(/Transition aloud: Secure communication/)).toBeVisible();
  await speaker.close();
  await expect(page.locator('.slides > section')).toHaveCount(53);
  expect(unexpected).toEqual([]);
});
