import { expect, test, type Page } from '@playwright/test';

const ids = ['54-prove-it-without-showing-it', '55-mathematical-duel', '56-cubic-formula', '57-what-can-you-prove'] as const;
const checkpoints: readonly (readonly number[] | undefined)[] = [[6, 16, 29], [7, 24, 32, 42, 52]];
const current = (page: Page) => page.locator('.reveal.ready section.present');
const active = (page: Page) => current(page).locator('.scene-root');
const status = (page: Page) => page.locator('.playback-state');
const section = (id: string) => '.slides > section[id="' + id + '"]';

async function open(page: Page, index: number): Promise<void> {
  await page.goto('/talk/#/' + ids[index]);
  await expect(current(page)).toHaveAttribute('id', ids[index]);
  if (index < 2) await expect(active(page)).toHaveAttribute('data-m6f-frame', /^5[45]-/);
}

async function seek(page: Page, time: number): Promise<void> {
  await page.getByRole('slider', { name: 'Seek' }).evaluate((input: HTMLInputElement, at) => {
    input.valueAsNumber = at;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }, time);
  await expect(status(page)).toContainText('· ' + time.toFixed(2) + ' /');
}

for (const [width, height] of [[1920, 1080], [1280, 720], [1024, 768]]) {
  test('all ten production holds exactly match staging at ' + width + ' × ' + height, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/talk/m6f/');
    await expect(current(page)).toHaveAttribute('id', '54-request-id');
    const approved = await page.locator('.slides > section').evaluateAll((sections) => sections.map((slide) => ({
      id: slide.id,
      art: slide.querySelector('.talk-sheet')!.outerHTML,
      notes: slide.querySelector('.notes')!.textContent,
    })));
    expect(approved).toHaveLength(10);
    await open(page, 0);
    for (const [index, id] of ids.entries()) {
      if (index) await page.keyboard.press('ArrowRight');
      await expect(current(page)).toHaveAttribute('id', id);
      const stills = approved.filter((still) => still.id.startsWith(id.slice(0, 2)));
      const times = checkpoints[index];
      expect(stills).toHaveLength(times?.length ?? 1);
      for (const [i, still] of stills.entries()) {
        if (times) {
          await seek(page, times[i]);
          await expect(active(page)).toHaveAttribute('data-m6f-frame', still.id);
        } else {
          await expect(active(page)).toHaveCount(0);
          await expect(page.locator('.presenter')).toBeHidden();
          await expect(current(page).locator('.notes')).toHaveText(still.notes);
          for (const key of ['Space', 'j', 'k', 'r']) await page.keyboard.press(key);
          await expect(current(page)).toHaveAttribute('id', id);
        }
        const sheet = (times ? active(page) : current(page)).locator('.talk-sheet');
        expect(await sheet.evaluate((node) => node.outerHTML)).toBe(still.art);
        const bounds = (await sheet.boundingBox())!;
        expect(Math.min(bounds.x, bounds.y)).toBeGreaterThanOrEqual(-1);
        expect(bounds.x + bounds.width).toBeLessThanOrEqual(width + 1);
        expect(bounds.y + bounds.height).toBeLessThanOrEqual(height + 1);
      }
    }
  });
}

