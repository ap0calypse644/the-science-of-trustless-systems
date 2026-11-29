import { expect, test, type BrowserContext } from '@playwright/test';
import { alternatives, denominator, knownPoints, mainCurve } from '../src/talk/m6d/curves';

const route = '/talk/m6d/';
const ids = [
  '45-cafe-salaries', '45-trusted-accountant',
  '46-alice-splits', '46-all-three-split', '46-private-exchange', '46-local-sums', '46-announce-sums', '46-same-numbers',
  '47-three-locks', '47-charlie-on-holiday', '47-any-two',
  '48-bold-cubic', '48-one-point', '48-two-points', '48-three-points', '48-four-points', '48-seven-points', '48-five-remain',
];
const section = (id: string) => `.slides > section[id="${id}"]`;
const names = ['Alice', 'Bob', 'Charlie'];
const matrix = [[1250, 2400, 350], [3100, 1100, 800], [600, 1700, 700]];
const salaries = [4000, 5000, 3000];
const sums = [4950, 5200, 1850];
const counts = [0, 1, 2, 3, 4, 7, 5];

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
  test(`18 stills navigate offline and fit at ${width} × ${height}`, async ({ page, context, baseURL }) => {
    const failures = await offline(context, baseURL!);
    await page.setViewportSize({ width, height });
    await page.goto(route);
    await expect(page.locator('.reveal')).toHaveClass(/ready/);
    await page.evaluate(() => document.fonts.ready);
    const present = page.locator('section.present');
    expect(await page.locator('.slides > section').evaluateAll((nodes) => nodes.map((node) => node.id))).toEqual(ids);
    await expect(page.locator('.presenter, .scene-root, .slides input, .slides button')).toHaveCount(0);

    for (const [index, id] of ids.entries()) {
      if (index) await page.keyboard.press('ArrowRight');
      await expect(present).toHaveAttribute('id', id);
      await expect(present.locator('.m6d-sheet > h1')).toHaveCount(id.startsWith('45-') ? 0 : 1);
      const size = await present.locator('.m6d-sheet').evaluate((sheet) => {
        const canvas = sheet.getBoundingClientRect();
        const title = sheet.querySelector('h1')?.getBoundingClientRect();
        const art = sheet.querySelector('svg')!.getBBox();
        return {
          canvas: [canvas.left, canvas.top, canvas.right, canvas.bottom],
          title: title ? {
            sides: [title.left - canvas.left, canvas.right - title.right],
            bottom: 900 * (title.bottom - canvas.top) / canvas.height,
          } : null,
          art: [art.x, art.y, art.x + art.width, art.y + art.height],
          background: getComputedStyle(sheet).backgroundColor,
        };
      });
      expect(Math.min(size.canvas[0], size.canvas[1]), id).toBeGreaterThanOrEqual(-1);
      expect(size.canvas[2], id).toBeLessThanOrEqual(width + 1);
      expect(size.canvas[3], id).toBeLessThanOrEqual(height + 1);
      if (size.title) expect(Math.min(...size.title.sides), id).toBeGreaterThan(12);
      expect(size.art[0], id).toBeGreaterThan(55);
      expect(size.art[1], id).toBeGreaterThan((size.title?.bottom ?? 110) + 15);
      expect(size.art[2], id).toBeLessThan(1545);
      expect(size.art[3], id).toBeLessThan(879);
      expect(size.background).toBe('rgb(255, 255, 255)');
      await expect(present.locator('.notes')).toContainText('Disclose aloud');
    }
    await page.keyboard.press('ArrowLeft');
    await expect(present).toHaveAttribute('id', '48-seven-points');
    await expect(page).toHaveURL(`${baseURL}${route}#/48-seven-points`);
    for (const id of ids) {
      await page.goto(`${route}#/${id}`);
      await expect(present).toHaveAttribute('id', id);
    }
    await page.reload();
    await expect(present).toHaveAttribute('id', ids.at(-1)!);
    expect(failures).toEqual([]);
  });
}

