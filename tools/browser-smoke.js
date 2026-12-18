const go = require('./nav');
const path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('console', m => { if (m.type() === 'error' && !/fonts\.g/.test(m.text())) errs.push(m.text()); });
  await p.goto('file://' + ROOT + '/index.html');
  await p.waitForSelector('#load', { state: 'detached', timeout: 120000 }); await p.locator('#title').click(); await p.waitForSelector('#title', { state: 'detached' });
  await p.waitForSelector('#modal.show', { timeout: 5000 });
  if (!/Welcome to Legend of Clooby/.test(await p.locator('#mbox h2').textContent())) errs.push('no welcome popup on a new game');
  await p.locator('#mbox button').click();
  await p.waitForTimeout(3000);
  for (const t of ['gear', 'skill', 'tal', 'train', 'quest', 'hearth', 'chest']) { await go(p, t); await p.waitForTimeout(300); }
  for (const q of ['ach', 'codex', 'stats', 'daily']) { await p.locator(`[data-q="${q}"]`).click({ timeout: 3000 }).catch(() => { }); await p.waitForTimeout(200); }
  await p.locator('#gearb').click(); await p.waitForTimeout(300);
  await go(p, 'chest');
  await p.locator('#open').click({ timeout: 3000 }).catch(() => { });
  await p.waitForTimeout(2000);
  const h = await p.evaluate(() => [document.documentElement.scrollHeight, innerHeight]);
  await b.close();
  if (h[0] > h[1] + 1) errs.push('page scrolls: ' + h.join(' > '));
  if (errs.length) { console.error('FAIL\n' + errs.join('\n')); process.exit(1); }
  console.log('ok: page loads, tabs open, no errors');
})();
