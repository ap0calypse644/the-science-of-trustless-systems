import { expect, test, type Page } from '@playwright/test';
import { openings, rounds } from '../src/talk/m6g/fixtures';

const ids = ['58-different-problems-same-problem', '59-prove-youve-solved-it',
  '60-how-do-you-prove-it', '61-from-sudoku-to-anything'] as const;
const checkpoints = [[0, 7, 17, 26, 33], [6, 14, 22, 28, 37, 45, 53],
  [5, 12, 19, 27, 36, 45, 54, 63, 73, 81], [6, 19, 30]];
const current = (page: Page) => page.locator('.reveal.ready section.present');
const active = (page: Page) => current(page).locator('.scene-root');
const status = (page: Page) => page.locator('.playback-state');
const section = (id: string) => `.slides > section[id="${id}"]`;

async function open(page: Page, slide: number): Promise<void> {
  await page.goto(`/talk/#/${ids[slide]}`);
  await expect(current(page)).toHaveAttribute('id', ids[slide]);
  await expect(active(page)).toHaveAttribute('data-m6g-frame', /^5[89]-|^6[01]-/);
}

async function seek(page: Page, seconds: number): Promise<void> {
  await page.getByRole('slider', { name: 'Seek' }).evaluate((input: HTMLInputElement, time) => {
    input.valueAsNumber = time;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }, seconds);
  await expect(status(page)).toContainText(`· ${seconds.toFixed(2)} /`);
}

async function fontsReady(node: Element): Promise<void> {
  node.getBoundingClientRect();
  await node.ownerDocument.fonts.ready;
}