test('the three salary thoughts stay private and the accountant receives the authored inputs', async ({ page }) => {
  await page.goto(route);
  const cafe = page.locator(section('45-cafe-salaries'));
  await expect(cafe.locator('[data-thought] .number')).toHaveText(salaries.map(String));
  await expect(cafe.locator('[data-refuses]')).toHaveCount(2);
  const accountant = page.locator(section('45-trusted-accountant'));
  await expect(accountant.locator('[data-private-sender] .private-line')).toHaveCount(3);
  await expect(accountant.locator('[data-accountant] [data-private-input] .number')).toHaveText(salaries.map(String));
  await expect(accountant.locator('[data-average]')).toHaveAttribute('data-average', '4000');
  expect((await accountant.locator('[data-final-question] .question-line').allTextContents()).join(' ')).toBe(
    'Can we calculate the average without anyone knowing our individual salaries?',
  );
  await expect(accountant.locator('.notes')).toContainText('Even a correct aggregate can reveal information');
});

test('all shares and private routes have the approved ownership and each share is counted once', async ({ page }) => {
  await page.goto(`${route}#/46-alice-splits`);
  const split = page.locator(section('46-alice-splits'));
  await expect(split.locator('[data-salary-row]')).toHaveCount(1);
  await expect(split.locator('.card-number')).toHaveText(matrix[0].map(String));
  const full = page.locator(section('46-all-three-split'));
  const cards = full.locator('[data-share-origin]');
  const values = await cards.evaluateAll((nodes) => nodes.map((node) => [
    node.getAttribute('data-share-origin'), node.getAttribute('data-share-recipient'), Number(node.getAttribute('data-share-amount')),
  ]));
  expect(values).toEqual(names.flatMap((origin, i) => names.map((recipient, j) => [origin, recipient, matrix[i][j]])));
  expect(matrix.map((row) => row.reduce((a, b) => a + b, 0))).toEqual(salaries);

  const exchange = page.locator(section('46-private-exchange'));
  await expect(exchange.locator('[data-transfer] .private-line')).toHaveCount(6);
  await expect(exchange.locator('[data-kept] .keep-mark')).toHaveCount(3);
  for (const recipient of names) {
    const inbox = exchange.locator(`[data-inbox="${recipient}"]`);
    await expect(inbox.locator('[data-kept]')).toHaveAttribute('data-kept', `${recipient}-${recipient}`);
    expect(await inbox.locator('[data-transfer]').evaluateAll((nodes) => nodes.map((node) => node.getAttribute('data-transfer'))))
      .toEqual(names.filter((name) => name !== recipient).map((name) => `${name}-${recipient}`));
    await expect(inbox.locator('[data-share-recipient]')).toHaveCount(3);
    await expect(inbox.locator(`[data-share-recipient="${recipient}"] .card-number`)).toHaveText(matrix.map((row) => String(row[names.indexOf(recipient)])));
  }

  const local = page.locator(section('46-local-sums'));
  expect(names.map((_, i) => matrix.reduce((sum, row) => sum + row[i], 0))).toEqual(sums);
  await expect(local.locator('.sum-result')).toHaveText(sums.map((value) => '= ' + value));
  const announced = page.locator(section('46-announce-sums'));
  await expect(announced.locator('[data-share-amount]')).toHaveCount(0);
  await expect(announced.locator('[data-public-sum] .sum-result')).toHaveText(sums.map(String));
  const total = sums.reduce((a, b) => a + b, 0);
  await expect(announced.locator('.public-equation')).toHaveText('4950 + 5200 + 1850 = ' + total);
  await expect(announced.locator('[data-mean]')).toHaveAttribute('data-mean', String(total / 3));
  const regrouped = page.locator(section('46-same-numbers'));
  expect(await regrouped.locator('[data-share-origin]').evaluateAll((nodes) => nodes.map((node) => [
    node.getAttribute('data-share-origin'), node.getAttribute('data-share-recipient'), Number(node.getAttribute('data-share-amount')),
  ]))).toEqual(values);
  await expect(regrouped.locator('.board-caption')).toHaveText('Same numbers. Different grouping.');
  await expect(page.locator('.m6d-sheet .toy-caveat')).toHaveText(Array(6).fill(
    'Toy positive-number splitting illustrates the idea. It gives no privacy guarantee.',
  ));
});

