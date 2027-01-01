// Run against the isolated stack only. Synthetic account responses, real app and SQL.
const { chromium } = require('playwright');
const { PDFDocument } = require('pdf-lib');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { execFileSync } = require('node:child_process');
const base = 'http://127.0.0.1:56272';
const api = 'http://127.0.0.1:56271';
const qa = process.env.QA;
assert(qa && qa === process.env.PGHOST && /\/dek-careers\.[\w]+$/.test(qa));
const sql = (statement) =>
  execFileSync('psql', ['-XAtq', '-v', 'ON_ERROR_STOP=1', '-c', statement], { encoding: 'utf8' }).trim();
assert.equal(sql("select current_setting('data_directory')"), qa + '/db');
const errors = [];
const expected = [];
const button = (p, name) => p.getByRole('button', { name, exact: true });
const click = (p, name) => button(p, name).click();
const see = (p, text) => p.getByText(text, { exact: true }).first().waitFor();
const snap = async (p, name) => {
  await p.evaluate(() => document.fonts.ready);
  assert.equal(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    true,
    name + ' overflow'
  );
  await p.screenshot({ path: qa + '/' + name + '.png' });
  if (['desktop', 'form', 'mobile-form', 'mobile-editor', 'inbox-mobile', 'admin', 'overview'].includes(name)) {
    await p.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
    const findings = await p.evaluate(async () => {
      const result = await window.axe.run(
        document.querySelector('dialog[open]') || document.querySelector('main'),
        {
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
        }
      );
      return result.violations.map((v) => [v.id, v.nodes.map((n) => n.target + ' ' + n.failureSummary)]);
    });
    if (findings.length) errors.push([name, JSON.stringify(findings)]);
  }
};
async function main() {
  const browser = await chromium.launch({ headless: true });
  let active;
  const page = async (mobile = false) => {
    const p = await browser.newPage({
      viewport: mobile ? { width: 390, height: 844 } : { width: 1360, height: 880 },
    });
    p.setDefaultTimeout(6500);
    p.on('pageerror', (e) => errors.push(e.message));
    p.on('console', (m) => {
      if (m.type() === 'error' && !m.text().includes('Failed to load resource'))
        errors.push(m.text().slice(0, 200));
    });
    p.on('response', (r) => {
      if (r.status() >= 400) {
        const detail = r.status() + ' ' + r.url().split('?')[0];
        if (
          ([503, 409, 400].includes(r.status()) && /apply-vacancy|vacancies/.test(r.url())) ||
          (r.status() === 404 && /open_vacancies/.test(r.url()))
        )
          expected.push(detail);
        else errors.push(detail);
      }
    });
    await p.route('**/*', (r) =>
      r.request().url().startsWith('http://127.0.0.1:') ? r.continue() : r.abort()
    );
    return p;
  };
  try {
    sql('truncate public.vacancies,public.job_applications,storage.objects');
    const doc = await PDFDocument.create();
    doc.addPage().drawText('Test CV - synthetic applicant');
    const pdf = Buffer.from(await doc.save());
    const cv = { name: 'candidate.pdf', mimeType: 'application/pdf', buffer: pdf };
    const login = async (p, email) => {
      await p.goto(base + '/admin');
      await p.getByLabel('Email', { exact: true }).fill(email);
      await p.getByLabel('Password', { exact: true }).fill('synthetic-test-only');
      await click(p, 'Sign in');
    };
    const admin = (active = await page());
    await login(admin, 'admin@example.org');
    await admin.getByRole('heading', { name: 'Overview' }).waitFor();
    await admin.goto(base + '/admin?tab=careers');
    await admin.waitForURL('**/admin/careers');
    await see(admin, 'Vacancies');
    await admin.getByRole('link', { name: 'Overview', exact: true }).click();
    await admin.getByRole('link', { name: 'Careers', exact: true }).click();
    await see(admin, 'Vacancies');
    const publicPage = (active = await page());
    await publicPage.goto(base + '/about');
    await publicPage.getByRole('link', { name: 'Careers', exact: true }).first().click();
    await publicPage.getByText('We have no open').waitFor();
    await snap(publicPage, 'empty');
    // Website released before the database migration: no error, no open roles.
    await publicPage.route('**/rest/v1/open_vacancies*', (r) =>
      r.fulfill({
        status: 404,
        headers: { 'access-control-allow-origin': '*' },
        contentType: 'application/json',
        body: JSON.stringify({ code: 'PGRST205', message: 'not in schema cache' }),
      })
    );
    await publicPage.reload();
    await publicPage.getByText('We have no open').waitFor();
    await publicPage.unroute('**/rest/v1/open_vacancies*');
    await publicPage.route('**/rest/v1/open_vacancies*', (r) =>
      r.fulfill({ status: 400, body: 'unavailable' })
    );
    await publicPage.reload();
    await see(publicPage, 'Retry');
    await publicPage.unroute('**/rest/v1/open_vacancies*');
    await click(publicPage, 'Retry');
    await publicPage.getByText('We have no open').waitFor();
    active = admin;
    const create = async (title, status) => {
      await click(admin, 'New vacancy');
      await admin.getByLabel('Job title').fill(title);
      await admin.getByLabel('Location').fill('Colombo, Sri Lanka');
      await admin
        .getByLabel('Job description')
        .fill('Review drawings and coordinate site installations with the project team.');
      await admin.getByLabel('Requirements').fill('Experience working on commercial construction sites.');
      await admin.getByRole('combobox', { name: 'Status' }).selectOption(status);
      await admin.getByLabel('Closing date').fill('2035-05-28');
      await click(admin, 'Save vacancy');
      await see(admin, title);
    };
    const job1 = 'Mechanical Engineer';
    const job2 = 'Electrical Site Supervisor';
    const row = (title) => admin.locator('article').filter({ hasText: title });
    const edit = async (title, status) => {
      await click(row(title), 'Edit');
      await admin.getByRole('combobox', { name: 'Status' }).selectOption(status);
      await click(admin, 'Save vacancy');
      await see(admin, title);
    };
    await admin.setViewportSize({ width: 375, height: 760 });
    await click(admin, 'New vacancy');
    await snap(admin, 'mobile-editor');
    await click(admin, 'Cancel');
    await create(job1, 'draft');
    await admin.setViewportSize({ width: 1360, height: 880 });
    await admin.reload();
    await see(admin, job1);
    await publicPage.reload();
    await publicPage.getByText('We have no open').waitFor();
    await edit(job1, 'published');
    await create(job2, 'published');
    await snap(admin, 'admin');
    active = publicPage;
    await publicPage.reload();
    await see(publicPage, job1);
    await snap(publicPage, 'desktop');
    await publicPage.setViewportSize({ width: 1024, height: 768 });
    await snap(publicPage, 'tablet');
    await publicPage.setViewportSize({ width: 1360, height: 880 });
    const open = async (p, title) => {
      const article = p.locator('article').filter({ hasText: title });
      await article.getByRole('button').first().click();
      await click(article, 'Apply now');
      await p.getByRole('dialog').waitFor();
    };
    const fill = async (p) => {
      await p.getByLabel('Full name').fill('Synthetic Candidate');
      await p.getByLabel('Email address').fill('TEST@example.org');
      await p.getByLabel('Phone number').fill('+94 77 123 4567');
      await p.getByLabel('Cover note', { exact: false }).fill('Synthetic note');
      await p.getByLabel('CV (PDF)').setInputFiles(cv);
      await p.getByRole('checkbox').check();
    };
    await open(publicPage, job1);
    await publicPage.keyboard.press('Escape');
    assert.equal(await publicPage.getByRole('dialog').count(), 0);
    await click(publicPage, 'Apply now');
    await fill(publicPage);
    await snap(publicPage, 'form');
    await publicPage.getByLabel('CV (PDF)').setInputFiles({ ...cv, buffer: Buffer.from('fake') });
    await click(publicPage, 'Submit application');
    await publicPage.getByText('This file does not appear').waitFor();
    await publicPage.getByLabel('CV (PDF)').setInputFiles(cv);
    await fetch(api + '/fail-next-upload', { method: 'POST' });
    await click(publicPage, 'Submit application');
    await publicPage.getByText('We couldn’t confirm').waitFor();
    assert.equal(sql('select count(*) from job_applications'), '0');
    await click(publicPage, 'Submit application');
    await see(publicPage, 'Application received');
    await click(publicPage, 'Back to vacancies');
    assert.equal(
      sql("select count(*) from career_inbox where cv_available and email='test@example.org'"),
      '1'
    );
    console.log(
      'PASS C01 C02 C03 C04 desktop listing, publish, reload, validation, cancel, upload failure and retry'
    );
    const mobile = (active = await page(true));
    await mobile.goto(base + '/about');
    await mobile.getByText('Join Our Team', { exact: true }).click();
    await see(mobile, job2);
    await mobile.locator('footer').getByRole('link', { name: 'Careers' }).click();
    await mobile.goto(base + '/about');
    await click(mobile, 'Open menu');
    await mobile.getByRole('navigation').getByText('Careers', { exact: true }).click();
    await see(mobile, job2);
    await snap(mobile, 'mobile');
    await open(mobile, job2);
    await fill(mobile);
    await snap(mobile, 'mobile-form');
    await edit(job2, 'closed');
    await click(mobile, 'Submit application');
    await mobile.getByText('This vacancy has closed').waitFor();
    await click(mobile, 'Cancel');
    await edit(job2, 'published');
    await mobile.reload();
    await open(mobile, job2);
    await fill(mobile);
    await click(mobile, 'Submit application');
    await see(mobile, 'Application received');
    await click(mobile, 'Back to vacancies');
    await click(mobile, 'Apply now');
    await fill(mobile);
    await click(mobile, 'Submit application');
    await see(mobile, 'Application received');
    assert.equal(
      sql("select count(distinct vacancy_id)||','||count(*) from career_inbox where cv_available"),
      '2,2'
    );
    console.log('PASS C03 C04 C05 mobile navigation, stale close, reopen, two jobs, duplicate protection');
    active = admin;
    await admin.getByRole('link', { name: 'Overview', exact: true }).click();
    await admin.getByRole('link', { name: 'Careers 2 new applications' }).waitFor();
    await admin.getByRole('link', { name: 'Job applications 2' }).waitFor();
    await snap(admin, 'overview');
    await admin.getByRole('link', { name: 'Careers 2 new applications' }).click();
    await admin.getByRole('link', { name: 'Careers', exact: true }).waitFor();
    await admin.reload();
    admin.once('dialog', (d) => d.accept());
    await click(admin, 'Delete ' + job1);
    await admin.getByText('This vacancy has applications.', { exact: false }).waitFor();
    await click(row(job1), 'Applications');
    await see(admin, 'Synthetic Candidate');
    await see(admin, 'Synthetic note');
    await snap(admin, 'inbox');
    const download = admin.waitForEvent('download');
    await click(admin, 'Download CV');
    assert.deepEqual(fs.readFileSync(await (await download).path()), pdf);
    await admin.setViewportSize({ width: 375, height: 760 });
    await snap(admin, 'inbox-mobile');
    sql(
      "insert into job_applications(vacancy_id,full_name,email,phone) select id, 'Extra Candidate', n||'@example.net', '0111111111' from vacancies, generate_series(1,20) n where title='Mechanical Engineer'"
    );
    await click(admin, 'Refresh');
    await click(admin, 'Next');
    await see(admin, 'Page 2 of 2');
    await see(admin, 'Synthetic Candidate');
    await click(admin, 'Previous');
    await see(admin, 'Page 1 of 2');
    sql("delete from job_applications where email like '%@example.net'");
    await click(admin, 'Refresh');
    await see(admin, 'Synthetic Candidate');
    admin.once('dialog', (d) => d.dismiss());
    await click(admin, 'Remove');
    await see(admin, 'Synthetic Candidate');
    admin.once('dialog', (d) => d.accept());
    await click(admin, 'Remove');
    await see(admin, 'No applications yet.');
    await click(admin, 'All vacancies');
    admin.once('dialog', (d) => d.accept());
    await click(admin, 'Delete ' + job1);
    await row(job1).waitFor({ state: 'detached' });
    assert.equal(sql('select count(*) from storage.objects'), '1');
    assert.equal(sql('select count(*) from job_applications'), '1');
    await click(admin, 'Open admin menu');
    await admin.screenshot({ path: qa + '/admin-menu-mobile.png' });
    await admin.getByRole('link', { name: 'Ongoing projects', exact: true }).click();
    await see(admin, 'Ongoing Projects');
    await click(admin, 'Open admin menu');
    await admin.getByRole('link', { name: 'Completed projects', exact: true }).click();
    await see(admin, 'Completed Projects');
    await click(admin, 'Open admin menu');
    await click(admin, 'Sign out');
    await see(admin, 'Sign in');
    const denied = (active = await page());
    await login(denied, 'other@example.org');
    await see(denied, 'This account does not have administrator access.');
    console.log('PASS C06 C07 admin download byte match, protected deletion, removal, sign-out and denial');
    console.log('Expected responses:', expected);
    assert.deepEqual(errors, []);
    console.log('PASS no unexpected browser errors, overflow or axe violations in the seven tested views');
  } catch (error) {
    console.log('Browser problems:', errors, 'responses:', expected);
    if (active) console.log((await active.locator('body').innerText()).slice(0, 1500));
    throw error;
  } finally {
    await browser.close();
  }
}
main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
