import { expect, test, type Page } from '@playwright/test';

const productionId = '62-confidential-transfers';
const closingId = '63-closing';
const checkpoints = [0, 7, 18, 32, 46, 53] as const;
const current = (page: Page) => page.locator('.reveal.ready section.present');
const active = (page: Page) => current(page).locator('.scene-root');
const status = (page: Page) => page.locator('.playback-state');
const target = '[data-to-frame]';

async function open(page: Page): Promise<void> {
  await page.goto(`/talk/#/${productionId}`);
  await expect(current(page)).toHaveAttribute('id', productionId);
  await expect(active(page)).toHaveAttribute('data-m7-frame', '62-decentralized-settlement');
}

async function seek(page: Page, time: number): Promise<void> {
  await page.getByRole('slider', { name: 'Seek' }).evaluate((slider: HTMLInputElement, seconds) => {
    slider.valueAsNumber = seconds;
    slider.dispatchEvent(new Event('input', { bubbles: true }));
  }, time);
  await expect(status(page)).toContainText(`· ${time.toFixed(2)} /`);
}

function during(start: number, end: number, fraction: number): number {
  return Number((start + .14 + (end - start - .14) * fraction).toFixed(2));
}

for (const [width, height] of [[1920, 1080], [1280, 720], [1024, 768]]) {
  test(`all seven production holds match approved staging at ${width} × ${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/talk/m7/');
    await expect(current(page)).toHaveAttribute('id', '62-decentralized-settlement');
    const approved = await page.locator('.slides > section').evaluateAll((entries) => entries.map((entry) => ({
      id: entry.id,
      markup: entry.querySelector('.talk-sheet')!.outerHTML,
    })));
    expect(approved).toHaveLength(7);
    await open(page);
    for (const [i, seconds] of checkpoints.entries()) {
      await seek(page, seconds);
      await expect(active(page)).toHaveAttribute('data-m7-frame', approved[i].id);
      const sheet = active(page).locator('.talk-sheet');
      expect(await sheet.evaluate((node) => node.outerHTML)).toBe(approved[i].markup);
      const bounds = (await sheet.boundingBox())!;
      expect(bounds.x).toBeGreaterThanOrEqual(-1);
      expect(bounds.y).toBeGreaterThanOrEqual(-1);
      expect(bounds.x + bounds.width).toBeLessThanOrEqual(width + 1);
      expect(bounds.y + bounds.height).toBeLessThanOrEqual(height + 1);
    }
    await page.keyboard.press('ArrowRight');
    await expect(current(page)).toHaveAttribute('id', approved[6].id);
    expect(await current(page).locator('.talk-sheet').evaluate((node) => node.outerHTML)).toBe(approved[6].markup);
  });
}

test('a settlement handoff leads to a transparent ledger and then a separate encrypted proposal', async ({ page }) => {
  await open(page);
  const root = active(page);
  await seek(page, during(0, 7, .27));
  const record = root.locator('[data-settlement-record]');
  await expect(record).toHaveCSS('opacity', '1');
  const x = await record.evaluate((node) => node.getBoundingClientRect().x);
  await seek(page, during(0, 7, .34));
  expect(await record.evaluate((node) => node.getBoundingClientRect().x)).toBeGreaterThan(x);
  const networkBox = await root.locator('[data-settlement-network]').boundingBox();
  expect(networkBox!.x).toBeGreaterThan(x);
  await seek(page, 7);
  await expect(root.locator('[data-public-balance] text:nth-child(3)')).toHaveText(['5,000', '3,000', '8,000']);
  await seek(page, during(7, 18, .64));
  await expect(root.locator('[data-candidate-change]')).toHaveCSS('opacity', '1');
  await expect(root.locator('[data-candidate-change]')).toContainText('pending verification');
  await expect(root.locator('[data-accepted-update]')).toHaveCount(0);
  const audience = root.locator('[data-view="audience"]');
  await expect(audience).toHaveCSS('opacity', '1');
  await expect(audience).toContainText('5,000 − 1,200 = 3,800');
  await expect(audience).toContainText('3,000 + 1,200 = 4,200');
  await expect(audience).toContainText('8,000 stays the same');
  const network = root.locator('[data-encrypted-ledger]');
  await expect(network).not.toContainText(/1,200|3,800|4,200|8,000|5,000|3,000/);
  await expect(network.locator('[data-cipher="Enc(−a)"]')).toHaveCSS('opacity', '1');
  await expect(network.locator('[data-cipher="C₁′"]')).toHaveCSS('opacity', '0');
  await seek(page, during(7, 18, .94));
  await expect(network.locator('[data-cipher="C₁′"], [data-cipher="C₂′"]')).toHaveCount(2);
  await expect(network.locator('[data-cipher="C₂′"]')).toHaveCSS('opacity', '1');
  await expect(network.locator('[data-encrypted-account="Charlie"] [data-cipher]')).toHaveCount(2);
  await expect(network.locator('[data-encrypted-account="Charlie"] [data-cipher="C₃"]')).toHaveCount(2);
});

test('the public inputs and Alice-only witness produce a travelling proof, then verification and acceptance', async ({ page }) => {
  await open(page);
  const root = active(page);
  await seek(page, during(18, 32, .63));
  await expect(root.locator(`${target} [data-public-inputs]`)).toContainText('C₁, C₂ → C₁′, C₂′ · transfer context');
  await expect(root.locator(`${target} [data-view="alice"] [data-private-witness]`)).toContainText('Balance ≥ amount');
  const packet = root.locator('[data-proof-in-flight]');
  await expect(packet).toHaveText('π');
  await expect(packet).toHaveCSS('opacity', '1');
  const x = await packet.evaluate((node) => node.getBoundingClientRect().x);
  await seek(page, during(18, 32, .69));
  expect(await packet.evaluate((node) => node.getBoundingClientRect().x)).toBeGreaterThan(x);
  const verifier = root.locator(`${target} [data-view="network"]`);
  await expect(verifier.locator(':scope > text')).toHaveCSS('opacity', '0');
  await expect(verifier.locator('[data-private-witness], [data-illustrative-plaintext]')).toHaveCount(0);
  await expect(root.locator('[data-accepted-update]')).toHaveCount(0);
  await seek(page, during(18, 32, .92));
  await expect(verifier.locator(':scope > text')).toHaveCSS('opacity', '1');
  await expect(verifier.locator(':scope > text')).toHaveText('Network verifies proof ✓');
  await expect(root.locator('[data-pending-update]')).toHaveCSS('opacity', '0');
  await expect(root.locator('[data-accepted-update]')).toHaveCount(0);
  await seek(page, during(32, 46, .12));
  await expect(root.locator('[data-accepted-update]')).toHaveCSS('opacity', '1');
  await expect(root.locator('[data-accepted-update]')).toContainText('balance update accepted');
  const notes = current(page).locator('.notes');
  await expect(notes).toContainText('Previously public records remain visible');
  await expect(notes).toContainText('authorization before accepting');
  await expect(notes).toContainText('does not compare the ordering of ciphertexts');
  await expect(notes).toContainText('Additive homomorphic encryption suffices');
});

test('policy precedes contributions and the selected audit output follows three cooperating holders', async ({ page }) => {
  await open(page);
  const root = active(page);
  const policy = root.locator('[data-audit-policy]');
  const sharePath = (holder: number) => root.locator(`[data-key-share="${holder}"] .m7-flow`).first();
  const output = root.locator('[data-authorized-record="R"]');
  await seek(page, during(32, 46, .44));
  await expect(policy).toHaveCSS('opacity', '1');
  for (const holder of [1, 3, 5]) await expect(sharePath(holder)).toHaveCSS('opacity', '0');
  await expect(output).toHaveCSS('opacity', '0');
  await seek(page, during(32, 46, .57));
  await expect(root.locator('[data-key-share]')).toHaveCount(5);
  await expect(root.locator('[data-encrypted-record="R"]')).toHaveCSS('opacity', '1');
  await expect(sharePath(1)).toHaveCSS('opacity', '1');
  await expect(sharePath(3)).toHaveCSS('opacity', '0');
  await expect(sharePath(5)).toHaveCSS('opacity', '0');
  await expect(output).toHaveCSS('opacity', '0');
  await seek(page, during(32, 46, .78));
  for (const holder of [1, 3, 5]) await expect(sharePath(holder)).toHaveCSS('stroke-dashoffset', '0px');
  await expect(root.locator('[data-participates="false"] .m7-flow')).toHaveCount(0);
  await expect(output).toHaveCSS('opacity', '0');
  await seek(page, during(32, 46, .95));
  await expect(output).not.toHaveCSS('opacity', '0');
  await expect(output).toContainText('Selected record only');
  await seek(page, during(46, 53, .32));
  const layers = root.locator('[data-layer]');
  await expect(layers.first()).not.toHaveCSS('opacity', '0');
  await expect(layers.last()).toHaveCSS('opacity', '0');
  await seek(page, 53);
  await expect(layers).toHaveCount(4);
  await expect(root.locator('h1')).toHaveText('Confidential Transfers');
  await expect(root.locator('.art > .handwritten')).toHaveText('Four ideas. One system.');
});

test('absolute seeking reproduces intermediate frames and playback pauses and cleans up across the ending', async ({ page }) => {
  await open(page);
  const root = active(page);
  await expect(status(page)).toContainText('Paused · Shared settlement · 0.00');
  for (const [early, late] of [[1.8, 3.2], [13, 17], [25.4, 30.5], [38.5, 44.8], [48.5, 52.3]]) {
    await seek(page, early);
    const expected = await root.innerHTML();
    await seek(page, late);
    expect(await root.innerHTML()).not.toBe(expected);
    await seek(page, early);
    expect(await root.innerHTML()).toBe(expected);
  }
  await page.keyboard.press('+');
  await expect(page.locator('.playback-speed')).toHaveText('1.25×');
  await seek(page, 6.75);
  await page.keyboard.press('Space');
  await expect(status(page)).toContainText('Paused · Glass-house ledger · 7.00');
  await page.keyboard.press('k');
  await expect(status(page)).toContainText('Paused · Proposed encrypted balances · 18.00');
  await page.keyboard.press('j');
  await expect(status(page)).toContainText('Paused · Glass-house ledger · 7.00');
  await page.keyboard.press('r');
  await expect(status(page)).toContainText('Paused · Shared settlement · 0.00');
  await seek(page, 52.75);
  await page.keyboard.press('Space');
  await expect(status(page)).toContainText('Ended');
  await expect(current(page)).toHaveAttribute('id', productionId);
  await page.keyboard.press('ArrowRight');
  await expect(current(page)).toHaveAttribute('id', closingId);
  await expect(page.locator(`section[id="${productionId}"] .scene-root`)).toBeEmpty();
  await expect(page.locator('[data-m7-frame]')).toHaveCount(0);
  await page.keyboard.press('ArrowLeft');
  await expect(root).toHaveAttribute('data-m7-frame', '62-decentralized-settlement');
  await expect(status(page)).toContainText('Paused · Shared settlement · 0.00');
});

test('offline speaker preview and notes follow navigation into the static ending, and print uses approved art', async ({ page, context, baseURL }) => {
  const failures: string[] = [];
  const origin = new URL(baseURL!).origin;
  await context.route('**/*', (route) => {
    if (new URL(route.request().url()).origin === origin) return route.continue();
    failures.push(route.request().url());
    return route.abort();
  });
  context.on('response', (response) => { if (response.status() >= 400) failures.push(response.url()); });
  await open(page);
  const popup = page.waitForEvent('popup');
  await page.keyboard.press('s');
  const speaker = await popup;
  const preview = speaker.frameLocator('#current-slide iframe').locator('.reveal.ready section.present');
  await expect(preview.locator('.scene-root')).toHaveAttribute('data-m7-frame', '62-decentralized-settlement');
  await expect(speaker.getByText(/The “After” column shows proposed results/)).toBeVisible();
  await page.bringToFront();
  await page.keyboard.press('k');
  await expect(active(page)).toHaveAttribute('data-m7-frame', '62-glass-house-ledger');
  await seek(page, during(18, 32, .63));
  await expect(active(page).locator('[data-proof-in-flight]')).toHaveCSS('opacity', '1');
  await expect(preview.locator('.scene-root')).toHaveAttribute('data-m7-frame', '62-decentralized-settlement');
  await page.keyboard.press('ArrowRight');
  await expect(preview).toHaveAttribute('id', closingId);
  await expect(speaker.getByText(/continue with verbal AMA/)).toBeVisible();
  await speaker.close();

  await expect(current(page)).toHaveAttribute('id', closingId);
  const art = current(page).locator('.art');
  await expect(art.locator('text')).toHaveText([
    'Agree without a central authority.',
    'Compute without revealing.',
    'Verify without knowing.',
  ]);
  await expect(art.locator(':scope > :not(text)')).toHaveCount(0);
  await expect(art.locator('text').first()).toHaveCSS('font-family', /^Kalam/);
  await expect(art.locator('text').first()).toHaveCSS('font-size', '80px');
  await expect(current(page).locator('h1, .scene-root')).toHaveCount(0);
  await expect(page.locator('.presenter')).toBeHidden();
  for (const key of ['ArrowRight', 'Space', 'r', 'j', 'k']) await page.keyboard.press(key);
  await expect(current(page)).toHaveAttribute('id', closingId);
  await expect(page.locator('.reveal .slides > section').last()).toHaveAttribute('id', closingId);

  const ids = [productionId, closingId];
  const sheets = ids.map((id) => `.slides > section[id="${id}"] .talk-sheet`).join(', ');
  await page.goto('/talk/m7/');
  await expect(current(page)).toHaveAttribute('id', '62-decentralized-settlement');
  const approved = await page.locator(sheets).evaluateAll((nodes) => nodes.map((node) => node.outerHTML));
  expect(approved).toHaveLength(2);
  await page.goto('/talk/?print');
  await expect(page.locator('.print-deck section')).toHaveCount(63);
  await expect(page.locator('.print-deck section').last()).toHaveAttribute('id', closingId);
  await expect(page.locator('.print-deck aside.notes')).toHaveCount(0);
  expect(await page.locator(sheets).evaluateAll((nodes) => nodes.map((node) => node.outerHTML))).toEqual(approved);
  await page.locator('.print-deck').evaluate(async (node) => {
    node.getBoundingClientRect();
    await node.ownerDocument.fonts.ready;
  });
  expect(failures).toEqual([]);
});