test('the service request reveals five credential fields before withholding them', async ({ page }) => {
  await open(page, 0);
  const root = active(page);
  const bubbles = root.locator('svg > g:has(.bubble-text)');
  await seek(page, 2.5);
  await expect(bubbles.nth(0)).toHaveCSS('opacity', '1');
  await expect(bubbles.nth(1)).toHaveCSS('opacity', '0');
  await seek(page, 6);
  await expect(bubbles.locator('.bubble-text')).toHaveText(['Can I use this service?', 'ID, please. I need to check you’re 18 or older.']);
  await seek(page, 11);
  await expect(root.locator('[data-credential="synthetic"]')).toHaveAttribute('transform', /translate\(6\d\d/);
  await expect(root.locator('[data-id-field="Photo"]')).toHaveCSS('opacity', '0');
  await seek(page, 13.6);
  await expect(root.locator('[data-id-field="Photo"]')).toHaveCSS('opacity', '1');
  await expect(root.locator('[data-id-field="ID number"]')).not.toHaveCSS('opacity', '1');
  await seek(page, 16);
  await expect(root.locator('[data-id-field]')).toHaveCount(5);
  await seek(page, 20.8);
  await expect(root.locator('[data-id-field="Photo"]')).toHaveCSS('opacity', '0');
  await expect(root.locator('[data-id-field="ID number"]')).not.toHaveCSS('opacity', '0');
  await expect(root.locator('[data-age-claim]')).toHaveCount(0);
  await seek(page, 26);
  await expect(root.locator('[data-id-field]')).toHaveCount(0);
  await expect(root.locator('[data-age-claim] text')).toHaveText('Age ≥18');
  await expect(root.locator('svg > .handwritten')).toHaveCSS('opacity', '0');
  await seek(page, 29);
  await expect(root.locator('svg > .handwritten')).toHaveText('Can Alice prove just this?');
  await expect(root).not.toContainText(/Alice Example|4 February 2004|12 Paper Lane|SAMPLE-054/);
  await expect(current(page).locator('.notes')).toContainText(/30 November 2026[\s\S]*issuer’s signature[\s\S]*holder binding/);
});

test('the duel seals a private method before checking the first result and accelerating the tally', async ({ page }) => {
  await open(page, 1);
  const root = active(page);
  const lock = root.locator('[data-locked-formula] > rect.gold');
  await seek(page, 3.5);
  await expect(root.locator('[data-problem-stack]')).toHaveAttribute('transform', /translate\(9\d\d/);
  await seek(page, 10.8);
  await expect(root.locator('[data-thinking]')).toHaveCSS('opacity', '1');
  await expect(root.locator('[data-realization]')).toHaveCSS('opacity', '0');
  await seek(page, 13.4);
  await expect(root.locator('[data-realization]')).not.toHaveCSS('opacity', '0');
  await expect(lock).toHaveCSS('opacity', '0');
  await seek(page, 16.2);
  const dashOffset = await root.locator('[data-desk] .light-line').evaluate((path) => parseFloat(getComputedStyle(path).strokeDashoffset));
  expect(dashOffset).toBeGreaterThan(0);
  expect(dashOffset).toBeLessThan(1);
  await seek(page, 19.4);
  await expect(root.locator('[data-rolling-parchment]')).toHaveCSS('opacity', '1');
  await expect(lock).toHaveCSS('opacity', '0');
  await seek(page, 24);
  await expect(lock).toHaveCSS('opacity', '1');
  await expect(root.locator('[data-duel-example], [data-expanded-formula]')).toHaveCount(0);
  await seek(page, 27);
  await expect(root).not.toContainText('Illustrative modern equation');
  const lines = root.locator('[data-duel-example] > text');
  await expect(lines.first()).toHaveText('x³ + 2x = 12');
  await expect(lines.last()).toHaveCSS('opacity', '0');
  await seek(page, 32);
  await expect(root).not.toContainText('Illustrative modern equation');
  await expect(lines).toHaveText(['x³ + 2x = 12', 'Try x = 2', '2³ + 2(2) = 12']);
  await expect(lines.last()).toHaveCSS('opacity', '1');
  await seek(page, 35.3);
  await expect(root).not.toContainText('Illustrative modern equation');
  const rows = root.locator('[data-duel-example]');
  await expect(rows.nth(0)).toHaveCSS('opacity', '1');
  await expect(rows.nth(1)).not.toHaveCSS('opacity', '0');
  await expect(rows.nth(2)).toHaveCSS('opacity', '0');
  await seek(page, 38.8);
  await expect(rows.nth(3)).toHaveCSS('opacity', '1');
  await expect(root.locator('[data-duel-tally] > .claim')).toHaveText(/^(?:[1-9]|[12][0-9])\/30$/);
  await seek(page, 42);
  await expect(root.locator('[data-duel-tally]')).toContainText('30/30 Tartaglia’s reported tally');
  await expect(root).not.toContainText('Illustrative modern equation');
  await seek(page, 46.2);
  await expect(root).not.toContainText('Illustrative modern equation');
  await expect(root.locator('[data-from-frame]')).toHaveCSS('opacity', '0');
  await expect(root.locator('[data-to-frame] > .handwritten').first()).toHaveCSS('opacity', '0');
  await seek(page, 52);
  await expect(root.locator('svg > .handwritten')).toHaveText([
    'He demonstrated what he knew', 'without revealing how he knew it.',
  ]);
  await expect(root.locator('[data-locked-formula]')).toHaveCount(1);
  await expect(current(page).locator('.notes')).toContainText('not a formal zero-knowledge proof');
  await expect(current(page).locator('.notes')).toContainText('They are not transcriptions of the historical contest questions.');
});

test('absolute-time seeks are repeatable across forward, backward and rapid visits', async ({ page }) => {
  const failures: string[] = [];
  page.on('pageerror', (error) => failures.push(error.message));
  const samples = [[1.9, 4.1, 7.8, 11, 13.6, 20.8, 25.6, 28.1], [4, 10.8, 13.4, 16.2, 19.4, 22.9, 28.6, 35.3, 38.8, 46.2, 50.3]];
  for (const [index, times] of samples.entries()) {
    await open(page, index);
    const initial = await active(page).innerHTML();
    const frames = new Map<number, string>();
    for (const at of times) {
      await seek(page, at);
      await expect(active(page)).toHaveAttribute('data-m6f-frame', /^motion-/);
      frames.set(at, await active(page).innerHTML());
    }
    await seek(page, checkpoints[index]!.at(-1)!);
    for (const at of [...times].reverse()) {
      await seek(page, at);
      expect(await active(page).innerHTML(), ids[index] + ' at ' + at + 's').toBe(frames.get(at));
    }
    await page.keyboard.press('r');
    await expect(status(page)).toContainText('Paused');
    expect(await active(page).innerHTML()).toBe(initial);
    await page.keyboard.press('ArrowLeft');
    const removed = page.locator(section(ids[index]) + ' .scene-root');
    await expect(removed).toBeEmpty();
    await expect(removed).not.toHaveAttribute('data-m6f-frame');
    await page.keyboard.press('ArrowRight');
    await expect(current(page)).toHaveAttribute('id', ids[index]);
    await expect(status(page)).toContainText('· 0.00 /');
    expect(await active(page).innerHTML()).toBe(initial);
    await seek(page, times.at(-1)!);
    expect(await active(page).innerHTML()).toBe(frames.get(times.at(-1)!));
  }
  for (const key of ['ArrowLeft', 'ArrowRight', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'ArrowRight']) {
    await page.keyboard.press(key);
  }
  await expect(current(page)).toHaveAttribute('id', ids.at(-1)!);
  await expect(page.locator('.scene-root[data-m6f-frame]')).toHaveCount(0);
  expect(failures).toEqual([]);
});

test('keyboard playback, speaker preview and complete print pages work with off-origin requests blocked', async ({ page, context, baseURL }) => {
  const failures: string[] = [];
  const origin = new URL(baseURL!).origin;
  await context.route('**/*', (route) => {
    if (new URL(route.request().url()).origin === origin) return route.continue();
    failures.push(route.request().url());
    return route.abort();
  });
  await context.routeWebSocket(/.*/, (socket) => { failures.push(socket.url()); void socket.close(); });
  context.on('weberror', (error) => failures.push(error.error().message));
  context.on('requestfailed', (request) => failures.push(request.url() + ' (' + request.failure()?.errorText + ')'));
  context.on('response', (response) => { if (response.status() >= 400) failures.push(response.url()); });

  await open(page, 0);
  await active(page).evaluate(async (node) => { node.getBoundingClientRect(); await document.fonts.ready; });
  await page.keyboard.press('+');
  await expect(page.locator('.playback-speed')).toHaveText('1.25×');
  await seek(page, 5.7);
  await page.keyboard.press('Space');
  await expect(status(page)).toContainText('Paused · Charlie requests an age check · 6.00');
  await page.keyboard.press('k');
  await expect(active(page)).toHaveAttribute('data-m6f-frame', '54-exposed-id');
  await page.keyboard.press('j');
  await expect(active(page)).toHaveAttribute('data-m6f-frame', '54-request-id');
  await seek(page, 28.7);
  await page.keyboard.press('Space');
  await expect(status(page)).toContainText('Ended');
  await expect(current(page)).toHaveAttribute('id', ids[0]);
  const popup = page.waitForEvent('popup');
  await page.keyboard.press('s');
  const speaker = await popup;
  const preview = speaker.frameLocator('#current-slide iframe').locator('.reveal.ready section.present');
  await expect(preview.locator('.scene-root')).toHaveAttribute('data-m6f-frame', '54-service-opening');
  await expect(speaker.getByText(/credential status and a fresh challenge/)).toBeVisible();
  await page.bringToFront();
  await page.keyboard.press('ArrowRight');
  await expect(preview.locator('.scene-root')).toHaveAttribute('data-m6f-frame', '55-contest-opening');
  await expect(speaker.getByText(/Tartaglia independently found a rule/)).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(preview).toHaveAttribute('id', ids[2]);
  await expect(preview.locator('[data-expanded-formula]')).toHaveCount(1);
  await expect(speaker.getByText(/If both radicands are zero/)).toBeVisible();
  for (const pane of ['#current-slide', '#upcoming-slide']) {
    await speaker.frameLocator(pane + ' iframe').locator('.reveal.ready section.present').evaluate(async (node) => {
      node.getBoundingClientRect();
      await node.ownerDocument.fonts.ready;
    });
  }
  await speaker.close();

  await page.goto('/talk/m6f/');
  await expect(current(page)).toHaveAttribute('id', '54-request-id');
  const printedStills = ['54-prove-the-claim', '56-expanded-cubic-formula', '57-six-claims'];
  const stillSelectors = printedStills.map((id) => section(id) + ' .talk-sheet').join(', ');
  const printStills = await page.locator(stillSelectors).evaluateAll((sheets) => sheets.map((node) => node.outerHTML));
  expect(printStills).toHaveLength(3);

  await page.goto('/talk/?print');
  await expect(page.locator('.print-deck .talk-sheet')).toHaveCount(63);
  await expect(page.locator('.m6f-sheet')).toHaveCount(4);
  const duel = page.locator(section(ids[1]));
  await expect(duel.locator('[data-print-challenge] [data-problem-stack="30"]')).toBeVisible();
  await expect(duel).not.toContainText('Illustrative modern equation');
  await expect(duel.locator('[data-print-verification]')).toContainText('2³ + 2(2) = 12');
  await expect(duel.locator('[data-locked-formula] > rect.gold')).toBeVisible();
  const print = page.locator([ids[0], ids[2], ids[3]].map((id) => section(id) + ' .talk-sheet').join(', '));
  expect(await print.evaluateAll((sheets) => sheets.map((node) => node.outerHTML))).toEqual(printStills);
  await expect(page.locator('.print-deck .notes')).toHaveCount(0);
  expect(failures).toEqual([]);
});
