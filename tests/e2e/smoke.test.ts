import test from 'node:test';
import assert from 'node:assert/strict';
import { launchBrowser, startStaticServer } from './helpers';
import { buildItinerary, CITIES } from '../../lib/itineraries';
import { SAVED_PLAN_KEY, serializeSavedPlan } from '../../lib/saved-plan';

test('built site, planner and privacy page work in a real browser', async (t) => {
  const { server, origin } = await startStaticServer();
  const browser = await launchBrowser();
  t.after(async () => {
    await browser.close();
    await new Promise<void>((resolve) => server.close(() => resolve()));
  });

  const context = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'] });
  t.after(async () => context.close());
  const page = await context.newPage();
  const consoleErrors: string[] = [];
  const external: string[] = [];
  page.on('console', (msg) => { if (msg.type() === 'error') consoleErrors.push(msg.text()); });
  page.on('request', (req) => { if (!req.url().startsWith(origin)) external.push(req.url()); });

  await page.goto(`${origin}/synodos/`, { waitUntil: 'networkidle' });
  assert.match(await page.title(), /Synodos/);
  assert.ok(await page.getByText('See the world.').isVisible());
  assert.ok((await page.locator('a[href="/synodos/privacy/"]').count()) > 0);
  assert.ok(await page.getByText('The waitlist is not open yet').isVisible());
  const homeHtml = await page.content();
  assert.equal(homeHtml.includes('@gmail.com'), false);
  assert.equal(consoleErrors.length, 0, consoleErrors.join(' | '));
  assert.equal(external.some((url) => url.includes('fonts.googleapis') || url.includes('fonts.gstatic')), false);
  assert.equal(external.some((url) => url.includes('formsubmit')), false);

  await page.goto(`${origin}/synodos/planner/`, { waitUntil: 'networkidle' });

  // Invalid input must produce a visible message, not a fabricated plan.
  await page.locator('input[type="date"]').fill('');
  await page.getByRole('button', { name: /Build my plan/ }).click();
  assert.ok(await page.getByText('Enter a real start date').isVisible());
  assert.equal(await page.locator('.plan-day').count(), 0);

  await page.locator('select').nth(1).evaluate((el) => {
    const select = el as HTMLSelectElement;
    select.add(new Option('9 people', '9'));
    select.value = '9';
    select.dispatchEvent(new Event('change', { bubbles: true }));
  });
  await page.locator('input[type="date"]').fill('2026-11-27');
  await page.getByRole('button', { name: /Build my plan/ }).click();
  assert.ok(await page.getByText('Choose between 1 and 4 travellers.').isVisible());

  await page.locator('select').nth(1).selectOption('2');
  await page.getByRole('button', { name: /Build my plan/ }).click();
  await page.locator('.plan-day').first().waitFor();
  assert.equal(await page.locator('.plan-day').count(), 3);

  const titles = await page.locator('.plan-slot strong').allTextContents();
  assert.equal(new Set(titles).size, titles.length, 'planner repeated a stop');
  const price = await page.locator('.plan-tags em').first().textContent();
  assert.match(price ?? '', /^Estimated \$\d+ USD$/);
  assert.equal(await page.getByRole('group', { name: /^Evidence for / }).count(), titles.length);
  assert.ok(await page.locator('.feasibility').isVisible());
  assert.equal(await page.locator('.stop-evidence').count(), titles.length);
  const checked = page.locator('.stop-evidence').filter({ hasText: 'Meiji Jingu' });
  assert.equal(await checked.getByRole('link').getAttribute('href'), 'https://www.meijijingu.or.jp/en/visit/');
  assert.equal(await checked.locator('time').getAttribute('datetime'), '2026-11-29');
  assert.match(await checked.innerText(), /high confidence/);
  assert.ok(await page.getByText('Stop evidence unknown', { exact: false }).first().isVisible());

  await page.locator('.plan-rebuild').first().click();
  assert.equal(await page.locator('.plan-day').count(), 3);
  const rebuilt = await page.locator('.plan-slot strong').allTextContents();
  assert.equal(new Set(rebuilt).size, rebuilt.length, 'rebuild repeated a stop');

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: /Download .md/ }).click(),
  ]);
  assert.match(download.suggestedFilename(), /^synodos-[a-z]+-plan\.md$/);

  const heading = await page.locator('.plan-head h2').textContent();
  const cityNameFromPlan = (heading ?? '').split(',')[0];
  await page.getByRole('button', { name: /^Copy/ }).click();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  assert.ok(copied.includes(cityNameFromPlan), `clipboard content: ${copied.slice(0, 80)}`);

  await page.getByRole('button', { name: /Save plan/ }).click();
  assert.ok(await page.getByRole('button', { name: /Saved/ }).isVisible());
  await page.reload({ waitUntil: 'networkidle' });
  assert.ok(await page.getByRole('button', { name: /Saved/ }).isVisible(), 'plan was not restored');
  assert.equal(await page.locator('.plan-day').count(), 3);
  assert.equal(await page.locator('.stop-evidence').count(), 9);

  await page.evaluate(() => {
    const key = 'synodos_saved_plan_v1';
    const plan = JSON.parse(localStorage.getItem(key) ?? '{}');
    plan.days[0].morning.title = 'Unrecognised legacy stop';
    delete plan.days[0].morning.id;
    localStorage.setItem(key, JSON.stringify(plan));
  });
  await page.reload({ waitUntil: 'networkidle' });
  assert.ok(await page.getByText('Your saved plan could not be restored', { exact: false }).isVisible());
  assert.equal(await page.locator('.plan-day').count(), 0);

  await page.getByRole('radio', { name: /Lisbon/ }).click();
  await page.locator('input[type="date"]').fill('2026-11-27');
  await page.getByRole('button', { name: /Build my plan/ }).click();
  const lxFactory = page.locator('.plan-slot').filter({ hasText: 'LX Factory browse' }).locator('.stop-evidence');
  assert.equal(await lxFactory.getByRole('link', { name: 'Visit Lisboa' }).getAttribute('href'),
    'https://www.visitlisboa.com/en/places/lx-fabricas');
  assert.match(await lxFactory.innerText(), /hours remain unconfirmed/);
  const alfama = page.locator('.plan-slot').filter({ hasText: 'Alfama market breakfast' }).locator('.stop-evidence');
  assert.match(await alfama.innerText(), /Stop evidence unknown/);

  const lisbon = CITIES[1];
  const startDate = '2026-11-29';
  const [sunday, monday] = buildItinerary(lisbon, 2, ['food', 'culture'], startDate);
  const disrupted = [{ ...sunday, afternoon: monday.afternoon }, { ...monday, afternoon: sunday.afternoon }];
  await page.evaluate(([key, value]) => localStorage.setItem(key, value), [
    SAVED_PLAN_KEY, serializeSavedPlan({ city: lisbon, days: disrupted, travellers: 2, startDate }),
  ]);
  await page.setViewportSize({ width: 375, height: 812 });
  await page.reload({ waitUntil: 'networkidle' });
  await page.getByText(/Belém and the river is closed on Monday/).waitFor();
  const before = await page.locator('.plan-slot strong').allTextContents();
  await page.getByRole('button', { name: 'Replace Belém and the river on day 2' }).click();
  await page.getByText(/Sintra day trip replaces Belém and the river/).waitFor();
  const after = await page.locator('.plan-slot strong').allTextContents();
  assert.deepEqual(after, before.map((title, i) => i === 4 ? 'Sintra day trip' : title));
  assert.match(await page.locator('.planner-limit').innerText(), /\$12 → \$28 USD/);
  assert.equal(await page.locator('.day-warnings').getByText(/is closed on Monday/).count(), 0);
  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    assert.ok(await page.getByRole('button', { name: 'Replace Sintra day trip on day 2' }).isVisible());
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }
  await page.getByRole('button', { name: /Save plan/ }).click();
  await page.reload({ waitUntil: 'networkidle' });
  assert.deepEqual(await page.locator('.plan-slot strong').allTextContents(), after);
  assert.equal(await page.locator('.plan-day').nth(1).locator('time[datetime="2026-11-30"]').count(), 1);

  await page.goto(`${origin}/synodos/privacy/`, { waitUntil: 'networkidle' });
  assert.match(await page.title(), /Privacy/);
  assert.ok(await page.getByText('What we do not do').isVisible());
  assert.equal(consoleErrors.length, 0, consoleErrors.join(' | '));
});
