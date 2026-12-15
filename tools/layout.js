const go = require('./nav');
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const { chromium, devices } = require('playwright');
const Core = require(ROOT + '/game.js');
(async () => {
  const b = await chromium.launch();
  const s = Core.fresh(); s.lvl = 100; s.cls = 'mage'; s.stage = 33; s.best = 40; s.farm = true; s.classAsk = true; s.adv = 'stormcaller'; s.advAsk = true;
  for (const id of ['spark', 'chain', 'golem', 'moon']) s.sk[id] = { lv: 6, c: 0 };
  s.load = { basic: 'spark', core: 'chain', flex: [null, 'golem', 'moon'] };
  const g = Core.create(s); g.s.chests = 40; g.s.eggs = 3; g.s.tower = 8; g.s.saved = Date.now();
  for (const [name, dev] of [['ip13', devices['iPhone 13']], ['small', { viewport: { width: 360, height: 640 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true }]]) {
    const ctx = await b.newContext(dev);
    await ctx.addInitScript(v => { if (!sessionStorage.x) { localStorage.setItem('clooby.save.v1', v); sessionStorage.x = 1; } }, JSON.stringify(g.s));
    const p = await ctx.newPage();
    p.on('pageerror', e => console.log('pageerror:', e.message));
    await p.goto('file://' + ROOT + '/index.html');
    await p.waitForSelector('#load', { state: 'detached', timeout: 90000 }); await p.locator('#title').click(); await p.waitForSelector('#title', { state: 'detached' });
    await p.waitForTimeout(1500);
    for (const t of ['chest', 'gear', 'skill', 'tal', 'train', 'pet', 'tow', 'quest', 'shop', 'set']) {
      await go(p, t); await p.waitForTimeout(400);
      const m = await p.evaluate(() => ({ doc: document.documentElement.scrollHeight, win: innerHeight, tabsBottom: document.querySelector('.tabs').getBoundingClientRect().bottom }));
      console.log(name, t, JSON.stringify(m));
      await p.screenshot({ path: `${OUT}/m2_${name}_${t}.png` });
    }
    await ctx.close();
  }
  await b.close();
})();
