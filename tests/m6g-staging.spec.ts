import { expect, test, type BrowserContext, type Page } from '@playwright/test';
import {
  cellProduct, challengeCells, challenges, clueIndices, digits, falseAcceptance,
  givens, openings, repetitionCounts, rounds, solution,
} from '../src/talk/m6g/fixtures';

const route = '/talk/m6g/';
const ids = [
  '58-six-applications', '58-predicates', '58-arithmetic-circuits', '58-public-and-private', '58-reducibility',
  '59-public-puzzle', '59-sudoku-rules', '59-cell-four', '59-cell-twelve', '59-distinct-and-given',
  '59-constraint-view', '59-private-solution', '60-private-permutation', '60-sealed-board', '60-challenge-options',
  '60-first-row', '60-fifth-column', '60-bottom-left-box', '60-original-clues', '60-third-column',
  '60-soundness-bound', '60-zero-knowledge-proof', '61-one-proof', '61-prove-and-verify',
  '61-general-proof-system',
];
const pageSection = (id: string) => `.slides > section[id="${id}"]`;
const current = (page: Page) => page.locator('.reveal.ready section.present');

async function prepareOffline(context: BrowserContext, baseURL: string): Promise<string[]> {
  const failures: string[] = [];
  const origin = new URL(baseURL).origin;
  await context.route('**/*', (route) => {
    if (new URL(route.request().url()).origin === origin) return route.continue();
    failures.push(route.request().url());
    return route.abort();
  });
  await context.routeWebSocket(/.*/, (socket) => { failures.push(socket.url()); void socket.close(); });
  context.on('weberror', (error) => failures.push(error.error().message));
  context.on('requestfailed', (request) => failures.push(`${request.url()} (${request.failure()?.errorText})`));
  context.on('response', (response) => { if (response.status() >= 400) failures.push(response.url()); });
  return failures;
}

async function loadedFonts(element: Element): Promise<void> {
  element.getBoundingClientRect();
  await element.ownerDocument.fonts.ready;
}

for (const [width, height] of [[1920, 1080], [1280, 720], [1024, 768]]) {
  test(`all 25 static holds fit and navigate offline at ${width} × ${height}`, async ({ page, context, baseURL }) => {
    const failures = await prepareOffline(context, baseURL!);
    await page.setViewportSize({ width, height });
    await page.goto(route);
    await expect(current(page)).toHaveAttribute('id', ids[0]);
    expect(await page.locator('.slides > section').evaluateAll((slides) => slides.map(({ id }) => id))).toEqual(ids);
    await expect(page.locator('section .scene-root, section input, section button, .presenter')).toHaveCount(0);
    for (const [index, id] of ids.entries()) {
      if (index) await page.keyboard.press('ArrowRight');
      await expect(current(page)).toHaveAttribute('id', id);
      await expect(current(page).locator('.notes')).toContainText('Say aloud');
      const metrics = await current(page).locator('.talk-sheet').evaluate(async (sheet) => {
        await document.fonts.ready;
        const canvas = sheet.getBoundingClientRect();
        const header = sheet.querySelector('h1')!.getBoundingClientRect();
        const svg = sheet.querySelector('svg')!.getBBox();
        return {
          canvas: [canvas.left, canvas.top, canvas.right, canvas.bottom],
          header: (header.bottom - canvas.top) * 900 / canvas.height,
          art: [svg.x, svg.y, svg.x + svg.width, svg.y + svg.height],
          paper: getComputedStyle(sheet).backgroundColor,
        };
      });
      expect(Math.min(...metrics.canvas.slice(0, 2)), id).toBeGreaterThanOrEqual(-1);
      expect(metrics.canvas[2], id).toBeLessThanOrEqual(width + 1);
      expect(metrics.canvas[3], id).toBeLessThanOrEqual(height + 1);
      expect(metrics.art[0], id).toBeGreaterThanOrEqual(27);
      expect(metrics.art[1], id).toBeGreaterThan(metrics.header + 4);
      expect(metrics.art[2], id).toBeLessThanOrEqual(1573);
      expect(metrics.art[3], id).toBeLessThanOrEqual(878);
      expect(metrics.paper).toBe('rgb(255, 255, 255)');
    }
    await page.keyboard.press('ArrowRight');
    await expect(current(page)).toHaveAttribute('id', '61-general-proof-system');
    await page.keyboard.press('ArrowLeft');
    await expect(current(page)).toHaveAttribute('id', ids.at(-2)!);
    await expect(page).toHaveURL(`${baseURL}${route}#/${ids.at(-2)}`);
    for (const id of ids) {
      await page.goto(`${route}#/${id}`);
      await expect(current(page)).toHaveAttribute('id', id);
    }
    await current(page).locator('.talk-sheet').evaluate(loadedFonts);
    await page.reload();
    await expect(current(page)).toHaveAttribute('id', ids.at(-1)!);
    await current(page).locator('.talk-sheet').evaluate(loadedFonts);
    const fonts = await page.evaluate(() => [...document.fonts].filter(({ status }) => status === 'loaded').map(({ family }) => family));
    expect(fonts).toEqual(expect.arrayContaining(['Kalam', 'Patrick Hand']));
    expect(failures).toEqual([]);
  });
}

