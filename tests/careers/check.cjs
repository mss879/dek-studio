const { readFileSync } = require('node:fs');
const assert = require('node:assert/strict');

const ids = ['C01', 'C02', 'C03', 'C04', 'C05', 'C06', 'C07', 'C08'];
const read = (file) => readFileSync(file, 'utf8');
const results = read(process.argv[2])
  .split('\n')
  .filter((line) => line.startsWith('PASS '));
for (const file of ['docs/REQUIREMENTS.md', 'docs/TEST_MATRIX.md']) {
  const rows = read(file)
    .split('\n')
    .filter((row) => /^\| C\d+ /.test(row));
  assert.deepEqual(
    rows.map((row) => row.split(' ')[1]),
    ids,
    file + ' scope changed or missing',
  );
  for (const row of rows) {
    const id = row.split(' ')[1];
    assert(
      results.some((r) => r.split(' ').includes(id)),
      'Missing test result for ' + id,
    );
    if (file.endsWith('MATRIX.md')) {
      const columns = row
        .split('|')
        .slice(1, -1)
        .map((c) => c.trim());
      assert.equal(columns.length, 5);
      assert.equal(columns[4], 'VERIFIED', id);
      assert(
        columns.slice(1, 4).every((c) => c.length > 8),
        'Missing evidence for ' + id,
      );
    }
  }
}
for (const evidence of [
  'repeat migration',
  'desktop listing',
  'mobile navigation',
  'byte match',
  'simultaneous submissions',
  'axe violations',
  'production build',
]) {
  assert(
    results.some((line) => line.includes(evidence)),
    'Missing check ' + evidence,
  );
}
assert(!/\b(FAILED|SKIPPED|BLOCKED|UNTESTED|UNSUPPORTED)\b/i.test(read(process.argv[2])));
console.log('PASS 8/8 local Careers acceptance checks');
