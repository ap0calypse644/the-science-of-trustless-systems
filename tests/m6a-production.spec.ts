import { expect, test, type Page } from '@playwright/test';

const ids = ['33-evidence-board', '34-whats-in-a-name', '35-caesar-messenger', '36-caesar-cipher'];
const current = (page: Page) => page.locator('section.present');
const scene = (page: Page) => current(page).locator('.scene-root');
const status = (page: Page) => page.locator('.playback-state');
const slider = (page: Page) => page.getByRole('slider', { name: 'Seek' });

async function open(page: Page, index: number): Promise<void> {
  await page.goto(`/talk/#/${ids[index]}`);
  await expect(current(page)).toHaveAttribute('id', ids[index]);
  await expect(page.locator('.reveal')).toHaveClass(/ready/);
}

async function seek(page: Page, time: number): Promise<void> {
  await slider(page).evaluate((node: HTMLInputElement, position) => {
    node.valueAsNumber = position;
    node.dispatchEvent(new Event('input', { bubbles: true }));
  }, time);
  await expect(status(page)).toContainText(`· ${time.toFixed(2)} /`);
}

for (const [width, height] of [[1920, 1080], [1280, 720], [1024, 768]]) {
  test(`all approved checkpoints match and fit at ${width} × ${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/talk/m6a/');
    await expect(page.locator('.reveal')).toHaveClass(/ready/);
    const approved = await page.locator('.slides > section').evaluateAll((sections) =>
      sections.map((section) => ({ id: section.id, markup: section.querySelector('.talk-sheet')!.outerHTML })));
    expect(approved).toHaveLength(16);
    for (const [index, id] of ids.entries()) {
      await open(page, index);
      if (index === 0) {
        expect(await current(page).locator('.talk-sheet').evaluate((node) => node.outerHTML)).toBe(approved[0].markup);
        await expect(current(page).locator('aside.notes')).toContainText('Real ledgers expose different fields');
        await expect(scene(page)).toHaveCount(0);
        await expect(page.locator('.presenter')).toBeHidden();
        continue;
      }
      const stills = approved.filter((still) => still.id.startsWith(id.slice(0, 2)));
      expect(stills).toHaveLength([1, 4, 4, 7][index]);
      const sheet = scene(page).locator('.talk-sheet');
      await page.evaluate(() => document.fonts.ready);
      for (const [beat, still] of stills.entries()) {
        if (beat) await page.keyboard.press('k');
        await expect(scene(page)).toHaveAttribute('data-m6a-frame', still.id);
        expect(await sheet.evaluate((node) => node.outerHTML)).toBe(still.markup);
        const bounds = (await sheet.boundingBox())!;
        expect(bounds.x).toBeGreaterThanOrEqual(-1);
        expect(bounds.y).toBeGreaterThanOrEqual(-1);
        expect(bounds.x + bounds.width).toBeLessThanOrEqual(width + 1);
        expect(bounds.y + bounds.height).toBeLessThanOrEqual(height + 1);
      }
      for (const still of stills.slice(0, -1).reverse()) {
        await page.keyboard.press('j');
        await expect(scene(page)).toHaveAttribute('data-m6a-frame', still.id);
        expect(await sheet.evaluate((node) => node.outerHTML)).toBe(still.markup);
      }
    }
  });
}

test('the ledger changes its first column, sweeps the matches and draws both kinds of links', async ({ page }) => {
  await open(page, 1);
  await seek(page, 1.32);
  await expect(scene(page).locator('[data-before] [data-record="coffee"] .record-address')).toHaveText('Alice');
  await expect(scene(page).locator('[data-after] [data-record="coffee"] .record-address')).not.toHaveCSS('opacity', '1');
  await seek(page, 3.02);
  const bands = scene(page).locator('.match-band');
  await expect(bands.first()).not.toHaveAttribute('width', '0');
  await expect(bands.last()).toHaveAttribute('width', '0');
  await seek(page, 6.5);
  await expect(scene(page).locator('[data-address-ledger]')).not.toHaveCSS('translate', /^0px/);
  await seek(page, 8.5);
  await expect(scene(page).locator('[data-coffee-clue]')).toContainText('Alice paid $345 for coffee.');
  await expect(scene(page).locator('svg.art > .red-string')).not.toHaveCSS('stroke-dashoffset', '1px');
  await seek(page, 13.5);
  await expect(scene(page).locator('[data-linked] .red-string')).toHaveCount(3);
  const half = await scene(page).innerHTML();
  await seek(page, 15);
  await expect(scene(page).locator('.takeaway')).toHaveText('Pseudonymity ≠ Anonymity');
  await seek(page, 13.5);
  expect(await scene(page).innerHTML()).toBe(half);
});

test('the courier sequence returns the original, delivers it and reveals the cipher after recovery', async ({ page }) => {
  await open(page, 2);
  await seek(page, 1.75);
  await expect(scene(page).locator('[data-outbound] [data-character="charlie"]')).not.toHaveCSS('translate', /^0px/);
  const original = scene(page).locator('[data-original-letter]');
  await seek(page, 4.55);
  const atEve = await original.getAttribute('style');
  await expect(scene(page).locator('[data-delivery] [data-letter]').first()).toHaveText('MEET AT DAWN');
  await seek(page, 6.25);
  expect(await original.getAttribute('style')).not.toBe(atEve);
  await seek(page, 7.65);
  await expect(scene(page).locator('[data-delivery] [data-letter]').last()).not.toHaveCSS('opacity', '0');
  await seek(page, 15);
  await expect(scene(page).locator('.lettering')).toHaveText('PHHW DW GDZQ');
  await seek(page, 19.4);
  await expect(scene(page).locator('[data-delivery] .dialogue').first()).toHaveText('Phhw… what?');
  await expect(scene(page).locator('h1')).toHaveText('A Long Time Ago...');
  await seek(page, 22.95);
  await expect(scene(page).locator('[data-delivery] .lettering')).toHaveText(['PHHW DW GDZQ', 'MEET AT DAWN']);
  await seek(page, 24);
  await expect(scene(page).locator('h1')).toHaveText('The Caesar Cipher');
});

test('wheel direction, unrolling, wrapping, glyph traces and inverse trials survive arbitrary reverse seek', async ({ page }) => {
  await open(page, 3);
  const ring = scene(page).locator('[data-wheel-ring="inner"]');
  const angle = () => ring.evaluate((node) => (node as SVGGElement).transform.baseVal.getItem(0).angle);
  await seek(page, 1.15);
  const clockwiseCompensation = await angle();
  await seek(page, 2.15);
  expect(await angle()).toBeLessThan(clockwiseCompensation);
  await seek(page, 5);
  await expect(scene(page).locator('.mapping')).toHaveText(['A → D', 'B → E', 'C → F', 'Wraparound: X → A']);
  for (const t of [8.55, 9.2, 9.65, 10.05]) {
    await seek(page, t);
    const centers = await scene(page).locator('[data-wheel-ring] [data-letter-index]').evaluateAll((nodes) =>
      nodes.map((element) => {
        const node = element as SVGGElement;
        const world = node.ownerSVGElement!.getScreenCTM()!.inverse().multiply(node.getScreenCTM()!);
        return [world.e, world.f];
      }));
    expect(centers).toHaveLength(52);
    for (const [i, [x, y]] of centers.entries()) {
      expect(x).toBeGreaterThan(100);
      expect(x).toBeLessThan(1500);
      expect(y).toBeGreaterThan(160);
      expect(y).toBeLessThan(830);
      const neighbor = Math.min(...centers.slice(i + 1).map(([a, b]) => Math.hypot(x - a, y - b)));
      expect(neighbor).toBeGreaterThan(43);
    }
  }
  await seek(page, 9.2);
  await expect(scene(page).locator('[data-wheel-ring] [data-letter-index]')).toHaveCount(52);
  const unrolled = await scene(page).innerHTML();
  await seek(page, 13.1);
  await expect(scene(page).locator('[data-column="X"] .strip-bottom')).not.toHaveCSS('translate', /^0px/);
  await seek(page, 18.6);
  const glyphs = scene(page).locator('[data-conversion] .message tspan');
  await expect(glyphs.first()).toHaveCSS('opacity', '1');
  await expect(glyphs.last()).toHaveCSS('opacity', '0');
  await seek(page, 26.6);
  await expect(scene(page).locator('[data-conversion="decryption"] .message').last()).toHaveText('MEET AT DAWN');
  await seek(page, 33.1);
  await expect(scene(page).locator('[data-trial="1"]')).not.toHaveCSS('opacity', '0');
  await expect(scene(page).locator('[data-trial="2"]')).toHaveCSS('opacity', '0');
  await seek(page, 41.5);
  await expect(scene(page).locator('[data-trial] .message')).toHaveText(['OGGV CV FCYP', 'NFFU BU EBXO', 'MEET AT DAWN']);
  await expect(scene(page).locator('.caveat')).toContainText('25 nontrivial shifts');
  await seek(page, 9.2);
  expect(await scene(page).innerHTML()).toBe(unrolled);
  await page.keyboard.press('r');
  await expect(scene(page)).toHaveAttribute('data-m6a-frame', '36-wheel-aligned');
});

test('production plays offline with focus, notes, cleanup and 57 print pages', async ({ page, context, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  const failures: string[] = [];
  await context.route('**/*', (route) => {
    if (new URL(route.request().url()).origin === origin) return route.continue();
    failures.push(route.request().url());
    return route.abort();
  });
  await context.routeWebSocket(/.*/, (socket) => { failures.push(socket.url()); void socket.close(); });
  context.on('weberror', (error) => failures.push(error.error().message));
  context.on('requestfailed', (request) => failures.push(request.url()));
  context.on('response', (response) => { if (response.status() >= 400) failures.push(response.url()); });
  await open(page, 0);
  await page.keyboard.press('ArrowRight');
  await expect(current(page)).toHaveAttribute('id', ids[1]);
  const popup = page.waitForEvent('popup');
  await page.keyboard.press('s');
  const notes = await popup;
  await expect(notes.getByText(/sufficiently distinctive external information/)).toBeVisible();
  const preview = notes.frameLocator('iframe').first().locator('section.present .scene-root');
  await expect(preview).toHaveAttribute('data-m6a-frame', '34-names');
  await page.bringToFront();
  await page.keyboard.press('+');
  await seek(page, 4.75);
  await page.keyboard.press('Space');
  await expect(status(page)).toContainText('Paused · Reused address · 5.00');
  await expect(preview).toHaveAttribute('data-m6a-frame', '34-names');
  await slider(page).focus();
  await page.keyboard.press('ArrowRight');
  await expect(current(page)).toHaveAttribute('id', ids[1]);
  await expect(slider(page)).toBeFocused();
  await notes.close();
  await page.locator('.reveal').focus();
  await page.keyboard.press('Space');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(current(page)).toHaveAttribute('id', ids[3]);
  await expect(page.locator(`[id="${ids[1]}"] .scene-root`)).toBeEmpty();
  await page.keyboard.press('ArrowLeft');
  await expect(status(page)).toContainText('Paused · First message · 0.00');
  await page.keyboard.press('Space');
  await expect(status(page)).toContainText('Playing');
  await page.keyboard.press('Space');
  await expect(status(page)).toContainText('Paused');
  await page.keyboard.press('r');
  await expect(scene(page)).toHaveAttribute('data-m6a-frame', '35-first-message');

  await page.goto('/talk/?print');
  await page.setViewportSize({ width: 1024, height: 768 });
  const printSection = page.locator(`[id="${ids[3]}"]`);
  const previewSheet = printSection.locator('.talk-sheet');
  await expect.poll(async () => (await previewSheet.boundingBox())!.width - (await printSection.boundingBox())!.width)
    .toBeCloseTo(0, 0);
  await page.setViewportSize({ width: 1536, height: 864 });
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.print-deck section')).toHaveCount(57);
  const evidence = ['Charlie’s theory', 'Reused address + $345 coffee clue', 'Eve reads and returns the original', '25 nontrivial shifts'];
  for (const [index, id] of ids.entries()) {
    const sheet = page.locator(`[id="${id}"] .talk-sheet`);
    await expect(sheet).toContainText(evidence[index]);
    const { width, height } = (await sheet.boundingBox())!;
    expect(width / height).toBeCloseTo(16 / 9);
  }
  expect(failures).toEqual([]);
});