test('the same six editable applications lead to distinct gates and a common relation', async ({ page }) => {
  await page.goto('/talk/m6f/#/57-six-claims');
  await expect(current(page)).toHaveAttribute('id', '57-six-claims');
  const approved = await current(page).locator('[data-proof-icon]').evaluateAll((icons) => icons.map((icon) => icon.innerHTML));
  await page.goto(route);
  await expect(current(page)).toHaveAttribute('id', ids[0]);
  for (const id of ['58-six-applications', '58-predicates', '58-arithmetic-circuits', '61-general-proof-system']) {
    const art = page.locator(pageSection(id));
    expect(await art.locator('[data-application-icon]').evaluateAll((icons) => icons.map((icon) => icon.innerHTML))).toEqual(approved);
  }
  await expect(page.locator('.slides > section[id^="58-"] [data-character]')).toHaveCount(0);
  await expect(page.locator(pageSection('58-predicates') + ' [data-application] > text')).toHaveText([
    'age ≥ 18', 'balance ≥ 50', 'H(secret) = h', 'v ∈ {0, 1}', 'ValidCredential(c)', 'ValidTransfer(t)',
  ]);
  const circuits = page.locator(pageSection('58-arithmetic-circuits'));
  const topology = await circuits.locator('[data-circuit]').evaluateAll((nodes) =>
    nodes.map((node) => [...node.querySelectorAll('[data-operation]')].map((gate) => gate.getAttribute('data-operation')).join('')));
  expect(new Set(topology).size).toBe(6);
  expect(topology.join('')).toMatch(/^[+×]+$/);
  await expect(circuits.locator('[data-proof-framework]')).toHaveText('Common proof framework');
  const relation = page.locator(pageSection('58-public-and-private') + ' .art');
  await expect(relation).toContainText('C(x, w) = 1');
  await expect(relation.locator('[data-public-input]')).toContainText('Public inputs');
  await expect(relation.locator('[data-private-witness]')).toContainText('Private witness');
  await expect(relation).toContainText('I know a private witness satisfying these constraints.');
  await expect(page.locator(pageSection('58-reducibility') + ' .art')).toContainText('Reducibility');
});

test('the fixed Sudoku and its openings satisfy all 28 challenge sets', () => {
  expect(givens).toBe('530070000600195000098000060800060003400803001700020006060000280000419005000080079');
  expect(solution).toBe('534678912672195348198342567859761423426853791713924856961537284287419635345286179');
  expect(clueIndices).toHaveLength(30);
  expect(challenges).toHaveLength(28);
  expect(new Set(challenges.map((challenge) => challengeCells(challenge).join(','))).size).toBe(28);
  for (const challenge of challenges) {
    const indices = challengeCells(challenge);
    if (challenge.kind === 'clues') expect(indices.every((index) => solution[index] === givens[index])).toBe(true);
    else expect(indices.map((index) => Number(solution[index])).sort()).toEqual(digits);
  }
  expect(rounds.map((round) => challengeCells(round.challenge))).toEqual([
    [0,1,2,3,4,5,6,7,8], [4,13,22,31,40,49,58,67,76], [54,55,56,63,64,65,72,73,74],
    clueIndices, [2,11,20,29,38,47,56,65,74],
  ]);
  expect([...openings(rounds[0]).values()]).toEqual([8,9,1,2,6,3,5,7,4]);
  expect(new Set(rounds.map(({ permutation }) => permutation.join(''))).size).toBe(rounds.length);
  for (const round of rounds) {
    expect([...round.permutation].sort()).toEqual(digits);
    const reveal = openings(round);
    if (round.challenge.kind === 'clues') {
      for (const i of clueIndices) for (const j of clueIndices) {
        expect(reveal.get(i) === reveal.get(j)).toBe(givens[i] === givens[j]);
      }
    } else expect([...reveal.values()].sort()).toEqual(digits);
  }
  expect(cellProduct(4)).toBe(0);
  expect(cellProduct(12)).toBe(19958400);
});