for (const [width, height] of [[1920, 1080], [1280, 720], [1024, 768]]) {
  test(`all 25 approved production holds exactly match staging at ${width} × ${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/talk/m6g/');
    await expect(current(page)).toHaveAttribute('id', '58-six-applications');
    const approved = await page.locator('.slides > section').evaluateAll((entries) => entries.map((entry) => ({
      id: entry.id,
      composition: entry.querySelector('.talk-sheet')!.outerHTML,
    })));
    expect(approved).toHaveLength(25);
    await open(page, 0);
    for (const [index, id] of ids.entries()) {
      if (index) await page.keyboard.press('ArrowRight');
      await expect(current(page)).toHaveAttribute('id', id);
      const holds = approved.filter((item) => item.id.startsWith(id.slice(0, 2)));
      expect(holds).toHaveLength(checkpoints[index].length);
      for (const [i, hold] of holds.entries()) {
        await seek(page, checkpoints[index][i]);
        await expect(active(page)).toHaveAttribute('data-m6g-frame', hold.id);
        const sheet = active(page).locator('.talk-sheet');
        expect(await sheet.evaluate((node) => node.outerHTML)).toBe(hold.composition);
        const bounds = (await sheet.boundingBox())!;
        expect(bounds.x).toBeGreaterThanOrEqual(-1);
        expect(bounds.y).toBeGreaterThanOrEqual(-1);
        expect(bounds.x + bounds.width).toBeLessThanOrEqual(width + 1);
        expect(bounds.y + bounds.height).toBeLessThanOrEqual(height + 1);
      }
    }
  });
}

test('six applications become predicates, then wired circuits and one relation', async ({ page }) => {
  await open(page, 0);
  const root = active(page);
  await expect(root.locator('[data-application-icon="diploma"] .gold').first()).toHaveCSS('stroke-width', '3px');
  await seek(page, 3.35);
  const labels = root.locator('[data-to-frame] [data-application] > text');
  await expect(labels.first()).toHaveCSS('opacity', '1');
  await expect(labels.last()).toHaveCSS('opacity', '0');
  await seek(page, 7);
  await expect(root.locator('[data-application-icon]')).toHaveCount(6);
  await seek(page, 12);
  await expect(root.locator('[data-to-frame] [data-application-icon]').last())
    .not.toHaveAttribute('transform', 'translate(1430 218) scale(0.62)');
  await expect(root.locator('[data-circuit]').last()).toHaveCSS('opacity', '0');
  await expect(root.locator('[data-proof-framework]')).toHaveCSS('opacity', '0');
  await seek(page, 16);
  await expect(root.locator('[data-circuit] [data-operation]')).toHaveCount(15);
  await expect(root.locator('[data-proof-framework]')).not.toHaveCSS('opacity', '0');
  await seek(page, 21.4);
  await expect(root.locator('[data-public-input]')).toContainText('Public inputs');
  await expect(root.locator('[data-private-witness]')).toContainText('Private witness');
  await expect(root.locator('[data-to-frame] > .large')).toHaveCSS('opacity', '0');
  await seek(page, 26);
  await expect(root.locator('svg > .large')).toHaveText('C(x, w) = 1');
  await seek(page, 33);
  await expect(root.locator('.large')).toHaveText('Reducibility');
  await expect(root.locator('[data-character]')).toHaveCount(0);
  await expect(current(page).locator('.notes')).toContainText('does not give full implementations');
});

test('the puzzle moves into focus and the algebra retains the public clues', async ({ page }) => {
  await open(page, 1);
  const root = active(page);
  await seek(page, 3);
  const boardX = await root.locator('[data-board]').evaluate((node: SVGGraphicsElement) => node.transform.baseVal.getItem(0).matrix.e);
  expect(boardX).toBeGreaterThan(400);
  expect(boardX).toBeLessThan(500);
  await seek(page, 10.5);
  await expect(root.locator('[data-rule-unit="row"]')).toHaveCSS('opacity', '1');
  await expect(root.locator('[data-rule-unit="box"]')).toHaveCSS('opacity', '0');
  await seek(page, 18.5);
  await expect(root.locator('[data-to-frame] [data-cell="2"] > rect')).toHaveClass('selected');
  await expect(root.locator('[data-cell-domain] text').last()).toHaveCSS('opacity', '0');
  await seek(page, 22);
  await expect(root.locator('[data-cell-domain="4"]')).toContainText('⋯ × (4 − 4) × ⋯ = 0');
  await seek(page, 25);
  await expect(root.locator('[data-to-frame] [data-cell-domain] text').last()).toHaveCSS('opacity', '0');
  await seek(page, 28);
  await expect(root.locator('[data-cell-domain="12"]')).toContainText('19,958,400 ≠ 0');
  await seek(page, 32.8);
  await expect(root.locator('[data-distinct-check]')).toContainText('(xᵢ − xⱼ)u = 1');
  await expect(root.locator('[data-given-check]')).toHaveCSS('opacity', '0');
  await seek(page, 37);
  await expect(root.locator('[data-given-check]')).toContainText('x₁,₁ = 5');
  await seek(page, 45);
  await expect(root.locator('[data-constraint-counts]')).toContainText('Hundreds of pair checks');
  await seek(page, 53);
  await expect(root.locator('[data-view="verifier"] [data-board="puzzle"] [data-given]')).toHaveCount(30);
  await expect(root.locator('[data-view="alice"]')).toContainText('private solution');
  await expect(root).not.toContainText(/finite field|characteristic/);
  await expect(current(page).locator('.notes')).toContainText('does not generally have an integer inverse');
});

function during(start: number, end: number, p: number): number {
  return Number((start + .14 + (end - start - .14) * p).toFixed(2));
}

test('every Sudoku round seals a fresh 81-cell board before its challenge and restricted opening', async ({ page }) => {
  await open(page, 2);
  const root = active(page);
  await seek(page, 5);
  await expect(root.locator('[data-audience-only] [data-map-from]')).toHaveCount(9);
  await expect(root.locator('[data-view="verifier"] [data-map-from], [data-commitment]')).toHaveCount(0);
  await seek(page, 9);
  await expect(root.locator('[data-audience-only], [data-map-from]')).toHaveCount(0);
  await seek(page, 12);
  await expect(root.locator('[data-sealed]')).toHaveCount(81);
  await seek(page, 19);
  await expect(root.locator('[data-challenge-option]')).toHaveCount(4);
  await expect(root.locator('[data-opened]')).toHaveCount(0);
  const covered = root.locator('[data-board="committed"]');
  const fresh = new Set<string>();
  const times = checkpoints[2].slice(2, 8);
  for (const [index, round] of rounds.entries()) {
    const start = times[index];
    const end = times[index + 1];
    const sealedAt = during(start, end, .33);
    const challengeAt = during(start, end, .57);
    const openAt = during(start, end, .805);
    await seek(page, sealedAt);
    await expect(root.locator('[data-round-phase]')).toHaveAttribute('data-round-phase', 'sealed');
    await expect(covered).toHaveCount(1);
    await expect(covered).toHaveCSS('opacity', '1');
    await expect(covered.locator('[data-sealed]')).toHaveCount(81);
    await expect(root.locator('[data-challenge-request], [data-opened], [data-map-from], [data-audience-only]')).toHaveCount(0);
    const tokens = await covered.locator('[data-commitment]').evaluateAll((cells) => cells.map((cell) => cell.getAttribute('data-commitment')!));
    expect(tokens).toEqual(Array.from({ length: 81 }, (_, i) => `${round.number}-${i + 1}`));
    for (const token of tokens) {
      expect(fresh.has(token)).toBe(false);
      fresh.add(token);
    }

    await seek(page, challengeAt);
    await expect(root.locator('[data-round-phase]')).toHaveAttribute('data-round-phase', 'challenge');
    await expect(root.locator('[data-challenge-request]')).toHaveCSS('opacity', '1');
    await expect(root.locator('[data-challenge-request]')).toContainText(['First row', 'Fifth column', 'Bottom-left box', 'Original clues', 'Third column'][index]);
    await expect(covered.locator('[data-sealed]')).toHaveCount(81);
    await expect(covered.locator('.digit')).toHaveCount(0);
    expect(await covered.locator('[data-commitment]').evaluateAll((cells) => cells.map((cell) => cell.getAttribute('data-commitment')))).toEqual(tokens);
    const before = await root.innerHTML();

    await seek(page, openAt);
    const expected = [...openings(round)];
    await expect(root.locator('[data-round-phase]')).toHaveAttribute('data-round-phase', 'opening');
    await expect(covered).toHaveCount(1);
    await expect(covered.locator('[data-lifting-seal]').first()).toHaveCSS('opacity', '0');
    await expect(covered.locator('[data-lifting-seal]').last()).toHaveCSS('opacity', '1');
    await expect(covered.locator('[data-sealed] .digit')).toHaveCount(0);
    const opened = () => covered.locator('[data-opened]').evaluateAll((cells) =>
      cells.map((cell) => [Number(cell.getAttribute('data-cell')), Number(cell.querySelector('.digit')!.textContent)]));
    expect(await opened()).toEqual(expected);
    await expect(root.locator('[data-map-from], [data-audience-only]')).toHaveCount(0);
    await seek(page, end);
    expect(await opened()).toEqual(expected);
    expect(await covered.locator('[data-commitment]').evaluateAll((cells) => cells.map((cell) => cell.getAttribute('data-commitment')))).toEqual(tokens);
    if (round.challenge.kind === 'clues') {
      await expect(root.locator('[data-board="puzzle"] [data-given]')).toHaveCount(30);
      await expect(root).toContainText('Equal clues stay equal. Different clues stay different.');
    }
    await seek(page, challengeAt);
    expect(await root.innerHTML()).toBe(before);
    await expect(covered.locator('[data-opened]')).toHaveCount(0);
  }
  expect(fresh.size).toBe(405);
  await seek(page, 68.5);
  await expect(root.locator('[data-repetitions]').first()).not.toHaveCSS('opacity', '0');
  await expect(root.locator('[data-repetitions]').last()).toHaveCSS('opacity', '0');
  await seek(page, 73);
  await expect(root.locator('[data-repetitions] > text').first()).toHaveText('96.43%');
  await expect(root.locator('[data-repetitions="500"] > text').first()).toHaveText('0.000001267%');
  await expect(current(page).locator('.notes')).toContainText('ordered categories on the horizontal axis');
  await expect(current(page).locator('.notes')).toContainText('Knowledge soundness is a separate extraction property');
  await seek(page, 81);
  await expect(root.locator('[data-property]')).toHaveCount(3);
});

test('the counter builds, the proof travels alone and the applications close the loop', async ({ page }) => {
  await open(page, 3);
  const root = active(page);
  await seek(page, 1);
  await expect(root.locator('[data-round-count="20"]')).not.toHaveCSS('opacity', '0');
  await expect(root.locator('[data-round-count="500"], svg > g:has(.bubble-text)').last()).toHaveCSS('opacity', '0');
  await seek(page, 6);
  await expect(root.locator('.bubble-text')).toHaveText('Can’t I just send you one proof?');
  await seek(page, 12);
  await expect(root.locator('[data-view="alice"] [data-private-witness]')).toContainText('Private witness');
  await expect(root.locator('[data-transmitted] > g')).toHaveCSS('opacity', '0');
  await seek(page, 15);
  const proof = root.locator('[data-transmitted] > g');
  await expect(proof).toContainText('π');
  await expect(proof).not.toHaveCSS('opacity', '0');
  await expect(root.locator('[data-view="verifier"] > .valid-text')).toHaveCSS('opacity', '0');
  await seek(page, 19);
  await expect(root.locator('[data-view="verifier"]')).toContainText('Verify(C, x, π) = True');
  await expect(root.locator('[data-view="verifier"] [data-private-witness], [data-transmitted] [data-private-witness]')).toHaveCount(0);
  await seek(page, 30);
  await expect(root.locator('[data-circuit]')).toHaveCount(6);
  await expect(root.locator('[data-proof-framework]')).toHaveText('General-purpose proof system');
  await expect(current(page).locator('.notes')).toContainText('suitable setup, parameters, and proving and verification material');
});

test('absolute-time motion is deterministic across backward seeks, reset and revisits', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  const samples = [[3.1, 10.3, 14.7, 21.7, 28.7], [2.1, 10, 18.3, 25.6, 33, 41.3, 48.6],
    [2.4, 7.1, 9.6, 15.4, 20, 21.2, 23.8, 25.5, 27.7, 29.8, 32.1, 34.1, 38.7, 41.2, 43.9,
      47.9, 50.2, 52.3, 57.2, 59.5, 62.2, 65, 70.8, 76.4], [1.9, 4.3, 9.4, 15.4, 24.1, 28.9]];
  for (const [index, times] of samples.entries()) {
    await open(page, index);
    const start = await active(page).innerHTML();
    const snapshots = [];
    for (const time of times) {
      await seek(page, time);
      await expect(active(page)).toHaveAttribute('data-m6g-frame', /^motion-/);
      snapshots.push(await active(page).innerHTML());
    }
    await seek(page, checkpoints[index].at(-1)!);
    for (let i = times.length - 1; i >= 0; i--) {
      await seek(page, times[i]);
      expect(await active(page).innerHTML(), `${ids[index]} at ${times[i]}s`).toBe(snapshots[i]);
    }
    await page.keyboard.press('r');
    await expect(status(page)).toContainText('Paused');
    expect(await active(page).innerHTML()).toBe(start);
    await page.keyboard.press('ArrowLeft');
    const removed = page.locator(section(ids[index]) + ' .scene-root');
    await expect(removed).toBeEmpty();
    await expect(removed).not.toHaveAttribute('data-m6g-frame');
    await page.keyboard.press('ArrowRight');
    await expect(current(page)).toHaveAttribute('id', ids[index]);
    await expect(status(page)).toContainText('· 0.00 /');
    expect(await active(page).innerHTML()).toBe(start);
  }
  for (const key of ['ArrowLeft', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'ArrowRight']) {
    await page.keyboard.press(key);
  }
  await expect(current(page)).toHaveAttribute('id', ids.at(-1)!);
  await expect(page.locator('.scene-root[data-m6g-frame]')).toHaveCount(1);
  expect(errors).toEqual([]);
});

test('presenter controls, speaker preview and the 61-page print view work offline', async ({ page, context, baseURL }) => {
  const failures: string[] = [];
  const origin = new URL(baseURL!).origin;
  await context.route('**/*', (route) => {
    if (new URL(route.request().url()).origin === origin) return route.continue();
    failures.push(route.request().url());
    return route.abort();
  });
  await context.routeWebSocket(/.*/, (socket) => { failures.push(socket.url()); void socket.close(); });
  context.on('weberror', (error) => failures.push(error.error().message));
  context.on('requestfailed', (request) => failures.push(`${request.url()} (${request.failure()?.errorText})`));
  context.on('response', (response) => { if (response.status() >= 400) failures.push(response.url()); });

  await open(page, 2);
  await active(page).evaluate(fontsReady);
  await page.keyboard.press('+');
  await expect(page.locator('.playback-speed')).toHaveText('1.25×');
  await seek(page, 11.7);
  await page.keyboard.press('Space');
  await expect(status(page)).toContainText('Paused · Commit all 81 cells before the challenge · 12.00');
  await page.keyboard.press('k');
  await expect(active(page)).toHaveAttribute('data-m6g-frame', '60-challenge-options');
  await page.keyboard.press('j');
  await expect(active(page)).toHaveAttribute('data-m6g-frame', '60-sealed-board');
  await seek(page, 80.7);
  await page.keyboard.press('Space');
  await expect(status(page)).toContainText('Ended');
  await expect(current(page)).toHaveAttribute('id', ids[2]);

  const popup = page.waitForEvent('popup');
  await page.keyboard.press('s');
  const speaker = await popup;
  const preview = speaker.frameLocator('#current-slide iframe').locator('.reveal.ready section.present');
  await expect(preview.locator('.scene-root')).toHaveAttribute('data-m6g-frame', '60-private-opening');
  await expect(speaker.getByText(/ordered categories on the horizontal axis/)).toBeVisible();
  await page.bringToFront();
  await page.keyboard.press('ArrowRight');
  await expect(preview.locator('.scene-root')).toHaveAttribute('data-m6g-frame', '61-counter-opening');
  await expect(speaker.getByText(/The witness w stays with Alice/)).toBeVisible();
  await preview.locator('.scene-root').evaluate(fontsReady);
  await speaker.close();

  await page.goto('/talk/m6g/');
  await expect(current(page)).toHaveAttribute('id', '58-six-applications');
  const idsForPrint = ['58-arithmetic-circuits', '59-constraint-view', '61-prove-and-verify'];
  const exactArt = await page.locator(idsForPrint.map((id) => section(id) + ' .talk-sheet').join(', '))
    .evaluateAll((sheets) => sheets.map((sheet) => sheet.outerHTML));
  expect(exactArt).toHaveLength(3);
  await current(page).locator('.talk-sheet').evaluate(fontsReady);
  await page.goto('/talk/?print');
  await expect(page.locator('.print-deck section')).toHaveCount(63);
  await expect(page.locator('.print-deck .m6g-sheet')).toHaveCount(4);
  await expect(page.locator('.print-deck section').nth(60)).toHaveAttribute('id', ids[3]);
  const tryPrint = page.locator([ids[0], ids[1], ids[3]].map((id) => section(id) + ' .talk-sheet').join(', '));
  expect(await tryPrint.evaluateAll((sheets) => sheets.map((sheet) => sheet.outerHTML))).toEqual(exactArt);
  const protocol = page.locator(section(ids[2]));
  await expect(protocol.locator('[data-print-commitments] [data-sealed]')).toHaveCount(81);
  await expect(protocol.locator('[data-print-challenge]')).toContainText('One of 28 equally likely choices');
  await expect(protocol.locator('[data-property]')).toHaveCount(3);
  await expect(protocol.locator('[data-opened], [data-map-from]')).toHaveCount(0);
  await expect(page.locator('.print-deck aside.notes')).toHaveCount(0);
  await page.locator('.print-deck').evaluate(fontsReady);
  const divider = (await protocol.locator('svg > .rule').boundingBox())!;
  const propertyTitle = (await protocol.locator('[data-property] > .handwritten').first().boundingBox())!;
  expect(propertyTitle.y).toBeGreaterThan(divider.y + divider.height);
  expect(failures).toEqual([]);
});
