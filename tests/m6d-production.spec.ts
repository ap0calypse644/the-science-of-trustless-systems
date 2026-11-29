import { expect, test, type Page } from '@playwright/test';

const ids = ['45-salary-problem', '46-splitting-a-secret', '47-secret-sharing', '48-points-determine-curve'] as const;
const holds = [[8, 25], [7, 18, 38, 49, 64, 80], [0, 12], [5, 15, 27, 39, 48, 59, 68]] as const;
const current = (page: Page) => page.locator('section.present');
const active = (page: Page) => current(page).locator('.scene-root');
const status = (page: Page) => page.locator('.playback-state');
const slider = (page: Page) => page.getByRole('slider', { name: 'Seek' });

async function open(page: Page, index: number): Promise<void> {
  await page.goto(`/talk/#/${ids[index]}`);
  await expect(active(page)).toHaveAttribute('data-m6d-frame', /^(45|46|47|motion-48)-/);
  await expect(current(page)).toHaveAttribute('id', ids[index]);
}

async function seek(page: Page, at: number): Promise<void> {
  await slider(page).evaluate((slider: HTMLInputElement, value) => {
    slider.valueAsNumber = value;
    slider.dispatchEvent(new Event('input', { bubbles: true }));
  }, at);
  await expect(status(page)).toContainText(`· ${at.toFixed(2)} /`);
}

