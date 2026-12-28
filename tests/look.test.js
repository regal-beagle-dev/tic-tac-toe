import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const sheet = readFileSync(new URL('../site/style.css', import.meta.url), 'utf8');

// The colors a rule sets, by name, from the first rule in the sheet with this selector.
function colorsOf(selector) {
  const from = sheet.indexOf(`${selector} {`);
  assert.notEqual(from, -1, `the sheet has no rule for ${selector}`);
  const body = sheet.slice(from, sheet.indexOf('}', from));
  return Object.fromEntries([...body.matchAll(/(--[a-z-]+|color-scheme):\s*([^;]+);/g)].map(([, name, value]) => [name, value]));
}

test('the page is light unless the device or the arcade says dark', () => {
  assert.equal(colorsOf(':root')['color-scheme'], 'light');
  assert.match(sheet, /@media \(prefers-color-scheme: dark\) \{\s*:root:not\(\[data-look="light"\]\) \{/);
});

test('dark is the same whether the device chose it or the arcade’s switch did', () => {
  const byDevice = colorsOf(':root:not([data-look="light"])');
  const bySwitch = colorsOf(':root[data-look="dark"]');

  assert.equal(byDevice['color-scheme'], 'dark');
  assert.deepEqual(byDevice, bySwitch);
});

test('light and dark set the same things', () => {
  assert.deepEqual(
    Object.keys(colorsOf(':root')).sort(),
    Object.keys(colorsOf(':root[data-look="dark"]')).sort(),
  );
});
