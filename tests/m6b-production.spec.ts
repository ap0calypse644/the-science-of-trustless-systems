import { expect, test, type Page } from '@playwright/test';

const slides = [
  { id: '37-better-secret', opening: '37-aligned-opening', holds: [7.5, 14, 22], samples: [.2, 2.8, 10.9, 18.7] },
  { id: '38-patterns-never-lie', opening: '38-repeated-letters', holds: [0, 8, 16], samples: [1.75, 5.8, 12.7, 15.1] },
  { id: '39-frequency-analysis', opening: '39-intercepted-message', holds: [0, 10, 24, 34, 41], samples: [5.6, 15.3, 17.6, 20.4, 29.3, 38.2] },
  { id: '40-changing-cipher', opening: '40-plaintext-opening', holds: [6.5, 15, 22.5, 29], samples: [2.2, 10, 19.9, 25.5] },
  { id: '41-enigma-machine', opening: '41-cabinet-opening', holds: [5.5, 28, 45, 56, 65], samples: [2.4, 12.5, 18, 21.25, 25.5, 33.25, 40.8, 52, 61.8] },
] as const;
const current = (page: Page) => page.locator('section.present');
const active = (page: Page) => current(page).locator('.scene-root');
const status = (page: Page) => page.locator('.playback-state');
const slider = (page: Page) => page.getByRole('slider', { name: 'Seek' });

async function open(page: Page, index: number): Promise<void> {
  const { id, opening } = slides[index];
  await page.goto(`/talk/#/${id}`);
  await expect(current(page)).toHaveAttribute('id', id);
  await expect(active(page)).toHaveAttribute('data-m6b-frame', opening);
}

async function seek(page: Page, time: number): Promise<void> {
  await slider(page).evaluate((node: HTMLInputElement, position) => {
    node.valueAsNumber = position;
    node.dispatchEvent(new Event('input', { bubbles: true }));
  }, time);
  await expect(status(page)).toContainText(`· ${time.toFixed(2)} /`);
}