test('all public puzzle boards preserve the givens and algebraic examples', async ({ page }) => {
  await page.goto(`${route}#/59-public-puzzle`);
  await expect(current(page)).toHaveAttribute('id', '59-public-puzzle');
  const puzzles = page.locator('.slides [data-board="puzzle"]');
  const readBoards = await puzzles.evaluateAll((nodes) => nodes.map((node) =>
    [...node.querySelectorAll('[data-cell]')].map((cell) => cell.textContent?.trim() || '0').join('')));
  expect(readBoards.length).toBeGreaterThan(7);
  for (const read of readBoards) expect(read).toBe(givens);
  const rules = page.locator(pageSection('59-sudoku-rules'));
  const highlights = await rules.locator('[data-rule-unit]').evaluateAll((nodes) => nodes.map((node) =>
    [...node.querySelectorAll('[data-cell]:has(.selected)')].map((cell) => Number(cell.getAttribute('data-cell')))));
  expect(highlights).toEqual([0, 1, 2].map((i) => challengeCells(rounds[i].challenge)));
  await expect(rules.locator('.art')).toContainText('1–9 exactly once');
  await expect(page.locator('[data-cell-domain="4"]')).toContainText('(4 − 4)');
  await expect(page.locator('[data-cell-domain="12"]')).toContainText('19,958,400 ≠ 0');
  await expect(page.locator('[data-distinct-check]')).toContainText('(xᵢ − xⱼ)u = 1');
  await expect(page.locator('[data-given-check]')).toContainText('x₁,₁ = 5');
  await expect(current(page).locator('.notes')).toContainText('characteristic greater than 12');
  await expect(current(page).locator('.notes')).toContainText('does not generally have an integer inverse');
});

test('every verifier view reveals only the requested commitment openings', async ({ page }) => {
  await page.goto(`${route}#/60-private-permutation`);
  await expect(current(page)).toHaveAttribute('id', '60-private-permutation');
  const mapping = current(page).locator('[data-view="alice"][data-audience-only]');
  await expect(mapping.locator('[data-map-from] .private-text')).toHaveText(['7','4','9','1','8','2','6','3','5']);
  await expect(mapping.locator('[data-original-row]')).toHaveText('5 3 4 6 7 8 9 1 2');
  await expect(mapping.locator('[data-permuted-row]')).toHaveText('8 9 1 2 6 3 5 7 4');
  await expect(page.locator('[data-view="verifier"] [data-map-from], [data-view="verifier"] [data-private-witness]')).toHaveCount(0);

  const collect = async (id: string): Promise<Array<{ index: number; token: string; value: string; opened: boolean }>> =>
    page.locator(pageSection(id) + ' [data-view="verifier"] [data-commitment]').evaluateAll((nodes) => nodes.map((node) => ({
      index: Number(node.getAttribute('data-cell')),
      token: node.getAttribute('data-commitment')!,
      value: node.textContent!.trim(),
      opened: node.hasAttribute('data-opened'),
    })));
  const before = await collect('60-sealed-board');
  expect(before).toHaveLength(81);
  expect(await collect('60-challenge-options')).toEqual(before);
  expect(before.every(({ value, opened }) => !value && !opened)).toBe(true);
  await expect(page.locator('[data-challenge-option]')).toHaveText(['9 rows', '9 columns', '9 boxes', 'All original clues']);
  const tokens = new Set<string>();
  for (const [index, id] of ids.slice(15, 20).entries()) {
    const cells = await collect(id);
    expect(cells).toHaveLength(81);
    const round = rounds[index];
    if (index === 0) expect(cells.map(({ token }) => token)).toEqual(before.map(({ token }) => token));
    await expect(page.locator(pageSection(id) + ' [data-map-from]')).toHaveCount(0);
    expect(cells.filter(({ opened }) => opened).map(({ index, value }) => [index, Number(value)])).toEqual([...openings(round)]);
    for (const cell of cells) {
      if (!cell.opened) expect(cell.value).toBe('');
      expect(tokens.has(cell.token)).toBe(false);
      tokens.add(cell.token);
    }
  }
  expect(tokens.size).toBe(81 * 5);
});