test('Charlie’s remaining lock keeps the chest shut and all three distinct pairs satisfy the desired rule', async ({ page }) => {
  await page.goto(`${route}#/47-three-locks`);
  const first = page.locator(section('47-three-locks'));
  await expect(first.locator('[data-chest-lock][data-lock-state="closed"]')).toHaveCount(3);
  const shapes = await first.locator('[data-key-owner] > path:first-child').evaluateAll((nodes) => nodes.map((node) => node.getAttribute('d')));
  expect(new Set(shapes).size).toBe(3);
  const holiday = page.locator(section('47-charlie-on-holiday'));
  await expect(holiday.locator('[data-chest]')).toHaveAttribute('data-chest', 'closed');
  await expect(holiday.locator('[data-chest-lock][data-lock-state="open"]')).toHaveCount(2);
  await expect(holiday.locator('[data-chest-lock][data-lock-state="closed"]')).toHaveAttribute('data-chest-lock', 'Charlie');
  await expect(holiday.locator('[data-beach] [data-key-owner]')).toHaveAttribute('data-key-owner', 'Charlie');
  await expect(holiday.locator('[data-vacationer="Charlie"] .sunglasses')).toHaveCount(1);
  const policy = page.locator(section('47-any-two'));
  await expect(policy.locator('[data-chest-lock][data-lock-state="closed"]')).toHaveCount(3);
  expect(await policy.locator('[data-allowed-pair]').evaluateAll((nodes) => nodes.map((node) =>
    [...node.querySelectorAll('[data-policy-token]')].map((badge) => badge.getAttribute('data-policy-token'))))).toEqual([
    ['Alice', 'Bob'], ['Alice', 'Charlie'], ['Bob', 'Charlie'],
  ]);
  await expect(policy.locator('.art')).toContainText('One person alone is insufficient.');
});

test('exact polynomial coefficients prove every intersection and all four-point subsets are unique', () => {
  const exact = (coefficients: readonly number[], x: number) =>
    coefficients.reduceRight((accumulator, coefficient) => accumulator * BigInt(x) + BigInt(coefficient), 0n);
  const expectedX = [[], [0], [0, -2], [0, -2, 2], [0, -2, 2, 3], [0, -2, 2, 3, -3, -1, 1], [0, 2, -3, -1, 1]];
  const candidateCounts = [0, 8, 6, 4, 0, 0, 0];
  const seen = new Set([mainCurve.join(',')]);
  expect(mainCurve[3]).not.toBe(0);
  for (const [index, count] of counts.entries()) {
    const selected = knownPoints(count);
    expect(selected).toEqual(expectedX[index]);
    expect(new Set(selected).size).toBe(count);
    const candidates = alternatives(count);
    expect(candidates).toHaveLength(candidateCounts[index]);
    for (const candidate of candidates) {
      expect(candidate[3]).not.toBe(0);
      expect(seen.has(candidate.join(','))).toBe(false);
      seen.add(candidate.join(','));
      for (const x of selected) expect(exact(candidate, x)).toBe(exact(mainCurve, x));
    }
    if (count >= 4) {
      // The Vandermonde determinant is nonzero for every four-point selection.
      for (const [a, x] of selected.entries()) for (const [b, y] of selected.entries()) {
        if (b <= a) continue;
        for (const z of selected.slice(b + 1)) for (const w of selected.slice(selected.indexOf(z) + 1)) {
          expect(BigInt(y - x) * BigInt(z - x) * BigInt(w - x) * BigInt(z - y) * BigInt(w - y) * BigInt(w - z)).not.toBe(0n);
        }
      }
    }
  }
  expect(knownPoints(7).filter((x) => !knownPoints(5).includes(x))).toEqual([-2, 3]);
});

