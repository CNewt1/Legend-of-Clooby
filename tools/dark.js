const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const { chromium } = require('playwright');
const Core = require(ROOT + '/game.js');
const SD = Core.SD;
const LINES = [['warrior', 'hellknight'], ['druid', 'necromancer']];
(async () => {
  const b = await chromium.launch();
  const errs = [];
  for (const [cls, adv] of LINES) {
    const s = Core.fresh(); Object.assign(s, { lvl: 45, cls, stage: 32, best: 32, farm: true, classAsk: true, advAsk: true, chests: 0 });
    for (const id of [Core.CLASS[cls].basic, Core.CLASS[cls].core]) s.sk[id] = { lv: 3, c: 0 };
    s.load = { basic: Core.CLASS[cls].basic, core: Core.CLASS[cls].core, flex: [null, null, null] };
    s.train.atk = 300; s.train.hp = 300;
    for (const sl of Core.SLOTS) s.eq[sl] = Core.rollItem(s, 32, sl, 4);
    s.saved = Date.now();
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
    await ctx.addInitScript(v => { if (!sessionStorage.x) { localStorage.setItem('clooby.save.v1', v); sessionStorage.x = 1; } }, JSON.stringify(s));
    const p = await ctx.newPage();
    p.on('pageerror', e => { errs.push(adv + ': ' + e.message); console.log('pageerror:', adv, e.message, e.stack); });
    await p.goto('file://' + ROOT + '/index.html', { timeout: 120000 });
    await p.waitForSelector('#load', { state: 'detached', timeout: 120000 }); await p.waitForSelector('#tplay:not([hidden])', { timeout: 30000 });
    await p.locator('#title').click(); await p.waitForSelector('#title', { state: 'detached' });
    await p.evaluate(() => { while (document.querySelector('#modal.show')) closeModal(); });
    await p.evaluate(() => advPick());
    await p.waitForSelector('#modal.show [data-a]', { timeout: 10000 });
    const opts = await p.locator('#mbox [data-a]').evaluateAll(a => a.map(x => x.dataset.a));
    if (opts.length !== 3 || !opts.includes(adv)) throw new Error(cls + ' picker shows ' + opts.join());
    await p.waitForTimeout(400); await p.screenshot({ path: `${OUT}/dark_pick_${adv}.png` });
    await p.locator(`#mbox [data-a="${adv}"]`).click();
    await p.locator('#mbox .mbtn button:not(.alt)').click();
    await p.waitForFunction(a => peek().G.s.adv === a, adv, { timeout: 5000 });
    const st = await p.evaluate(() => { const G = peek().G; return { basic: G.s.load.basic, core: G.s.load.core, flex: G.s.load.flex }; });
    const want = SD.LIST.filter(k => k.adv === adv && !k.asc);
    if (st.basic !== want.find(k => k.cat === 'Basic').id || st.core !== want.find(k => k.cat === 'Core').id || !st.flex.includes(want.find(k => k.cat === 'Ultimate').id)) throw new Error(adv + ' kit not equipped ' + JSON.stringify(st));
    await p.evaluate(() => { while (document.querySelector('#modal.show')) closeModal(); window.__ev = {}; peek().G.on((t, d) => { const k = t === 'react' ? 'r_' + d.id : t === 'summon' ? 's_' + d.id : t === 'kw' ? 'k_' + d.k : t; window.__ev[k] = (window.__ev[k] || 0) + 1; }); });
    await p.waitForTimeout(14000);
    await p.screenshot({ path: `${OUT}/dark_fight_${adv}.png` });
    if (adv === 'necromancer') {
      await p.evaluate(() => { const G = peek().G; G.B.hero.mana = 0; G.B.form = 'wraith'; onEvent('form', { form: 'wraith' }); });
      await p.waitForFunction(() => { const { G, R } = peek(); if (G.B.form !== 'wraith') { G.B.hero.mana = 0; G.B.form = 'wraith'; onEvent('form', { form: 'wraith', quiet: 1 }); } return R.heroKey.endsWith('wraith') && R.hero && R.hero.rig; }, null, { timeout: 30000, polling: 250 }).catch(() => { throw new Error('Wraith rig did not load'); });
      await p.waitForTimeout(300);
      await p.screenshot({ path: `${OUT}/dark_wraith.png` });
    }
    const ev = await p.evaluate(() => ({ ev: window.__ev, corr: peek().G.B.mons.some(m => m.corr > 0) }));
    if (adv === 'hellknight' && !(ev.ev.r_erupt || ev.ev.k_corrupt || ev.corr)) throw new Error('no Corruption seen ' + JSON.stringify(ev));
    if (adv === 'necromancer' && !ev.ev.s_thrall) throw new Error('no thralls rose ' + JSON.stringify(ev));
    await p.evaluate(() => { while (document.querySelector('#modal.show')) closeModal(); });
    await p.locator('.tabs [data-h="hero"]').click(); await p.waitForTimeout(200);
    await p.locator('#hubsub [data-t="tal"]').click(); await p.waitForTimeout(300);
    const tx = await p.locator('#tal').innerText();
    if (!tx.toLowerCase().includes((Core.ADV[adv].n + ' branch').toLowerCase())) { console.log(tx.slice(0, 400)); throw new Error(adv + ' talent branch missing'); }
    await ctx.close();
    console.log('ok', adv, JSON.stringify(ev.ev));
  }
  await b.close();
  if (errs.length) { console.error('page errors', errs); process.exit(1); }
  console.log('all dark class checks passed');
})().catch(e => { console.error(e); process.exit(1); });
