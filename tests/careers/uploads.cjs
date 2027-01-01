// Synthetic, direct HTTP tests. Runs after browser.cjs against its isolated database.
const { execFileSync } = require('node:child_process');
const assert = require('node:assert/strict');
const { PDFDocument } = require('pdf-lib');
const qa = process.env.QA;
assert(qa && qa === process.env.PGHOST && /\/dek-careers\.[\w]+$/.test(qa));
const sql = (query) =>
  execFileSync('psql', ['-XAtq', '-v', 'ON_ERROR_STOP=1', '-c', query], { encoding: 'utf8' }).trim();
assert.equal(sql("select current_setting('data_directory')"), qa + '/db');
const host = 'http://127.0.0.1:56271';
const url = host + '/functions/v1/apply-vacancy';
const id = sql("select id from vacancies where status='published' limit 1");
async function main() {
  assert.match(id, /^[a-f0-9-]{36}$/);
  const doc = await PDFDocument.create();
  doc.addPage().drawText('Synthetic CV for request tests');
  const pdf = Buffer.from(await doc.save());
  const file = new File([pdf], 'test.pdf', { type: 'application/pdf' });
  const call = async (updates = {}) => {
    const form = new FormData();
    for (const [k, v] of Object.entries({
      vacancy_id: id,
      full_name: 'Sample Candidate',
      email: 'candidate@example.org',
      phone: '+94 112233445',
      consent: 'yes',
      cv: file,
      ...updates,
    }))
      form.append(k, v);
    const response = await fetch(url, { method: 'POST', body: form });
    const data = await response.json();
    assert.deepEqual(Object.keys(data), ['message']);
    return [response.status, data.message];
  };
  assert.equal((await fetch(url)).status, 405);
  // Another website may not use the form endpoint from a visitor's browser.
  for (const origin of ['https://evil.example', 'https://www.dek-studio.com.evil.example', 'null']) {
    for (const method of ['OPTIONS', 'POST']) {
      const r = await fetch(url, { method, headers: { Origin: origin } });
      assert.equal(r.headers.get('access-control-allow-origin'), null, origin);
      if (method === 'POST') assert.equal(r.status, 403, origin);
    }
  }
  const own = await fetch(url, { method: 'OPTIONS', headers: { Origin: 'https://www.dek-studio.com' } });
  assert.equal(own.headers.get('access-control-allow-origin'), 'https://www.dek-studio.com');
  for (const values of [
    { email: 'invalid' },
    { phone: '123' },
    { full_name: '  ' },
    { consent: '' },
    { website: 'spam' },
    { cv: '' },
    { vacancy_id: 'invalid' },
    { cover_note: 'x'.repeat(3001) },
  ]) {
    assert.deepEqual(await call(values), [400, 'invalid']);
  }
  for (const [contents, name, mime] of [
    [pdf, 'text.txt', 'application/pdf'],
    [pdf, 'test.pdf', 'text/plain'],
    [Buffer.from('fake'), 'test.pdf', 'application/pdf'],
    [pdf.subarray(0, 100), 'test.pdf', 'application/pdf'],
    [Buffer.alloc(5 * 1024 * 1024 + 1), 'test.pdf', 'application/pdf'],
  ]) {
    assert.deepEqual(await call({ cv: new File([contents], name, { type: mime }) }), [400, 'pdf']);
  }
  assert.deepEqual(await call({ vacancy_id: '00000000-0000-4000-8000-000000000000' }), [409, 'closed']);
  assert.equal(sql("select count(*) from job_applications where email='candidate@example.org'"), '0');
  const results = await Promise.all([call(), call(), call()]);
  assert(
    results.some(([status]) => status === 200) && results.every(([status]) => [200, 429].includes(status))
  );
  assert.deepEqual(await call({ email: 'CANDIDATE@example.org', full_name: 'Replacement' }), [
    200,
    'received',
  ]);
  assert.equal(
    sql("select full_name from career_inbox where email='candidate@example.org' and cv_available"),
    'Sample Candidate'
  );
  const pad = Buffer.alloc(5 * 1024 * 1024 - pdf.length, 32);
  const big = new File([pdf.subarray(0, -6), pad, pdf.subarray(-6)], 'test.pdf', { type: 'application/pdf' });
  assert.deepEqual(await call({ email: 'big@example.org', cv: big }), [200, 'received']);
  const path = sql("select cv_path from job_applications where email='big@example.org'");
  assert.equal((await fetch(host + '/storage/v1/object/career-cvs/' + path)).status, 403);
  assert.equal((await fetch(host + '/rest/v1/job_applications')).status, 401);
  console.log(
    'PASS C03 C04 C05 C07 bad inputs, file size, type, header, trailer, consent, simultaneous submissions, normalized duplicate, anonymous access'
  );
}
main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
