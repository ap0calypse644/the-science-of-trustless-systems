import { expect, test, type BrowserContext, type Page } from '@playwright/test';
import { accounts, audit, transfer } from '../src/talk/m7/fixtures';

const route = '/talk/m7/';
const holds = ['62-decentralized-settlement', '62-glass-house-ledger', '62-encrypted-transfer',
  '62-transfer-validity', '62-threshold-audit', '62-confidential-transfers', '63-closing'] as const;
const current = (page: Page) => page.locator('.reveal.ready section.present');
const hold = (page: Page, id: typeof holds[number]) => page.locator(`.slides > section[id="${id}"]`);

async function offline(context: BrowserContext, baseURL: string): Promise<string[]> {
  const origin = new URL(baseURL).origin;
  const failures: string[] = [];
  await context.route('**/*', (route) => {
    if (new URL(route.request().url()).origin === origin) return route.continue();
    failures.push(route.request().url());
    return route.abort();
  });
  await context.routeWebSocket(/.*/, (socket) => { failures.push(socket.url()); void socket.close(); });
  context.on('weberror', (error) => failures.push(error.error().message));
  context.on('requestfailed', (request) => failures.push(`${request.url()} (${request.failure()?.errorText})`));
  context.on('response', (res) => { if (res.status() >= 400) failures.push(res.url()); });
  return failures;
}

async function loadedFonts(element: Element): Promise<void> {
  element.getBoundingClientRect();
  await element.ownerDocument.fonts.ready;
}

for (const [width, height] of [[1920, 1080], [1280, 720], [1024, 768]]) {
  test(`all seven M7 holds fit and navigate offline at ${width} × ${height}`, async ({ page, context, baseURL }) => {
    const failures = await offline(context, baseURL!);
    await page.setViewportSize({ width, height });
    await page.goto(route);
    await expect(current(page)).toHaveAttribute('id', holds[0]);
    expect(await page.locator('.slides > section').evaluateAll((nodes) => nodes.map((node) => node.id))).toEqual(holds);
    await expect(page.locator('.scene-root, .presenter, .slides input, .slides button, .slides image')).toHaveCount(0);
    for (const [index, id] of holds.entries()) {
      if (index) await page.keyboard.press('ArrowRight');
      await expect(current(page)).toHaveAttribute('id', id);
      const bounds = await current(page).locator('.talk-sheet').evaluate(async (sheet) => {
        await document.fonts.ready;
        const canvas = sheet.getBoundingClientRect();
        const art = sheet.querySelector('svg')!.getBBox();
        const heading = sheet.querySelector('h1')?.getBoundingClientRect();
        return {
          canvas: [canvas.left, canvas.top, canvas.right, canvas.bottom],
          art: [art.x, art.y, art.x + art.width, art.y + art.height],
          heading: heading ? 900 * (heading.bottom - canvas.top) / canvas.height : 0,
          paper: getComputedStyle(sheet).backgroundColor,
        };
      });
      expect(Math.min(bounds.canvas[0], bounds.canvas[1]), id).toBeGreaterThanOrEqual(-1);
      expect(bounds.canvas[2], id).toBeLessThanOrEqual(width + 1);
      expect(bounds.canvas[3], id).toBeLessThanOrEqual(height + 1);
      expect(bounds.art[0], id).toBeGreaterThan(32);
      expect(bounds.art[1], id).toBeGreaterThan(bounds.heading + 10);
      expect(bounds.art[2], id).toBeLessThan(1568);
      expect(bounds.art[3], id).toBeLessThan(876);
      expect(bounds.paper).toBe('rgb(255, 255, 255)');
      if (id.startsWith('62-')) await expect(current(page).locator('.notes')).toContainText('Say aloud that this is a symbolic case study');
    }
    await page.keyboard.press('ArrowRight');
    await expect(current(page)).toHaveAttribute('id', '63-closing');
    await page.keyboard.press('ArrowLeft');
    await expect(current(page)).toHaveAttribute('id', '62-confidential-transfers');
    await expect(page).toHaveURL(`${baseURL}${route}#/62-confidential-transfers`);
    for (const id of holds) {
      await page.goto(`${route}#/${id}`);
      await expect(current(page)).toHaveAttribute('id', id);
    }
    await current(page).locator('.talk-sheet').evaluate(loadedFonts);
    await page.reload();
    await expect(current(page)).toHaveAttribute('id', '63-closing');
    await current(page).locator('.talk-sheet').evaluate(loadedFonts);
    const fonts = await page.evaluate(() => [...document.fonts].filter(({status}) => status === 'loaded').map(({family}) => family));
    expect(fonts).toEqual(expect.arrayContaining(['Kalam', 'Patrick Hand']));
    expect(failures).toEqual([]);
  });
}