for (const [width, height] of [[1920, 1080], [1280, 720], [1024, 768]]) {
  test(`all 20 approved holds match and fit at ${width} × ${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/talk/m6b/');
    await expect(page.locator('.reveal')).toHaveClass(/ready/);
    const approved = await page.locator('.slides > section').evaluateAll((nodes) => nodes.map((node) => ({
      id: node.id, markup: node.querySelector('.talk-sheet')!.outerHTML,
    })));
    expect(approved).toHaveLength(20);
    for (const [i, slide] of slides.entries()) {
      const stills = approved.filter(({ id }) => id.startsWith(slide.id.slice(0, 2)));
      expect(stills).toHaveLength(slide.holds.length);
      await open(page, i);
      await page.evaluate(() => document.fonts.ready);
      const sheet = active(page).locator('.talk-sheet');
      for (const [j, hold] of stills.entries()) {
        await seek(page, slide.holds[j]);
        await expect(active(page)).toHaveAttribute('data-m6b-frame', hold.id);
        expect(await sheet.evaluate((node) => node.outerHTML)).toBe(hold.markup);
        const bounds = (await sheet.boundingBox())!;
        expect(bounds.x).toBeGreaterThanOrEqual(-1);
        expect(bounds.y).toBeGreaterThanOrEqual(-1);
        expect(bounds.x + bounds.width).toBeLessThanOrEqual(width + 1);
        expect(bounds.y + bounds.height).toBeLessThanOrEqual(height + 1);
      }
      for (const [j, hold] of stills.entries()) {
        await seek(page, slide.holds.at(-1)!);
        await seek(page, slide.holds[j]);
        expect(await sheet.evaluate((node) => node.outerHTML)).toBe(hold.markup);
      }
    }
  });
}

test('motion frames across every transition survive arbitrary backward seek and reset', async ({ page }) => {
  const failures: string[] = [];
  page.on('pageerror', (error) => failures.push(error.message));
  for (const [i, slide] of slides.entries()) {
    await open(page, i);
    await page.evaluate(() => document.fonts.ready);
    const opening = await active(page).innerHTML();
    for (const position of slide.samples) {
      await seek(page, position);
      await expect(active(page)).toHaveAttribute('data-m6b-frame', /^motion-/);
      const frame = await active(page).innerHTML();
      await seek(page, slide.holds.at(-1)!);
      await seek(page, position);
      expect(await active(page).innerHTML(), `${slide.id} at ${position}`).toBe(frame);
    }
    await page.keyboard.press('r');
    expect(await active(page).innerHTML()).toBe(opening);
  }
  expect(failures).toEqual([]);
});

test('the first slide shuffles all 26 destinations while the top strip stays fixed', async ({ page }) => {
  await open(page, 0);
  await expect(active(page).locator('[data-aligned-start] [data-strip="ciphertext"]')).toBeHidden();
  await seek(page, .18);
  const tiles = active(page).locator('[data-strip="ciphertext"] [data-position]');
  const offsets = await tiles.evaluateAll((nodes) => nodes.map((node) => {
    const part = node as SVGGElement;
    return [part.textContent!.trim(), parseFloat(part.style.translate)];
  }));
  const goal = 'QWERTYUIOPASDFGHJKLZXCVBNM';
  expect(offsets).toEqual(Array.from(goal, (letter, i) => [letter, ('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.indexOf(letter) - i) * 45]));
  await seek(page, 4.35);
  expect(await tiles.first().evaluate((node) => parseFloat((node as SVGGElement).style.translate))).toBeLessThan(Number(offsets[0][1]));
  await expect(active(page).locator('[data-strip="plaintext"]')).not.toHaveAttribute('style', /translate/);
  await seek(page, 7.5);
  await expect(tiles.locator('.glyph')).toHaveText([...goal]);
  await seek(page, 12.4);
  await expect(active(page).locator('[data-to-frame] > .equation').nth(1)).toContainText('403,291,461,126,605,635,584,000,000');
  await seek(page, 19.4);
  const papers = active(page).locator('[data-to-frame] > g:has(.scrap)');
  await expect(papers.first()).not.toHaveCSS('translate', 'none');
  await expect(papers.last()).toHaveCSS('opacity', '0');
});

test('Eve keeps the magnifier attached and the two profiles grow on the same scale', async ({ page }) => {
  await open(page, 1);
  await seek(page, 1.8);
  const grip = active(page).locator('[data-from-frame] > [data-prop="magnifier"]');
  const eve = active(page).locator('[data-from-frame] > [data-character="eve"]');
  const offset = await grip.evaluate((node) => (node as SVGGElement).style.translate);
  expect(offset).not.toBe('0px 0px');
  await expect(eve).toHaveCSS('translate', offset);
  await seek(page, 11.8);
  const ratios = await active(page).locator('[data-profile] [data-symbol]:first-of-type').evaluateAll((nodes) =>
    nodes.map((node) => Number(node.querySelector('rect')!.getAttribute('width')) / (18 * Number((node as SVGGElement).dataset.value))));
  expect(ratios).toHaveLength(2);
  expect(ratios[0]).toBeGreaterThan(0);
  expect(ratios[0]).toBeLessThan(1);
  expect(ratios[0]).toBeCloseTo(ratios[1], 8);
  await seek(page, 16);
  await expect(active(page).locator('[data-profile] .chart-count').first()).toHaveText('12.49%');
  await expect(active(page).locator('.bulb')).toBeVisible();
});

test('counts track the scanned prefix and renamed bars preserve every staged width', async ({ page }) => {
  await open(page, 2);
  await seek(page, 5.6);
  const scene = active(page);
  const total = await scene.locator('[data-to-frame] .caption').last().textContent();
  const scanned = parseInt(total!, 10);
  expect(scanned).toBeGreaterThan(0);
  expect(scanned).toBeLessThan(173);
  const prefix = (await scene.locator('[data-scanned]').allTextContents()).slice(0, scanned);
  const displayed = await scene.locator('[data-count-letter]').evaluateAll((nodes) => Object.fromEntries(nodes.map((node) =>
    [(node as SVGGElement).dataset.countLetter, Number(node.querySelector('.chart-count')!.textContent)])));
  for (const letter of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') expect(displayed[letter]).toBe(prefix.filter((glyph) => glyph === letter).length);
  await expect(scene.locator('[data-scanned="T"].letter-mark')).toHaveCount(displayed.T);
  await expect(scene.locator('[data-scanned="Z"].letter-mark')).toHaveCount(displayed.Z);
  await seek(page, 15.3);
  await expect(status(page)).toContainText('Predict the missing letter');
  const first = scene.locator('[data-deduction]').first().locator('.code');
  await expect(first.nth(1)).toHaveText('T_E');
  await expect(first.nth(1)).toHaveCSS('opacity', '1');
  await expect(first.nth(2)).toHaveCSS('opacity', '0');
  await page.keyboard.press('k');
  await expect(status(page)).toContainText('THE suggests I → H');
  await expect(first.nth(2)).toHaveCSS('opacity', '1');
  await seek(page, 38.65);
  const widths = (kind: string) => scene.locator(`[data-profile="${kind}"] rect`).evaluateAll((nodes) =>
    nodes.map((node) => node.getAttribute('width')));
  expect(await widths('comparison')).toEqual(await widths('ciphertext'));
  await expect(scene.locator('[data-profile="comparison"] [data-symbol]').last()).not.toHaveCSS('translate', /^0px/);
  await seek(page, 41);
  await expect(scene.locator('[data-profile="comparison"] .glyph')).toHaveText(['E', 'T', 'H', 'S', 'A', 'R']);
  await expect(scene.locator('[data-profile="comparison"] .chart-count')).toHaveText(['42', '35', '13', '12', '12', '11']);
});

test('fixed E mapping advances to five toy steps, then the paper wheel becomes a cabinet', async ({ page }) => {
  await open(page, 3);
  await seek(page, 2.2);
  await expect(active(page).locator('[data-letter-row="input"] [data-slot]').first()).not.toHaveCSS('translate', 'none');
  await seek(page, 6.5);
  await expect(active(page).locator('[data-letter-row="output"] .strong')).toHaveText([...'TTTTT']);
  await seek(page, 9);
  const wheel = active(page).locator('[data-toy-wheel]');
  const position = await wheel.getAttribute('transform');
  await seek(page, 10.4);
  await expect(wheel).not.toHaveAttribute('transform', position!);
  await expect(active(page).locator('[data-to-frame] [data-letter-row="output"] [data-slot]').last()).toHaveCSS('opacity', '0');
  await expect(active(page).locator('svg.art')).not.toContainText('not Enigma ciphertext');
  await seek(page, 15);
  await expect(active(page).locator('[data-letter-row="output"] .strong')).toHaveText([...'TXKRB']);
  await expect(active(page).locator('svg.art')).not.toContainText('not Enigma ciphertext');
  await expect(current(page).locator('aside.notes')).toContainText('T X K R B is not actual Enigma output');
  await seek(page, 25.5);
  await expect(active(page).locator('[data-enigma-machine]')).not.toHaveAttribute('transform', 'translate(535 172) scale(1.08)');
});

test('Enigma steps before the signal, takes the inverse route, and lights the ordered lamps', async ({ page }) => {
  await open(page, 4);
  await seek(page, 12.5);
  const scene = active(page);
  await expect(scene.locator('[data-from-frame] [data-rotor="III"] text')).toHaveText('B');
  await expect(scene.locator('[data-outgoing]')).toHaveCSS('opacity', '0');
  await expect(scene.locator('[data-signal-pulse]')).toHaveCSS('opacity', '0');
  await seek(page, 18);
  await expect(scene.locator('[data-component="Plugboard"] text')).toHaveText(['Plugboard']);
  await expect(scene.locator('[data-signal-pulse]')).toHaveClass('signal-dot');
  await expect(scene.locator('[data-signal-pulse]')).not.toHaveAttribute('cx', '1442');
  await seek(page, 21.25);
  await expect(status(page)).toContainText('reflector B');
  await expect(scene.locator('[data-signal-pulse]')).toHaveAttribute('cx', '145');
  await seek(page, 25.5);
  await expect(scene.locator('[data-signal-pulse]')).toHaveClass('signal-dot returning');
  await seek(page, 28);
  await expect(scene.locator('[data-component="Plugboard"] text')).toHaveText(['Plugboard']);
  await expect(current(page).locator('aside.notes')).toContainText('no plugboard cables');
  await seek(page, 31.95);
  await expect(scene.locator('[data-to-frame] > .small')).toHaveText('I · II · III / Reflector B / Rings AAA');
  const firstPress = scene.locator('[data-press="1"] .strong');
  await expect(firstPress.nth(1)).toHaveText('AAB');
  await expect(firstPress.nth(2)).toHaveCSS('opacity', '0');
  await seek(page, 33.25);
  await expect(firstPress.nth(2)).toHaveCSS('opacity', '1');
  await expect(scene.locator('[data-press="2"] circle')).toHaveCSS('opacity', '0');
  await seek(page, 45);
  await expect(scene.locator('[data-press] .strong:last-of-type')).toHaveText([...'BDZGO']);
  await seek(page, 51);
  await expect(scene.locator('[data-reset-window] text')).toHaveText('AAA');
  await seek(page, 56);
  await expect(scene).toContainText('Bob recovers AAAAA');
  for (const time of [61.8, 65]) {
    await seek(page, time);
    await expect(scene.locator('[data-setting] .label')).toHaveText(['Rotors · left to right', 'Reflector', 'Starting windows', 'Ring settings']);
  }
});

test('production controls, note receivers, offline assets and 48-sheet print work', async ({ page, context, baseURL }) => {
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

  await open(page, 2);
  const popup = page.waitForEvent('popup');
  await page.keyboard.press('s');
  const notes = await popup;
  await expect(notes.getByText(/frequency ranks suggest hypotheses/i)).toBeVisible();
  const preview = notes.frameLocator('iframe').first().locator('section.present .scene-root');
  await expect(preview).toHaveAttribute('data-m6b-frame', '39-intercepted-message');
  await page.bringToFront();
  await page.keyboard.press('+');
  await expect(page.locator('.playback-speed')).toHaveText('1.25×');
  await seek(page, 15.02);
  await page.keyboard.press('Space');
  await expect(status(page)).toContainText('Paused · Predict the missing letter in T_E · 15.30');
  await expect(preview).toHaveAttribute('data-m6b-frame', '39-intercepted-message');
  await page.keyboard.press('j');
  await expect(status(page)).toContainText('The full letter count · 10.00');
  await slider(page).focus();
  await page.keyboard.press('ArrowRight');
  await expect(current(page)).toHaveAttribute('id', slides[2].id);
  await expect(slider(page)).toBeFocused();
  await notes.close();
  await page.locator('.reveal').focus();
  await page.keyboard.press('Space');
  await expect(status(page)).toContainText('Playing');
  await page.keyboard.press('Space');
  await expect(status(page)).toContainText('Paused');
  await page.keyboard.press('ArrowRight');
  await expect(current(page)).toHaveAttribute('id', slides[3].id);
  await expect(page.locator(`[id="${slides[2].id}"] .scene-root`)).toBeEmpty();
  await page.keyboard.press('ArrowLeft');
  await expect(active(page)).toHaveAttribute('data-m6b-frame', slides[2].opening);
  await expect(status(page)).toContainText('Paused · The intercepted message · 0.00');

  await page.setViewportSize({ width: 1536, height: 864 });
  await page.goto('/talk/?print');
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.print-deck section')).toHaveCount(53);
  const evidence = ['26! = 403,291', 'Google Books English', 'ZIT → T_E → THE', 'Toy rotating mechanism', 'AAF'];
  for (const [i, { id }] of slides.entries()) {
    const section = page.locator(`[id="${id}"]`);
    await expect(section).toContainText(evidence[i]);
    const bounds = (await section.locator('.talk-sheet').boundingBox())!;
    expect(bounds.width / bounds.height).toBeCloseTo(16 / 9);
  }
  await expect(page.locator('[id="40-changing-cipher"]')).not.toContainText('not Enigma ciphertext');
  const enigmaPrint = page.locator('[id="41-enigma-machine"]');
  await expect(enigmaPrint.locator('[data-component="Plugboard"] text')).toHaveText(['Plugboard']);
  await expect(enigmaPrint).not.toContainText(/no (?:plugboard )?cables/i);
  expect(failures).toEqual([]);
});
