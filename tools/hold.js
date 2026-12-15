const go = require('./nav');
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const { chromium } = require('playwright');
const Core = require(ROOT + '/game.js');
(async () => {
  const b = await chromium.launch();
  for (const [name, opt] of [['desk', { viewport: { width: 1500, height: 900 } }], ['touch', { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }]]) {
    const s = Core.fresh(); s.lvl = 40; s.cls = 'warrior'; s.classAsk = true; s.stage = 12; s.best = 30; s.gold = 5e9; s.advAsk = true; s.saved = Date.now();
    const ctx = await b.newContext(opt);
    await ctx.addInitScript(v => { if (!sessionStorage.x) { localStorage.setItem('clooby.save.v1', v); sessionStorage.x = 1; } }, JSON.stringify(s));
    const p = await ctx.newPage();
    p.on('pageerror', e => console.log('pageerror', e.message));
    await p.goto('file://' + ROOT + '/index.html');
    await p.waitForSelector('#load', { state: 'detached', timeout: 60000 }); await p.locator('#title').click(); await p.waitForSelector('#title', { state: 'detached' });
    await p.evaluate(() => ['pointerdown', 'pointerup', 'pointercancel', 'click', 'contextmenu'].forEach(t => addEventListener(t, e => (window.EV = window.EV || []).push(t), true)));
    const cdp = await ctx.newCDPSession(p);
    const hold = async (sel, ms) => {
      const bb = await p.locator(sel).first().boundingBox(), x = bb.x + bb.width / 2, y = bb.y + bb.height / 2;
      if (name === 'touch') { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); await p.waitForTimeout(ms); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); }
      else { await p.mouse.move(x, y); await p.mouse.down(); await p.waitForTimeout(ms); await p.mouse.up(); }
      await p.waitForTimeout(300);
    };
    for (const [tab, sel, read] of [['chest', '#chup', '#chlv'], ['train', '#trains button', '#trains h4'], ['skill', '#schup', '#schlv'], ['pet', '#eggbuy', '#eggn']]) {
      await go(p, tab); await p.waitForTimeout(300);
      if (!(await p.locator(sel).first().isVisible())) { console.log(name, tab, 'hidden'); continue; }
      const a = await p.locator(read).first().textContent(); await p.evaluate(() => window.EV = []);
      await hold(sel, 2500);
      console.log(name, tab, a, '->', await p.locator(read).first().textContent(), (await p.evaluate(() => window.EV)).join(','));
    }
    await ctx.close();
  }
  await b.close();
})();
