import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';

const manifest = JSON.parse(readFileSync('package.json', 'utf8'));
const archive = resolve('artifacts', `stevegoode-design-system-${manifest.version}.tgz`);
const entries = execFileSync('tar', ['-tf', archive], { encoding: 'utf8' }).trim().split(/\r?\n/);
const allowed = [
  'package/package.json',
  'package/README.md',
  'package/DESIGN.md',
  'package/dist/index.js',
  'package/dist/index.d.ts',
  'package/dist/components.js',
  'package/dist/components.d.ts',
  'package/dist/styles.css',
];
assert.deepEqual(
  entries.sort(),
  allowed.sort(),
  'Archive must contain only the public package surface',
);

const consumer = mkdtempSync(resolve('artifacts', 'consumer-'));
writeFileSync(
  join(consumer, 'package.json'),
  JSON.stringify({ name: 'package-consumer', private: true, type: 'module' }),
);
const installed = join(consumer, 'node_modules', '@stevegoode', 'design-system');
mkdirSync(installed, { recursive: true });
execFileSync('tar', ['-xf', archive, '-C', installed, '--strip-components=1']);

execFileSync(
  process.execPath,
  [
    '--input-type=module',
    '-e',
    String.raw`
  import assert from 'node:assert/strict';
  import { readFileSync } from 'node:fs';
  import { resolve } from 'node:path';
  import { fileURLToPath } from 'node:url';
  import { createElement } from 'react';
  import { renderToStaticMarkup } from 'react-dom/server';
  import { Theme, Button, KnowledgeHome } from '@stevegoode/design-system';
  const installed = resolve('node_modules/@stevegoode/design-system');
  assert.equal(fileURLToPath(import.meta.resolve('@stevegoode/design-system')), resolve(installed, 'dist/index.js'));
  assert.equal(fileURLToPath(import.meta.resolve('@stevegoode/design-system/styles.css')), resolve(installed, 'dist/styles.css'));
  const html = renderToStaticMarkup(createElement(Theme, { domain: 'engineer' }, createElement(Button, null, 'Hello')));
  assert.match(html, /data-domain="engineer"/);
  assert.match(html, /<button[^>]*>Hello<\/button>/);
  const home = renderToStaticMarkup(createElement(KnowledgeHome, {
    eyebrow: 'Example', title: 'Purpose', introduction: 'Introduction', author: 'Author',
    featured: { category: 'Perspective', title: 'Perspective', summary: 'Summary', href: '/article/' },
    topics: [{ title: 'Active topic', summary: 'Summary', href: '/topic/' }, { title: 'Future topic', summary: 'Summary' }],
    contributions: [{ category: 'Guide', title: 'Guide', summary: 'Summary', href: '/guide/' }],
    children: createElement('p', null, 'About'),
  }));
  assert.match(home, /<h1>Purpose<\/h1>/);
  assert.match(home, /href="\/article\/"/);
  assert.match(home, /href="\/topic\/"/);
  assert.match(home, /Future topic.*Planned/);
  assert.match(home, /href="\/guide\/"/);
  assert.match(readFileSync(new URL(import.meta.resolve('@stevegoode/design-system/styles.css')), 'utf8'), /\.sg-theme/);
`,
  ],
  { cwd: consumer, stdio: 'inherit' },
);

const types = join(consumer, 'consumer.mts');
writeFileSync(
  types,
  `import { type Domain, Button } from '@stevegoode/design-system';\nconst domain: Domain = 'ai';\nexport { Button, domain };\n`,
);
execFileSync(
  process.execPath,
  [
    resolve('node_modules/typescript/bin/tsc'),
    '--noEmit',
    '--strict',
    '--skipLibCheck',
    '--module',
    'NodeNext',
    types,
  ],
  { stdio: 'inherit' },
);
process.stdout.write(
  `Verified package ${manifest.version}: archive contents, external consumer rendering, CSS export and TypeScript declarations.\n`,
);