test('the public ledger and encrypted update share consistent balances without exposing sample values to the network', async ({ page }) => {
  await page.goto(`${route}#/62-glass-house-ledger`);
  await expect(current(page)).toHaveAttribute('id', '62-glass-house-ledger');
  const settlement = hold(page, '62-decentralized-settlement');
  await expect(settlement.locator('[data-central-institution]')).toHaveCount(1);
  await expect(settlement.locator('[data-settlement-network]')).toHaveCount(1);
  await expect(settlement.locator('.art')).toContainText('Ethereum network');
  await expect(settlement.locator('.notes')).toContainText('A token or issuer on that network can retain centralized control');
  expect(accounts.map(({ name, balance }) => [name, balance])).toEqual([['Alice',5000],['Bob',3000],['Charlie',8000]]);
  await expect(current(page).locator('[data-glass-house-ledger] [data-public-balance] > .right')).toHaveText(['5,000','3,000','8,000']);

  const encrypted = hold(page, '62-encrypted-transfer');
  const privateRows = encrypted.locator('[data-illustrative-plaintext]');
  await expect(privateRows).toContainText('Alice pays Bob 1,200 units');
  await expect(privateRows.locator('[data-audience-balance] > .small')).toHaveText([
    '5,000 − 1,200 = 3,800', '3,000 + 1,200 = 4,200', '8,000 stays the same',
  ]);
  expect(transfer.from.balance).toBeGreaterThanOrEqual(transfer.amount);
  const after = [transfer.from.balance - transfer.amount, transfer.to.balance + transfer.amount, accounts[2].balance];
  expect(after.reduce((sum, balance) => sum + balance, 0)).toBe(accounts.reduce((sum, account) => sum + account.balance, 0));
  const network = encrypted.locator('[data-view="network"]');
  const row = (name: string) => network.locator(`[data-encrypted-account="${name}"] [data-cipher] > text`);
  await expect(row('Alice')).toHaveText(['C₁', 'Enc(−a)', 'C₁′']);
  await expect(row('Bob')).toHaveText(['C₂', 'Enc(a)', 'C₂′']);
  await expect(row('Charlie')).toHaveText(['C₃', 'C₃']);
  await expect(network).not.toContainText(/5,000|3,000|8,000|1,200|3,800|4,200/);
  await expect(network.locator('[data-illustrative-plaintext]')).toHaveCount(0);
  await expect(encrypted.locator('.notes')).toContainText('require compatible keys');
  await expect(encrypted.locator('.notes')).toContainText('Additive homomorphic encryption suffices');
  await expect(encrypted.locator('.notes')).toContainText('metadata can still be visible');
});

test('the validity proof binds the encrypted update and only the proof crosses to the network', async ({ page }) => {
  await page.goto(`${route}#/62-transfer-validity`);
  await expect(current(page)).toHaveAttribute('id', '62-transfer-validity');
  const art = current(page).locator('.art');
  await expect(art.locator('[data-public-inputs]')).toContainText('C₁, C₂ → C₁′, C₂′ · transfer context');
  const witness = art.locator('[data-view="alice"] [data-private-witness]');
  await expect(witness.locator('text')).toHaveText(['Private balance and amount','Balance ≥ amount','Valid encrypted update','Authorized debit']);
  await expect(art.locator('[data-proof-transmitted] .record-mark')).toHaveText('π');
  await expect(art.locator('[data-view="network"]')).toContainText('Network verifies proof');
  await expect(art.locator('[data-view="network"] [data-private-witness], [data-proof-transmitted] [data-private-witness]')).toHaveCount(0);
  await expect(art.locator('[data-view="network"]')).not.toContainText(/5,000|1,200|Balance ≥ amount/);
  await expect(current(page).locator('.notes')).toContainText('does not compare the ordering of ciphertexts directly');
  await expect(current(page).locator('.notes')).toContainText('range checks prevent wraparound');
});

test('the illustrative threshold opens one authorized record and the four layers recap the case study', async ({ page }) => {
  await page.goto(`${route}#/62-threshold-audit`);
  await expect(current(page)).toHaveAttribute('id', '62-threshold-audit');
  const art = current(page).locator('.art');
  await expect(art.locator('[data-audit-policy]')).toContainText('Approved audit request under policy');
  const threshold = art.locator('[data-threshold="3-of-5"]');
  await expect(threshold).toContainText('3 of 5 key-share holders · illustrative');
  await expect(threshold.locator('[data-key-share]')).toHaveCount(audit.holders);
  await expect(threshold.locator('[data-participates="true"]')).toHaveCount(audit.required);
  expect(await threshold.locator('[data-participates="true"]').evaluateAll((nodes) =>
    nodes.map((node) => Number(node.getAttribute('data-key-share'))))).toEqual(audit.participants);
  await expect(threshold.locator('[data-participates="false"] .m7-flow')).toHaveCount(0);
  await expect(art.locator('[data-encrypted-record="R"]')).toHaveCount(1);
  await expect(art.locator('[data-authorized-record="R"]')).toContainText('Selected record only For authorized audit');
  await expect(current(page).locator('.notes')).toContainText('no single holder can decrypt alone');
  await expect(current(page).locator('.notes')).toContainText('without reconstructing a full key');
  await expect(current(page).locator('.notes')).toContainText('A threshold of holders can collude');
  await expect(current(page).locator('.notes')).toContainText('authorization policy governs when holders should cooperate');

  await page.keyboard.press('ArrowRight');
  await expect(current(page)).toHaveAttribute('id', '62-confidential-transfers');
  await expect(current(page).locator('h1')).toHaveText('Confidential Transfers');
  await expect(current(page).locator('.art > .handwritten')).toHaveText('Four ideas. One system.');
  await expect(current(page).locator('[data-layer] > .left')).toHaveText([
    'Blockchain','Decentralized settlement', 'Homomorphic Encryption','Confidential balances and computation',
    'Zero-Knowledge Proofs','Verifiable validity', 'MPC','Threshold-controlled auditability',
  ]);
});

