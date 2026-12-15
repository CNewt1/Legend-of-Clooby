const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const { chromium } = require('playwright');
const Core = require(ROOT + '/game.js');
const runs = (process.env.RUNS || '25w,30b,35w,40b,45w,50b').split(',');
const CL = { warrior: ['rend', 'bash', ['quake', 'hound', 'squire'], 'paladin'], archer: ['nock', 'split', ['pierce', 'fox', 'hawk'], 'warden'], mage: ['wisp', 'cinder', ['meteor', 'golem', 'moon'], 'pyromancer'] };
const clsOrder = ['warrior', 'archer', 'mage'];
(async () => {
  const b = await chromium.launch();
  let ri = 0;
  for (const r of runs) {
    const stage = parseInt(r), boss = r.endsWith('b'), adv = r.endsWith('a'), cls = clsOrder[ri++ % 3];
    const [basic, core, flex, av] = CL[cls];
    const s = Core.fresh(); s.lvl = 60 + stage; s.cls = cls; s.stage = stage; s.best = boss ? stage - 1 : stage - 1; s.farm = boss; s.retry = false; s.chests = 0; s.classAsk = true;
    s.adv = adv ? null : av; s.advAsk = !adv; if (adv) s.best = 31;
    for (const id of [basic, core, ...flex]) s.sk[id] = { lv: 8, c: 0 };
    s.load = { basic, core, flex };
    const g = Core.create(s); g.s.chests = 300; g.s.chestLv = 20; for (let i = 0; i < 300; i++) { const it = g.openChest(); if (g.isUp(it)) g.equip(); else g.sell(); } g.s.chests = 0; g.s.saved = Date.now(); Object.assign(s, g.s);
    const ctx = await b.newContext({ viewport: { width: 480, height: 900 } });
    await ctx.addInitScript(([v, t]) => { if (!sessionStorage.x) { localStorage.setItem('clooby.save.v1', v); if (t) localStorage.setItem('clooby.tune.v1', t); sessionStorage.x = 1; } }, [JSON.stringify(s), process.env.TUNE || '']);
    const p = await ctx.newPage();
    p.on('pageerror', e => console.log(r, 'pageerror:', e.message, (e.stack || '').split('\n')[1]));
    p.on('console', m => { if (m.type() === 'error') console.log(r, 'console:', m.text()); });
    await p.goto('file://' + ROOT + '/index.html');
    await p.waitForSelector('#load', { state: 'detached', timeout: 90000 }); await p.locator('#title').click(); await p.waitForSelector('#title', { state: 'detached' });
    if (adv) { await p.waitForTimeout(800); await p.screenshot({ path: `${OUT}/zt_${r}_modal.png` }); await ctx.close(); continue; }
    if (boss) await p.evaluate(() => { const c = document.getElementById('chal'); c.disabled = false; c.click(); });
    const n = +(process.env.N || 14), gap = +(process.env.GAP || 1500);
    for (let i = 0; i < n; i++) { await p.waitForTimeout(gap); await p.screenshot({ path: `${OUT}/zt_${r}_${String(i).padStart(2, '0')}.png`, clip: { x: 0, y: 0, width: 480, height: 400 } }); }
    await ctx.close();
  }
  await b.close();
})();
