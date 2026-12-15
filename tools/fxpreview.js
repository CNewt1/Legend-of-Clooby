const path = require('path'), fs = require('fs');
const ROOT = path.resolve(process.env.ROOT || path.join(__dirname, '..')), OUT = path.join(__dirname, 'out', 'fx');
fs.mkdirSync(OUT, { recursive: true });
const { chromium } = require('playwright');
const Core = require(ROOT + '/game.js');
const SD = Core.SD;
const cls = process.env.CLS || 'warrior', adv = process.env.ADV || Core.advOf(cls)[0], asc = Core.ascOf(adv);
const tag = process.env.TAG || 'new';
const FR = { Basic: [.05, .12, .2, .3, .45, .65], Core: [.08, .2, .35, .55, .8, 1.1], Ultimate: [.1, .3, .55, .85, 1.2, 1.7], Summon: [.1, .3, .55, .85, 1.2, 1.7] };
const pick = SD.LIST.filter(k => (k.cls === cls || (cls === 'any' && k.cls === 'any')) && (!k.adv || k.adv === adv) && (!k.asc || k.asc === asc));
const ids = process.env.IDS ? process.env.IDS.split(',') : pick.map(k => k.id);
(async () => {
  const b = await chromium.launch();
  const s = Core.fresh(); s.lvl = 120; s.cls = cls === 'any' ? 'warrior' : cls; s.adv = adv; s.asc = asc; s.stage = 12; s.best = 120; s.farm = true; s.classAsk = s.advAsk = s.ascAsk = true; s.saved = Date.now(); s.kw = 1; s.tut = 99;
  for (const k of SD.LIST) if (Core.canUse(s, k)) s.sk[k.id] = { lv: 8, c: 0 };
  const C = Core.CLASS[s.cls]; s.load = { basic: C.basic, core: C.core, flex: [null, null, null] };
  if (process.env.REDUCE) s.set = { reduce: 1 };
  const ctx = await b.newContext({ viewport: { width: 480, height: 860 }, deviceScaleFactor: 1 });
  await ctx.addInitScript(([v, set]) => { if (!sessionStorage.x) { localStorage.setItem('clooby.save.v1', v); if (set) localStorage.setItem('clooby.set.v1', set); sessionStorage.x = 1; } }, [JSON.stringify(s), process.env.REDUCE ? JSON.stringify({ reduce: 1 }) : '']);
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(e.message + ' @ ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  await p.goto('file://' + ROOT + '/index.html');
  await p.waitForSelector('#load', { state: 'detached', timeout: 90000 }); await p.locator('#title').click(); await p.waitForSelector('#title', { state: 'detached' });
  await p.waitForTimeout(500);
  await p.evaluate(() => { const m = document.getElementById('modal'); if (m.classList.contains('show')) m.classList.remove('show'); });
  await p.evaluate(() => {
    const { G } = peek(); window.G = G;
    G.on(t => { if (t === 'heroSwing') G.B.hero.atkT = 99; });
    G.B.hero.atkT = 99;
    setInterval(() => { const G = peek().G, B = G.B; B.hero.hp = G.st.hp; for (const m of B.mons) { m.hp = m.max = Math.max(m.max, 1e30); m.atk = 0; } if (B.boss) { B.boss.atk = 0; } if (!window.hold) { for (const k in B.cds) B.cds[k] = 99; B.hero.mana = Math.min(B.hero.mana, 1); } }, 30);
  });
  const ready = () => p.waitForFunction(() => { const G = peek().G, B = G.B, f = B.mons.filter(m => !m.dead && m.hp > 0); return f.length >= 2 && f.every(m => Math.abs(m.x - m.tx) < 2) && G.B.phase === 'fight'; }, null, { timeout: 30000 }).catch(() => { });
  const out = [];
  for (const id of ids) {
    const k = SD.byId[id]; if (!k) continue;
    await ready(); await p.waitForTimeout(350);
    const t0 = Date.now();
    await p.evaluate(([id, cat]) => {
      const G = peek().G, B = G.B, s = G.s, H = B.hero; window.hold = cat === 'Core';
      for (const m of B.mons) { m.mark = 0; m.chill = 0; m.shock = 0; m.root = 0; m.frz = 0; m.stun = 0; }
      if (cat === 'Basic') { s.load.basic = id; H.swing = -1; H.atkT = 0; }
      else if (cat === 'Core') { s.load.core = id; H.swing = -1; H.mana = Core.K.mana; H.atkT = 0; }
      else { B.cds[id] = 0; G.T.tryCast(id); }
    }, [id, k.cat]);
    if (k.cat === 'Core') await p.evaluate(() => { peek().G.B.hero.mana = Core.K.mana; });
    const fr = FR[k.cat] || FR.Core;
    for (let i = 0; i < fr.length; i++) {
      const w = t0 + fr[i] * 1000 - Date.now(); if (w > 0) await p.waitForTimeout(w);
      const f = `${OUT}/${tag}_${id}_${i}.png`; await p.screenshot({ path: f, clip: { x: 0, y: 40, width: 480, height: 330 } }); out.push(f);
    }
    await p.evaluate(() => { window.hold = false; });
    await p.waitForTimeout(k.cat === 'Basic' ? 400 : 1400);
  }
  fs.writeFileSync(`${OUT}/${tag}_${cls}_${adv}.json`, JSON.stringify({ ids: ids.filter(i => SD.byId[i]), n: 6 }));
  console.log(cls, adv, 'skills', ids.length, 'errors', errs.length, errs.slice(0, 3).join(' | '));
  await b.close();
})();