test('the closing is exactly three centered Kalam lines', async ({ page }) => {
  await page.goto(`${route}#/63-closing`);
  await expect(current(page)).toHaveAttribute('id', '63-closing');
  const art = current(page).locator('.art');
  await expect(art.locator('text')).toHaveText([
    'Agree without a central authority.',
    'Compute without revealing.',
    'Verify without knowing.',
  ]);
  await expect(art.locator('path, line, rect, g, circle, image')).toHaveCount(0);
  await expect(current(page).locator('h1')).toHaveCount(0);
  await expect(art.locator('text').first()).toHaveCSS('font-size', '80px');
  await expect(art.locator('text').first()).toHaveCSS('font-family', /^Kalam/);
  await expect(art.locator('text').first()).toHaveCSS('text-anchor', 'middle');
  await expect(current(page).locator('.notes')).toContainText('continue with verbal AMA');
  for (const slide of await page.locator('.m7-sheet').all()) {
    await expect(slide).not.toContainText(/Fairblock|thank you|power of cryptography/i);
  }
});

test('notes, production, print, earlier archives and diagnostics stay available offline', async ({ page, context, baseURL }) => {
  const failures = await offline(context, baseURL!);
  await page.goto(`${route}#/62-transfer-validity`);
  await expect(current(page)).toHaveAttribute('id', '62-transfer-validity');
  await current(page).locator('.talk-sheet').evaluate(loadedFonts);
  const popup = page.waitForEvent('popup');
  await page.keyboard.press('s');
  const speaker = await popup;
  const preview = speaker.frameLocator('#current-slide iframe').locator('.reveal.ready section.present');
  await expect(preview).toHaveAttribute('id', '62-transfer-validity');
  await expect(speaker.getByText(/Recall slide 61’s Prove\/Verify paths/)).toBeVisible();
  await page.bringToFront();
  await page.keyboard.press('ArrowRight');
  await expect(preview).toHaveAttribute('id', '62-threshold-audit');
  await expect(speaker.getByText(/Recall threshold secret sharing and MPC/)).toBeVisible();
  for (const pane of ['#current-slide', '#upcoming-slide']) {
    await speaker.frameLocator(pane + ' iframe').locator('.reveal.ready section.present .talk-sheet').evaluate(loadedFonts);
  }
  await speaker.close();

  await page.goto('/talk/#/61-from-sudoku-to-anything');
  await expect(current(page)).toHaveAttribute('id', '61-from-sudoku-to-anything');
  await expect(page.locator('.slides > section')).toHaveCount(63);
  await page.keyboard.press('k');
  await expect(current(page).locator('.scene-root')).toHaveAttribute('data-m6g-frame', '61-one-proof');
  await page.keyboard.press('ArrowRight');
  await expect(current(page)).toHaveAttribute('id', '62-confidential-transfers');
  await expect(current(page).locator('.scene-root')).toHaveAttribute('data-m7-frame', '62-decentralized-settlement');
  await current(page).locator('.scene-root').evaluate(loadedFonts);
  await page.goto('/talk/?print');
  await expect(page.locator('.print-deck .slides > section')).toHaveCount(63);
  await expect(page.locator('.print-deck section').nth(60)).toHaveAttribute('id', '61-from-sudoku-to-anything');
  await page.locator('.print-deck').evaluate(loadedFonts);
  const paths = ['/', '/review/', '/library/', '/engine/', ...[
    'staging','m5a','m5b','m5c','m5d','m5e','m5f','m5g','m5h','m6a','m6b','m6c','m6d','m6e','m6f','m6g',
  ].map((slice) => `/talk/${slice}/`)];
  for (const path of paths) {
    expect((await page.goto(path))?.ok(), path).toBe(true);
    if (path.startsWith('/talk/')) await expect(current(page)).toBeVisible();
    await page.locator('main').evaluate(loadedFonts);
  }
  expect(failures).toEqual([]);
});
