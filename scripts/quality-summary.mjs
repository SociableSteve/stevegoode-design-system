import { readFileSync } from 'node:fs';

const coverage = JSON.parse(readFileSync('coverage/coverage-summary.json', 'utf8')).total;
const metrics = ['lines', 'functions', 'statements', 'branches'];
const rows = metrics.map((metric) => {
  const value = coverage[metric];
  return `| ${metric} | ${value.pct}% | ${value.covered}/${value.total} | 90% |`;
});

process.stdout.write(
  [
    '## Design system coverage',
    '',
    '| Metric | Coverage | Covered / total | Minimum |',
    '| --- | ---: | ---: | ---: |',
    ...rows,
    '',
    'Coverage is for the component source, excluding stories and configuration. ' +
      'Accessibility checks and browser interaction results are reported separately.',
    '',
  ].join('\n'),
);
