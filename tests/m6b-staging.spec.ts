import { readFileSync } from 'node:fs';
import { expect, test, type BrowserContext } from '@playwright/test';

const route = '/talk/m6b/';
const ids = [
  '37-shuffled-alphabet', '37-keyspace', '37-brute-force-joke',
  '38-repeated-letters', '38-library-counts', '38-frequency-comparison',
  '39-intercepted-message', '39-letter-counts', '39-word-deductions', '39-plaintext-reveal', '39-same-patterns',
  '40-fixed-substitution', '40-rotating-substitution', '40-machine-assembly', '40-enigma-reveal',
  '41-machine-open', '41-signal-path', '41-five-keypresses', '41-recover-message', '41-matching-settings',
];
const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const ordered = [...alphabet];
const section = (id: string) => `.slides > section[id="${id}"]`;

async function offline(context: BrowserContext, baseURL: string): Promise<string[]> {
  const origin = new URL(baseURL).origin;
  const failures: string[] = [];
  await context.route('**/*', (route) => {
    if (new URL(route.request().url()).origin === origin) return route.continue();
    failures.push(route.request().url());
    return route.abort();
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
  test(`20 staging holds navigate offline and fit at ${width} × ${height}`, async ({ page, context, baseURL }) => {
    const failures = await offline(context, baseURL!);
    await page.setViewportSize({ width, height });
    await page.goto(route);
    await expect(page.locator('.reveal')).toHaveClass(/ready/);
    await page.evaluate(() => document.fonts.ready);
    const present = page.locator('section.present');
    const sections = page.locator('.slides > section');
    expect(await sections.evaluateAll((nodes) => nodes.map((node) => node.id))).toEqual(ids);
    await expect(page.locator('.presenter, .scene-root, .slides input, .slides button')).toHaveCount(0);
    for (const [index, id] of ids.entries()) {
      if (index) await page.keyboard.press('ArrowRight');
      await expect(present).toHaveAttribute('id', id);
      const bounds = await present.locator('.m6b-sheet').evaluate((sheet) => {
        const canvas = sheet.getBoundingClientRect();
        const title = sheet.querySelector('h1')!.getBoundingClientRect();
        const art = sheet.querySelector('svg')!.getBBox();
        return {
          canvas: [canvas.left, canvas.top, canvas.right, canvas.bottom],
          titleSides: [title.left - canvas.left, canvas.right - title.right],
          art: [art.x, art.y, art.x + art.width, art.y + art.height],
          background: getComputedStyle(sheet).backgroundColor,
        };
      });
      expect(Math.min(...bounds.canvas.slice(0, 2)), id).toBeGreaterThanOrEqual(-1);
      expect(bounds.canvas[2], id).toBeLessThanOrEqual(width + 1);
      expect(bounds.canvas[3], id).toBeLessThanOrEqual(height + 1);
      expect(Math.min(...bounds.titleSides), id).toBeGreaterThan(8);
      expect(bounds.art[0], id).toBeGreaterThan(38);
      expect(bounds.art[1], id).toBeGreaterThan(115);
      expect(bounds.art[2], id).toBeLessThan(1566);
      expect(bounds.art[3], id).toBeLessThan(875);
      expect(bounds.background).toBe('rgb(255, 255, 255)');
      await expect(present.locator('aside.notes')).toContainText('Disclose aloud');
    }
    await page.keyboard.press('ArrowLeft');
    await expect(present).toHaveAttribute('id', '41-recover-message');
    await expect(page).toHaveURL(`${baseURL}${route}#/41-recover-message`);
    for (const id of ids) {
      await page.goto(`${route}#/${id}`);
      await expect(present).toHaveAttribute('id', id);
      await expect(page).toHaveURL(`${baseURL}${route}#/${id}`);
    }
    await page.reload();
    await expect(present).toHaveAttribute('id', ids.at(-1)!);
    expect(failures).toEqual([]);
  });
}

test('substitution maps all positions and the two full messages, frequencies and deductions agree', async ({ page }) => {
  await page.goto(route);
  await expect(page.locator('.reveal')).toHaveClass(/ready/);
  const shuffled = page.locator(section('37-shuffled-alphabet'));
  const mapping = await shuffled.locator('[data-strip="ciphertext"] text.glyph').allTextContents();
  expect(mapping.join('')).toBe('QWERTYUIOPASDFGHJKLZXCVBNM');
  expect([...mapping].sort()).toEqual(ordered);
  await expect(shuffled.locator('[data-strip="plaintext"] .glyph')).toHaveText(ordered);
  await expect(shuffled.locator('[data-strip="aligned"] .glyph')).toHaveText(ordered);
  const paths = await shuffled.locator('[data-flying-letter]').evaluateAll((nodes) => nodes.map((node) => {
    const { flyingLetter, from, to } = (node as SVGPathElement).dataset;
    return [flyingLetter, Number(from), Number(to)];
  }));
  expect(paths).toEqual(['Q', 'W', 'E'].map((letter) => [letter, alphabet.indexOf(letter), mapping.indexOf(letter)]));
  const factorial = Array.from({ length: 26 }, (_, i) => BigInt(i + 1)).reduce((a, b) => a * b, 1n);
  await expect(page.locator(section('37-keyspace'))).toContainText(factorial.toLocaleString('en-US'));
  await expect(page.locator(section('37-keyspace'))).toContainText('25 nontrivial shifts');

  const brief = readFileSync('docs/m6-creative-checkpoint.md', 'utf8').split('### 39 - Frequency Analysis')[1].split('### 40')[0];
  const [, approvedPlain, , approvedCipher] = brief.split('```');
  const encrypted = page.locator(section('39-intercepted-message')).locator('.message-line');
  const solved = page.locator(section('39-plaintext-reveal')).locator('.message-line');
  const clear = approvedPlain.trim().split('\n');
  const expected = approvedCipher.trim().split('\n');
  await expect(solved).toHaveText(clear);
  await expect(encrypted).toHaveText(expected);
  const map = new Map(ordered.map((letter, index) => [letter, mapping[index]]));
  expect(clear.map((line) => Array.from(line, (letter) => map.get(letter) ?? letter).join(''))).toEqual(expected);
  expect(clear.join(' ').match(/[A-Z]+/g)).toHaveLength(44);
  expect(clear.join('').match(/[A-Z]/g)).toHaveLength(173);

  const counts = Object.fromEntries(ordered.map((letter) => [letter, 0]));
  for (const letter of expected.join('').match(/[A-Z]/g)!) counts[letter]++;
  expect(await page.locator('[data-count-letter]').evaluateAll((nodes) => Object.fromEntries(nodes.map((node) => {
    const count = node as SVGGElement;
    return [count.dataset.countLetter, Number(count.dataset.count)];
  })))).toEqual(counts);
  const repeated = page.locator(section('38-repeated-letters'));
  await expect(repeated.locator('.message-line')).toHaveText(expected);
  await expect(repeated.locator('[data-highlight="T"]')).toHaveCount(42);
  await expect(repeated.locator('[data-highlight="Z"]')).toHaveCount(35);
  const profile = page.locator(section('38-frequency-comparison')).locator('[data-profile="ciphertext"] [data-symbol]');
  const rounded = await profile.evaluateAll((nodes) => nodes.map((node) => {
    const { symbol, value } = (node as SVGGElement).dataset;
    return [symbol!, Number(value)] as const;
  }));
  expect(rounded).toEqual(['T', 'Z', 'I', 'L', 'Q', 'K'].map((letter) => [letter, +(100 * counts[letter] / 173).toFixed(2)]));
  const cipherTop = ['T', 'Z', 'I', 'L', 'Q', 'K'];
  const samePatterns = page.locator(section('39-same-patterns')).locator('[data-profile="comparison"] [data-symbol]');
  expect(await samePatterns.evaluateAll((nodes) => nodes.map((node) => {
    const { symbol, value } = (node as SVGGElement).dataset;
    return [symbol, Number(value)];
  }))).toEqual(cipherTop.map((letter) => [ordered[mapping.indexOf(letter)], counts[letter]]));
  const deductions = page.locator(section('39-word-deductions')).locator('[data-deduction]');
  await expect(deductions.locator('.code')).toHaveText([
    'ZIT', 'T_E', 'THE', 'ZIT STZZTK', 'THE _ETTE_', 'THE LETTER', 'DTTZ DT', '_EET _E', 'MEET ME',
  ]);
});

test('historical wirings independently reproduce the staged trace and all five Enigma outputs and inverse outputs', async ({ page }) => {
  // Enigma I and reflector B measured wirings. Positions are external A–Z contacts.
  // https://www.cryptomuseum.com/crypto/enigma/wiring.htm
  const rotors = ['EKMFLGDQVZNTOWYHXUSPAIBRCJ', 'AJDKSIRUXBLHWTMCQGZNPYFVOE', 'BDFHJLCPRTXVZNYEIWGAKMUSQO'];
  const reflector = 'YRUHQSLDPXNGOKMIEBFZCWVJAT';
  function trace(letter: string, step: number): string[] {
    const mod = (value: number) => (value + 26) % 26;
    const right = rotors[2];
    const middle = rotors[1];
    const left = rotors[0];
    const intoMiddle = mod(alphabet.indexOf(right[mod(alphabet.indexOf(letter) + step)]) - step);
    const intoLeft = middle[intoMiddle];
    const intoReflector = left[alphabet.indexOf(intoLeft)];
    const fromReflector = reflector[alphabet.indexOf(intoReflector)];
    const intoMiddleInverse = alphabet[left.indexOf(fromReflector)];
    const intoRightInverse = alphabet[middle.indexOf(intoMiddleInverse)];
    const lamp = alphabet[mod(right.indexOf(alphabet[mod(alphabet.indexOf(intoRightInverse) + step)]) - step)];
    return [letter, alphabet[intoMiddle], intoLeft, intoReflector, fromReflector, intoMiddleInverse, intoRightInverse, lamp];
  }

  await page.goto(route);
  await expect(page.locator('.reveal')).toHaveClass(/ready/);
  const five = Array.from('AAAAA', (letter, i) => trace(letter, i + 1).at(-1)!).join('');
  expect(five).toBe('BDZGO');
  expect(Array.from(five, (letter, i) => trace(letter, i + 1).at(-1)).join('')).toBe('AAAAA');
  const contacts = trace('A', 1);
  await expect(page.locator('[data-contact] .contact')).toHaveText([
    contacts[3], contacts[4], contacts[2], contacts[5], contacts[1], contacts[6],
    contacts[0], contacts[7], contacts[0], contacts[7], contacts[0], contacts[7],
  ]);
  const signal = page.locator(section('41-signal-path'));
  const plugboard = signal.locator('[data-component="Plugboard"]');
  await expect(plugboard.locator('text')).toHaveText(['Plugboard']);
  await expect(plugboard.locator('.signal-component')).toHaveCount(1);
  await expect(signal.locator('aside.notes')).toContainText('no plugboard cables');
  await expect(page.locator(section('41-five-keypresses')).locator('svg.art > .small'))
    .toHaveText('I · II · III / Reflector B / Rings AAA');
  const press = page.locator('[data-press]');
  await expect(press.locator('.strong')).toHaveText(Array.from(five, (lamp, i) => ['A', 'AA' + alphabet[i + 1], lamp]).flat());
  await expect(page.locator(section('41-recover-message'))).toContainText('Reset to AAA first');
  await expect(page.locator(section('41-recover-message'))).toContainText('Bob recovers AAAAA');
  await expect(page.locator('[data-setting] .label')).toHaveText(['Rotors · left to right', 'Reflector', 'Starting windows', 'Ring settings']);
  await expect(page.locator('[data-setting] .code')).toHaveText([
    'I II III', 'I II III', '=', 'B', 'B', '=', 'AAA', 'AAA', '=', 'AAA', 'AAA', '=',
  ]);
  for (const id of ['40-enigma-reveal', '41-machine-open']) {
    for (const kind of ['key', 'lamp', 'plug']) {
      const letters = await page.locator(section(id)).locator(`[data-${kind}]`).evaluateAll((nodes, part) =>
        nodes.map((node) => node.getAttribute(`data-${part}`)).sort(), kind);
      expect(letters).toEqual(ordered);
    }
  }
  await expect(page.locator(section('40-fixed-substitution')).locator('[data-letter-row="output"] text')).toHaveText([...'TTTTT']);
  const toy = page.locator(section('40-rotating-substitution'));
  await expect(toy.locator('[data-letter-row="output"] text')).toHaveText([...'TXKRB']);
  await expect(toy.locator('.art')).not.toContainText('not Enigma ciphertext');
  await expect(toy.locator('aside.notes')).toContainText('T X K R B is not actual Enigma output');
});

test('speaker notes and the 61-slide production, print, diagnostics and earlier staging routes remain available', async ({ page, context, baseURL }) => {
  const failures = await offline(context, baseURL!);
  const current = page.locator('section.present');
  await page.goto(`${route}#/41-signal-path`);
  await expect(page.locator('.reveal.ready section.present')).toHaveAttribute('id', '41-signal-path');
  const popup = page.waitForEvent('popup');
  await page.keyboard.press('s');
  const speaker = await popup;
  await expect(speaker.getByText(/The reflector returns S/)).toBeVisible();
  await speaker.close();
  await page.goto('/talk/#/36-caesar-cipher');
  await expect(current).toHaveAttribute('id', '36-caesar-cipher');
  await expect(page.locator('.slides > section')).toHaveCount(63);
  await page.goto('/talk/?print');
  await expect(page.locator('.print-deck .talk-sheet')).toHaveCount(63);
  for (const path of ['/', '/review/', '/library/', '/engine/']) {
    const response = await page.goto(path);
    expect(response?.ok(), path).toBe(true);
    await expect(page.locator('main'), path).toBeVisible();
  }
  for (const archive of ['staging', 'm5a', 'm5b', 'm5c', 'm5d', 'm5e', 'm5f', 'm5g', 'm5h', 'm6a']) {
    await page.goto(`/talk/${archive}/`);
    await expect(page.locator('.reveal'), archive).toHaveClass(/ready/);
    await expect(current.locator('.talk-sheet'), archive).toBeVisible();
  }
  expect(failures).toEqual([]);
});