test('the log chart, properties and one-proof diagram communicate the scoped guarantees', async ({ page }) => {
  await page.goto(`${route}#/60-soundness-bound`);
  await expect(current(page)).toHaveAttribute('id', '60-soundness-bound');
  const chart = current(page).locator('[data-soundness-chart]');
  await expect(chart).toContainText('Upper bound on accepting a false statement');
  await expect(chart).toContainText('Log scale');
  const bounds = await chart.locator('[data-repetitions]').evaluateAll((nodes) => nodes.map((node) => ({
    rounds: Number(node.getAttribute('data-repetitions')), probability: Number(node.getAttribute('data-bound')),
    y: Number(node.querySelector('circle')!.getAttribute('cy')), percentage: node.querySelector('text')!.textContent,
  })));
  const expected = [0.9642857142857143, 0.48318634928258215, 0.026337423167417997, 0.0006936598590996462, 1.26726198842497434e-8];
  expect(bounds.map(({ rounds }) => rounds)).toEqual(repetitionCounts);
  expect(bounds.map(({ percentage }) => percentage)).toEqual(['96.43%', '48.32%', '2.634%', '0.06937%', '0.000001267%']);
  for (const [i, point] of bounds.entries()) {
    expect(Math.abs(point.probability / expected[i] - 1)).toBeLessThan(1e-12);
    expect(point.probability).toBe(falseAcceptance(point.rounds));
    expect(point.y).toBeCloseTo(338 + 48 * (2 - Math.log10(100 * expected[i])));
  }
  await expect(current(page).locator('.notes')).toContainText('does not demonstrate extraction');
  const properties = page.locator(pageSection('60-zero-knowledge-proof'));
  await expect(properties.locator('[data-property] .handwritten')).toHaveText(['Completeness', 'Soundness', 'Zero knowledge']);
  const recap = page.locator(pageSection('61-one-proof'));
  await expect(recap.locator('[data-round-count] text')).toHaveText(repetitionCounts.map(String));
  await expect(recap.locator('[data-part="facepalm-forearm"]')).toHaveCount(1);
  const flow = page.locator(pageSection('61-prove-and-verify'));
  await expect(flow.locator('[data-public-inputs]')).toContainText('Public constraints C and public inputs x');
  await expect(flow.locator('[data-view="alice"]')).toContainText('Prove(C, x, w)');
  await expect(flow.locator('[data-view="verifier"]')).toContainText('Verify(C, x, π) = True');
  await expect(flow.locator('[data-transmitted]')).toHaveCount(1);
  await expect(flow.locator('[data-transmitted]')).toHaveAttribute('data-transmitted', 'proof');
  await expect(flow.locator('[data-transmitted]')).not.toContainText('Private witness');
  await expect(flow.locator('.notes')).toContainText('suitable setup, parameters, and proving and verification material');
  await expect(flow.locator('.notes')).toContainText('Zero knowledge alone does not require noninteractivity or succinctness.');
  await expect(page.locator('.slides > section').last().locator('[data-proof-framework]')).toHaveText('General-purpose proof system');
});

test('speaker preview, production, print, archives and diagnostics work offline', async ({ page, context, baseURL }) => {
  const failures = await prepareOffline(context, baseURL!);
  await page.goto(`${route}#/60-sealed-board`);
  await expect(current(page)).toHaveAttribute('id', '60-sealed-board');
  await current(page).locator('.talk-sheet').evaluate(loadedFonts);
  const popup = page.waitForEvent('popup');
  await page.keyboard.press('s');
  const speaker = await popup;
  const preview = speaker.frameLocator('#current-slide iframe').locator('.reveal.ready section.present');
  await expect(preview).toHaveAttribute('id', '60-sealed-board');
  await expect(speaker.getByText(/The verifier gets 81 individual commitments/)).toBeVisible();
  await page.bringToFront();
  await page.keyboard.press('ArrowRight');
  await expect(preview).toHaveAttribute('id', '60-challenge-options');
  await expect(speaker.getByText(/One uniform choice asks/)).toBeVisible();
  for (const pane of ['#current-slide', '#upcoming-slide']) {
    await speaker.frameLocator(pane + ' iframe').locator('.reveal.ready section.present .talk-sheet').evaluate(loadedFonts);
  }
  await speaker.close();

  await page.goto('/talk/#/55-mathematical-duel');
  await expect(current(page)).toHaveAttribute('id', '55-mathematical-duel');
  await expect(page.locator('.slides > section')).toHaveCount(63);
  await expect(page.locator('.m6g-sheet')).toHaveCount(4);
  await page.keyboard.press('k');
  await expect(current(page).locator('.scene-root')).toHaveAttribute('data-m6f-frame', '55-thirty-problems');
  await current(page).locator('.scene-root .talk-sheet').evaluate(loadedFonts);
  await page.goto('/talk/?print');
  await expect(page.locator('.print-deck .slides > section')).toHaveCount(63);
  await expect(page.locator('.print-deck section').nth(60)).toHaveAttribute('id', '61-from-sudoku-to-anything');
  await expect(page.locator('.m6g-sheet')).toHaveCount(4);
  await page.locator('.print-deck').evaluate(loadedFonts);
  const routes = ['/', '/review/', '/library/', '/engine/', ...[
    'staging', 'm5a', 'm5b', 'm5c', 'm5d', 'm5e', 'm5f', 'm5g', 'm5h', 'm6a', 'm6b', 'm6c', 'm6d', 'm6e', 'm6f',
  ].map((name) => `/talk/${name}/`)];
  for (const path of routes) {
    expect((await page.goto(path))?.ok(), path).toBe(true);
    if (path.startsWith('/talk/')) await expect(current(page)).toBeVisible();
    await page.locator('main').evaluate(loadedFonts);
  }
  expect(failures).toEqual([]);
});