test('the whiteboard renders the exact 0–1–2–3–4–7–5 sequence and draws every intersection at its marker', async ({ page }) => {
  await page.goto(`${route}#/48-bold-cubic`);
  const boards = page.locator('[data-polynomial-graph]');
  await expect(boards).toHaveCount(7);
  const values = await boards.evaluateAll((nodes) => nodes.map((node) => ({
    paths: Array.from(node.querySelectorAll('path[data-main-curve], path[data-alternative]'), (path) => ({
      d: path.getAttribute('d')!,
      coefficients: (path.getAttribute('data-main-curve') ?? path.getAttribute('data-alternative'))!.split(',').map(Number),
      main: path.hasAttribute('data-main-curve'),
    })),
    points: Array.from(node.querySelectorAll('[data-known-x]'), (dot) => [
      Number(dot.getAttribute('data-known-x')), Number(dot.getAttribute('data-y-numerator')),
      Number(dot.getAttribute('cx')), Number(dot.getAttribute('cy')),
    ]),
  })));
  const baseline = values[0].paths[0].d;
  for (const [i, hold] of values.entries()) {
    const count = counts[i];
    expect(hold.points.map(([x]) => x)).toEqual(knownPoints(count));
    expect(hold.paths.filter(({ main }) => main).map(({ d }) => d)).toEqual([baseline]);
    expect(hold.paths.filter(({ main }) => !main).map(({ coefficients }) => coefficients)).toEqual(alternatives(count));
    for (const path of hold.paths) {
      const coords = path.d.match(/-?\d+(?:\.\d+)?/g)!.map(Number);
      expect(coords).toHaveLength(50);
      for (const [x, numerator, cx, cy] of hold.points) {
        const end = (x + 4) * 6;
        expect(coords.slice(end, end + 2)).toEqual([cx, cy]);
        expect(path.coefficients.reduceRight((sum, value) => sum * x + value, 0)).toBe(numerator);
        expect(cy).toBe(483 - 48 * numerator / denominator);
      }
    }
  }
  await expect(boards.locator('[data-character]')).toHaveCount(0);
  await expect(boards.last().locator('.rule-line')).toHaveText('d + 1 points with distinct x determine a polynomial of degree at most d');
});

test('staging speaker notes follow navigation while all prior entry points and 44 production and print sheets load offline', async ({ page, context, baseURL }) => {
  const failures = await offline(context, baseURL!);
  await page.goto(`${route}#/48-four-points`);
  await expect(page.locator('section.present')).toHaveAttribute('id', '48-four-points');
  const opening = page.waitForEvent('popup');
  await page.keyboard.press('s');
  const speaker = await opening;
  await expect(speaker.getByText(/With four distinct x-coordinates/)).toBeVisible();
  await page.bringToFront();
  await page.keyboard.press('ArrowRight');
  await expect(speaker.frameLocator('#current-slide iframe').locator('section.present')).toHaveAttribute('id', '48-seven-points');
  await speaker.close();

  await page.goto('/talk/#/44-caesar-to-cyberspace');
  await expect(page.locator('.reveal.ready .slides > section')).toHaveCount(44);
  await expect(page.locator('section.present')).toHaveAttribute('id', '44-caesar-to-cyberspace');
  await page.goto('/talk/?print');
  await expect(page.locator('.print-deck .slides > section > .talk-sheet')).toHaveCount(44);
  await expect(page.locator('.m6d-sheet')).toHaveCount(0);

  for (const path of ['/', '/review/', '/library/', '/engine/']) {
    const response = await page.goto(path);
    expect(response?.ok(), path).toBe(true);
    await expect(page.locator('main'), path).toBeVisible();
  }
  for (const archive of ['staging', 'm5a', 'm5b', 'm5c', 'm5d', 'm5e', 'm5f', 'm5g', 'm5h', 'm6a', 'm6b', 'm6c']) {
    await page.goto(`/talk/${archive}/`);
    await expect(page.locator('.reveal'), archive).toHaveClass(/ready/);
    await expect(page.locator('section.present .talk-sheet'), archive).toBeVisible();
  }
  expect(failures).toEqual([]);
});