for (const [width, height] of [[1920, 1080], [1280, 720], [1024, 768]]) {
  test(`17 approved frames match and fit at ${width} × ${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/talk/m6d/');
    await expect(page.locator('.reveal')).toHaveClass(/ready/);
    const approved = await page.locator('.slides > section').evaluateAll((sections) => sections.map((section) => ({
      id: section.id, markup: section.querySelector('.talk-sheet')!.outerHTML,
    })));
    expect(approved).toHaveLength(17);
    await open(page, 0);
    await page.evaluate(() => document.fonts.ready);
    for (const [slide, times] of holds.entries()) {
      if (slide) await page.keyboard.press('ArrowRight');
      await expect(current(page)).toHaveAttribute('id', ids[slide]);
      const frames = approved.filter(({ id }) => id.startsWith(ids[slide].slice(0, 2)));
      expect(frames).toHaveLength(times.length);
      const sheet = active(page).locator('.talk-sheet');
      for (const [i, { id, markup }] of frames.entries()) {
        await seek(page, times[i]);
        await expect(active(page)).toHaveAttribute('data-m6d-frame', id);
        expect(await sheet.evaluate((element) => element.outerHTML)).toBe(markup);
        const bounds = (await sheet.boundingBox())!;
        expect(Math.min(bounds.x, bounds.y)).toBeGreaterThanOrEqual(-1);
        expect(bounds.x + bounds.width).toBeLessThanOrEqual(width + 1);
        expect(bounds.y + bounds.height).toBeLessThanOrEqual(height + 1);
      }
    }
  });
}

test('the café stays heading-free and envelopes arrive before the receipt, spoken average and final question', async ({ page }) => {
  await open(page, 0);
  const root = active(page);
  await expect(root.locator('h1')).toHaveCount(0);
  await expect(root.locator('[data-thought]').first()).toHaveCSS('opacity', '0');
  await seek(page, 8);
  await expect(root.locator('[data-thought] .number')).toHaveText(['4000', '5000', '3000']);
  await expect(root.locator('[data-refuses]')).toHaveCount(2);
  await seek(page, 15);
  expect(await root.locator('[data-envelope-in-flight]').count()).toBeGreaterThan(0);
  await expect(root.locator('.worksheet')).toHaveCSS('opacity', '0');
  await expect(root.locator('[data-average] text').first()).toHaveCSS('opacity', '0');
  await seek(page, 19.2);
  await expect(root.locator('[data-envelope-arrived]')).toHaveCount(2);
  await expect(root.locator('.worksheet')).toHaveCSS('opacity', '0');
  await seek(page, 22.6);
  await expect(root.locator('[data-envelope-arrived]')).toHaveCount(3);
  await expect(root.locator('.worksheet')).toHaveCSS('opacity', '1');
  await expect(root.locator('[data-average] text').first()).toHaveText('The average is 4000.');
  await expect(root.locator('[data-final-question]')).toHaveCSS('opacity', '0');
  await seek(page, 25);
  await expect(root.locator('[data-final-question]')).toContainText('Can we calculate the average');
  await expect(root.locator('h1')).toHaveCount(0);
});

test('the six private transfers preserve card identity and the three kept cards stay in place', async ({ page }) => {
  await open(page, 1);
  const root = active(page);
  await seek(page, 18);
  const identity = (nodes: Element[]) => nodes.map((node) =>
    [node.getAttribute('data-share-origin'), node.getAttribute('data-share-recipient'), node.getAttribute('data-share-amount'), node.getAttribute('class')].join('/')
  ).sort();
  const approved = await root.locator('[data-share-origin]').evaluateAll(identity);
  expect(approved).toHaveLength(9);
  const transfers = [
    ['Alice', 'Bob', 23.5], ['Alice', 'Charlie', 25.5], ['Bob', 'Alice', 27.5],
    ['Bob', 'Charlie', 29.5], ['Charlie', 'Alice', 31.5], ['Charlie', 'Bob', 33.7],
  ] as const;
  await seek(page, 22.5);
  const kept = root.locator('[data-kept] [data-share-origin]');
  const positions = await kept.evaluateAll((nodes) => nodes.map((node) => node.getAttribute('transform')));
  expect(positions).toHaveLength(3);
  const moving = root.locator('[data-share-in-flight]');
  for (const [origin, recipient, time] of transfers) {
    await seek(page, time);
    await expect(moving).toHaveCount(1);
    await expect(moving).toHaveAttribute('data-share-origin', origin);
    await expect(moving).toHaveAttribute('data-share-recipient', recipient);
    expect(await root.locator('[data-share-origin]').evaluateAll(identity)).toEqual(approved);
    expect(await kept.evaluateAll((nodes) => nodes.map((node) => node.getAttribute('transform')))).toEqual(positions);
  }
  await seek(page, 38);
  await expect(root.locator('[data-transfer]')).toHaveCount(6);
  await expect(root.locator('.sum-result')).toHaveCount(0);
  await seek(page, 49);
  await expect(root.locator('.sum-result')).toHaveText(['= 4950', '= 5200', '= 1850']);
  await seek(page, 59);
  await expect(root.locator('[data-to-frame] [data-share-origin]')).toHaveCount(0);
  await expect(root.locator('[data-from-frame] [data-inbox]').first()).toHaveCSS('opacity', '0');
  await expect(root.locator('[data-mean]')).toHaveCSS('opacity', '0');
  await seek(page, 64);
  await expect(root.locator('[data-public-sum] .sum-result')).toHaveText(['4950', '5200', '1850']);
  await expect(root.locator('[data-share-origin]')).toHaveCount(0);
  await expect(root.locator('[data-mean]')).toHaveText('Average = 12000 ÷ 3 = 4000');
  await seek(page, 72.3);
  expect(await root.locator('[data-share-origin]').evaluateAll(identity)).toEqual(approved);
  await seek(page, 80);
  expect(await root.locator('[data-share-origin]').evaluateAll(identity)).toEqual(approved);
  await expect(root.locator('.board-caption')).toHaveText('Same numbers. Different grouping.');
  await expect(root.locator('.toy-caveat')).toContainText('It gives no privacy guarantee.');
});

test('the closed chest slides into the two-hold threshold comparison', async ({ page }) => {
  await open(page, 2);
  const root = active(page);
  const opening = await root.locator('[data-chest]').getAttribute('transform');
  await seek(page, 5.1);
  await expect(root.locator('[data-chest]')).toHaveCount(1);
  await expect(root.locator('[data-chest]')).not.toHaveAttribute('transform', opening!);
  await expect(root.locator('[data-chest-lock][data-lock-state="closed"]')).toHaveCount(3);
  await seek(page, 12);
  await expect(root).toHaveAttribute('data-m6d-frame', '47-any-two');
  await expect(root.locator('[data-allowed-pair]')).toHaveCount(3);
  await expect(root.locator('[data-chest]')).toHaveAttribute('data-chest', 'closed');
  await expect(current(page).locator('.notes')).toContainText('if one key were unavailable');
  await expect(current(page)).not.toContainText(/holiday|beach/);
});

test('slide 48 keeps the bold curve mounted and clears each fan before the next marker', async ({ page }) => {
  await open(page, 3);
  const root = active(page);
  const main = root.locator('[data-main-curve]');
  const identity = await main.elementHandle();
  const exactPath = await main.getAttribute('d');
  await expect(main).toHaveCSS('visibility', 'hidden');
  await seek(page, 2.6);
  await expect(main).toHaveCSS('visibility', 'visible');
  await expect(main).toHaveCSS('clip-path', /inset/);

  const states = [
    [5, [], 0], [6.95, [0], 0], [10.7, [0], 8], [15, [0], 8],
    [16.8, [0], 8], [18, [0], 0], [19.55, [0, -2], 0],
    [22.5, [0, -2], 6], [27, [0, -2], 6], [30, [0, -2], 0],
    [31.7, [0, -2, 2], 0], [34.5, [0, -2, 2], 4], [39, [0, -2, 2], 4],
    [42, [0, -2, 2], 0], [48, [0, -2, 2, 3], 0], [51, [0, -2, 2, 3, -3], 0],
    [53.5, [0, -2, 2, 3, -3, -1], 0], [59, [0, -2, 2, 3, -3, -1, 1], 0],
    [63, [0, 2, 3, -3, -1, 1], 0], [68, [0, 2, -3, -1, 1], 0],
  ] as const;
  for (const [at, points, candidates] of states) {
    await seek(page, at);
    await expect(main).toHaveAttribute('d', exactPath!);
    await expect(main).toHaveCSS('clip-path', 'none');
    await expect(main).toHaveCSS('visibility', 'visible');
    expect(await main.evaluate((node, original) => node === original && node.isConnected, identity), String(at)).toBe(true);
    await expect(root.locator('[data-alternative]')).toHaveCount(candidates);
    expect(await root.locator('[data-known-x]').evaluateAll((nodes) =>
      nodes.filter((node) => Number(getComputedStyle(node).opacity) > 0).map((node) => Number(node.getAttribute('data-known-x')))
    ), String(at)).toEqual(points);
    expect(await root.locator('[data-known-x]').evaluateAll((nodes) => nodes.every((node) =>
      Number(node.getAttribute('cx')) === 800 + 155 * Number(node.getAttribute('data-known-x'))
      && Number(node.getAttribute('cy')) === 483 - 48 * Number(node.getAttribute('data-y-numerator')) / 256
    ))).toBe(true);
  }
  await seek(page, 22.5);
  const drawing = root.locator('[data-alternative]').nth(2);
  await expect(drawing).toHaveCSS('stroke-dasharray', /11px/);
  await expect(drawing).toHaveCSS('clip-path', /inset/);
  await expect(root.locator('[data-known-x="-2"]')).toHaveCSS('opacity', '1');
});

test('arbitrary backward seeks restore all motion styles and revisiting resets the scene', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  const samples = [[5.6, 15, 19.2, 22.6], [4.4, 13.5, 28, 44, 59, 72.3], [5.1, 8.6],
    [2.6, 10.7, 16.8, 18, 19.55, 22.5, 29, 34.5, 53.5, 63, 65.5]];
  await open(page, 0);
  for (const [i, times] of samples.entries()) {
    if (i) await page.keyboard.press('ArrowRight');
    await expect(current(page)).toHaveAttribute('id', ids[i]);
    const root = active(page);
    const start = await root.innerHTML();
    for (const at of times) {
      await seek(page, at);
      await expect(root).toHaveAttribute('data-m6d-frame', /^motion-/);
      const visual = await root.innerHTML();
      await seek(page, holds[i].at(-1)!);
      await seek(page, at);
      expect(await root.innerHTML(), `${ids[i]} at ${at}`).toBe(visual);
    }
    await page.keyboard.press('r');
    expect(await root.innerHTML()).toBe(start);
    await seek(page, times.at(-1)!);
    await page.keyboard.press('ArrowLeft');
    await expect(page.locator(`[id="${ids[i]}"] .scene-root`)).toBeEmpty();
    await page.keyboard.press('ArrowRight');
    await expect(current(page)).toHaveAttribute('id', ids[i]);
    expect(await root.innerHTML()).toBe(start);
  }
  expect(errors).toEqual([]);
});

test('production controls, notes, and all print compositions work offline', async ({ page, context, baseURL }) => {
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

  await open(page, 3);
  await page.keyboard.press('+');
  await expect(page.locator('.playback-speed')).toHaveText('1.25×');
  await seek(page, 4.7);
  await page.keyboard.press('Space');
  await expect(status(page)).toContainText('Paused · One bold cubic · 5.00');
  await page.keyboard.press('k');
  await expect(active(page)).toHaveAttribute('data-m6d-frame', '48-one-point');
  await page.keyboard.press('j');
  await expect(active(page)).toHaveAttribute('data-m6d-frame', '48-bold-cubic');
  const popup = page.waitForEvent('popup');
  await page.keyboard.press('s');
  const speaker = await popup;
  await expect(speaker.getByText(/This real-number geometry illustrates/)).toBeVisible();
  const preview = speaker.frameLocator('#current-slide iframe');
  await expect(preview.locator('section.present .scene-root')).toHaveAttribute('data-m6d-frame', 'motion-48-draw-cubic');
  await page.bringToFront();
  await page.keyboard.press('ArrowLeft');
  await expect(preview.locator('section.present')).toHaveAttribute('id', ids[2]);
  await expect(speaker.getByText(/Ask what would happen if one key were unavailable/)).toBeVisible();
  await speaker.close();

  await page.goto('/talk/?print');
  await expect(page.locator('.print-deck .talk-sheet')).toHaveCount(48);
  const salary = page.locator(`[id="${ids[0]}"]`);
  await expect(salary.locator('h1')).toHaveCount(0);
  await expect(salary.locator('[data-print-accountant] [data-private-input]')).toHaveCount(3);
  await expect(page.locator('[data-print-origin] [data-share-origin]')).toHaveCount(9);
  await expect(page.locator('[data-print-locked-chest] [data-key-owner]')).toHaveCount(3);
  await expect(page.locator('[data-print-threshold] [data-allowed-pair]')).toHaveCount(3);
  await expect(page.locator('[data-print-graph]')).toHaveCount(6);
  expect(failures).toEqual([]);
});
