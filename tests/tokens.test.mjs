import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
const parse = (block) =>
  Object.fromEntries(
    [...block.matchAll(/--([\w-]+)\s*:\s*(#(?:[\da-f]{6}|[\da-f]{3}))(?=\s*;)/gi)].map(
      ([, k, v]) => [k, v],
    ),
  );
const light = parse(css.match(/\.sg-theme\s*\{([^}]+)\}/)[1]);
const dark = parse(
  css.match(/\.sg-theme\[data-appearance\s*=\s*['"]?dark['"]?\]\s*\{([^}]+)\}/)[1],
);
const systemDark = parse(
  css.match(
    /@media \(prefers-color-scheme: dark\)\s*\{\s*\.sg-theme\[data-appearance='system'\]\s*\{([^}]+)\}/,
  )[1],
);
const print = parse(css.match(/@media print\s*\{[^{}]+\{([^}]+)\}/)[1]);
function luminance(hex) {
  const raw = hex.slice(1);
  const full = raw.length === 3 ? [...raw].map((c) => c + c).join('') : raw;
  return full
    .match(/../g)
    .map((v) => parseInt(v, 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
}
function contrast(a, b) {
  const values = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (values[0] + 0.05) / (values[1] + 0.05);
}
for (const [mode, palette] of Object.entries({ light, dark, systemDark, print })) {
  test(`${mode}: text, links and control contrast`, () => {
    for (const bg of ['canvas', 'surface']) {
      for (const fg of ['ink', 'muted', 'ai', 'engineer', 'dev', 'caution'])
        assert.ok(contrast(palette[fg], palette[bg]) >= 4.5, `${fg} on ${bg}`);
      assert.ok(contrast(palette.ink, palette[bg]) >= 7, `primary text on ${bg}`);
      assert.ok(contrast(palette.control, palette[bg]) >= 3);
    }
    for (const accent of ['ai', 'engineer', 'dev'])
      assert.ok(contrast(palette['on-accent'], palette[accent]) >= 4.5);
  });
}
test('system dark and print palettes retain the selected semantic colours', () => {
  assert.deepEqual(systemDark, dark);
  assert.deepEqual(print, { ...light, canvas: '#fff', surface: '#fff' });
});
