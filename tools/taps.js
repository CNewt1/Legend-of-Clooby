const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const { chromium } = require('playwright');
const Core = require(ROOT + '/game.js');
const go = require('./nav');
(async () => {
  const b = await chromium.launch();
  const s = Core.fresh(); s.lvl = 40; s.cls = 'archer'; s.stage = 20; s.best = 21; s.classAsk = true; s.advAsk = true; s.curseOn = true; s.curse = 500; s.saved = Date.now();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(v => { if (!sessionStorage.x) { localStorage.setItem('clooby.save.v1', v); sessionStorage.x = 1; } }, JSON.stringify(s));
  const p = await ctx.newPage();
  p.on('pageerror', e => console.log('pageerror:', e.message));
  await p.goto('file://' + ROOT + '/index.html');
  await p.waitForSelector('#load', { state: 'detached', timeout: 90000 }); await p.locator('#title').click(); await p.waitForSelector('#title', { state: 'detached' });
  await p.evaluate(() => closeModal && closeModal());
  const tap = async (sel, hold) => { let r = null; for (let k = 0; k < 5 && !r; k++) r = await p.locator(sel).boundingBox(); await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await p.mouse.down(); await p.waitForTimeout(hold); await p.mouse.up(); await p.waitForTimeout(40); };
  let miss = 0, n = 0;
  await go(p, 'quest');
  const QT = ['daily', 'ach', 'codex', 'stats'];
  for (let i = 0; i < 40; i++) {
    const q = QT[i % 4]; await tap(`#qsub [data-q="${q}"]`, 60 + (i * 37) % 200); n++;
    if (await p.locator(`#qsub [data-q="${q}"]`).getAttribute('class') !== '') miss++;
  }
  await go(p, 'shop');
  const ST = ['deals', 'gear', 'looks'];
  for (let i = 0; i < 30; i++) {
    const t = ST[i % 3]; await tap(`#ssub [data-st="${t}"]`, 60 + (i * 41) % 200); n++;
    if (await p.locator(`#ssub [data-st="${t}"]`).getAttribute('class') !== '') miss++;
  }
  console.log(`taps ${n}, missed ${miss}`);
  await b.close();
  process.exit(miss ? 1 : 0);
})();
