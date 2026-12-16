const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const { chromium } = require('playwright');
const Core = require(ROOT + '/game.js');
const SD = Core.SD;
(async () => {
  const b = await chromium.launch();
  const errs = [];
  for (const ra of Object.keys(Core.RASC)) {
    const asc = Core.RASC[ra].of, adv = Core.ASC[asc].of, cls = Core.ADV[adv].of;
    const s = Core.fresh(); Object.assign(s, { lvl: 160, cls, adv, asc, stage: 112, best: 112, farm: true, classAsk: true, advAsk: true, ascAsk: true, tower: 105, chests: 0, won: 0, radFix: 1 });
    for (const x of SD.LIST.filter(k => k.cls === cls && (!k.adv || k.adv === adv) && (!k.asc || k.asc === asc) && !k.rasc)) s.sk[x.id] = { lv: 5, c: 0 };
    const mine = SD.LIST.filter(k => k.asc === asc && !k.rasc);
    s.load = { basic: mine.find(k => k.cat === 'Basic').id, core: mine.find(k => k.cat === 'Core').id, flex: [mine.find(k => k.cat === 'Ultimate').id, null, null] };
    s.train.atk = 4000; s.train.hp = 4000; s.ascSk = s.advSk = true;
    for (const sl of Core.SLOTS) s.eq[sl] = Core.rollItem(s, 112, sl, 5);
    s.saved = Date.now();
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
    await ctx.addInitScript(v => { if (!sessionStorage.x) { localStorage.setItem('clooby.save.v1', v); sessionStorage.x = 1; } }, JSON.stringify(s));
    const p = await ctx.newPage();
    p.on('pageerror', e => { errs.push(ra + ': ' + e.message); console.log('pageerror:', ra, e.message, e.stack); });
    await p.goto('file://' + ROOT + '/index.html');
    await p.waitForSelector('#load', { state: 'detached', timeout: 90000 }); await p.locator('#title').click(); await p.waitForSelector('#title', { state: 'detached' });
    await p.waitForSelector('#modal.show [data-z]', { timeout: 15000 });
    await p.waitForTimeout(600); if (ra === 'sunseraph' || ra === 'devourer') await p.screenshot({ path: `${OUT}/rasc_pick_${ra}.png` });
    await p.locator('#mbox [data-z]').click();
    await p.waitForFunction(() => peek().G.s.rasc, null, { timeout: 5000 });
    const st = await p.evaluate(() => { const G = peek().G; return { rasc: G.s.rasc, basic: G.s.load.basic, flex: G.s.load.flex, lv: G.s.sk[G.s.load.basic].lv }; });
    const want = SD.LIST.filter(k => k.rasc === ra);
    if (st.rasc !== ra || st.basic !== want.find(k => k.cat === 'Basic').id || !st.flex.includes(want.find(k => k.cat === 'Ultimate').id)) throw new Error(ra + ' not applied ' + JSON.stringify(st));
    if (st.lv < 2) throw new Error(ra + ' did not get copies from floors past 100');
    await p.evaluate(() => { while (document.querySelector('#modal.show')) closeModal(); });
    await p.waitForTimeout(9000); await p.screenshot({ path: `${OUT}/rasc_fight_${ra}.png` });
    await p.evaluate(() => { while (document.querySelector('#modal.show')) closeModal(); });
    await p.locator('.tabs [data-h="hero"]').click(); await p.waitForTimeout(200);
    await p.locator('#hubsub [data-t="tal"]').click(); await p.waitForTimeout(300);
    const tx = await p.locator('#tal').innerText();
    if (!tx.toLowerCase().includes((Core.RASC[ra].n + ' branch').toLowerCase())) { console.log(tx.slice(0, 400)); throw new Error(ra + ' talent branch missing'); }
    if (ra === 'thunderking') { await p.screenshot({ path: `${OUT}/rasc_tal.png` }); await p.locator('.tabs [data-h="skill"]').click(); await p.waitForTimeout(300); await p.screenshot({ path: `${OUT}/rasc_skills.png` }); }
    await ctx.close();
    console.log('ok', ra);
  }
  await b.close();
  if (errs.length) { console.error('page errors', errs); process.exit(1); }
  console.log('all Radiant ascension checks passed');
})().catch(e => { console.error(e); process.exit(1); });
