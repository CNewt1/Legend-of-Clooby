const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const { chromium } = require('playwright');
const Core = require(ROOT + '/game.js');
const SD = Core.SD;
const seed = (best) => {
  const s = Core.fresh(); Object.assign(s, { lvl: 300, cls: 'warrior', adv: 'hellknight', asc: 'dreadknight', rasc: 'sovereign', stage: 280, best: 280, farm: true, classAsk: true, advAsk: true, ascAsk: true, rascAsk: true, tower: 120, chests: 0, won: 1, hellWon: 1, radFix: 1 });
  for (const x of SD.LIST.filter(k => Core.canUse(s, k))) s.sk[x.id] = { lv: 6, c: 0 };
  const mine = SD.LIST.filter(k => k.rasc === s.rasc);
  s.load = { basic: mine.find(k => k.cat === 'Basic').id, core: mine.find(k => k.cat === 'Core').id, flex: [mine.find(k => k.cat === 'Ultimate').id, null, null] };
  s.ascSk = s.advSk = s.rascSk = true;
  for (const sl of Core.SLOTS) s.eq[sl] = Core.rollItem(s, 280, sl, 5);
  s.train.atk = 200000; s.train.hp = 200000;
  s.hol = { best, keys: 5, keyT: Date.now(), eq: {}, bag: [], shards: 5000, sel: best + 1, salv: -1, auto: false, mi: Math.floor(best / 10) * 10 };
  for (const sl of Core.SLOTS) s.hol.eq[sl] = Core.rollHol(s, 200, 5, sl, 'ironshade');
  s.saved = Date.now();
  return s;
};
(async () => {
  const b = await chromium.launch();
  const errs = [];
  const open = async (s, tag) => {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
    await ctx.addInitScript(v => { if (!sessionStorage.x) { localStorage.setItem('clooby.save.v1', v); sessionStorage.x = 1; } }, JSON.stringify(s));
    const p = await ctx.newPage();
    p.on('pageerror', e => { errs.push(tag + ': ' + e.message); console.log('pageerror:', tag, e.message, e.stack); });
    await p.goto('file://' + ROOT + '/index.html', { timeout: 120000 });
    await p.waitForSelector('#load', { state: 'detached', timeout: 120000 }); await p.waitForSelector('#tplay:not([hidden])', { timeout: 60000 }); await p.locator('#title').click(); await p.waitForSelector('#title', { state: 'detached' });
    await p.evaluate(() => { while (document.querySelector('#modal.show')) closeModal(); });
    return { ctx, p };
  };
  const floors = (process.env.FLOORS || '0,40,80,120,160').split(',').map(Number);
  for (const f of floors) {
    const { ctx, p } = await open(seed(f), 'floor ' + (f + 1));
    await p.waitForSelector('#hob:not([hidden])', { timeout: 10000 });
    if (f === 0) { await p.click('#hob'); await p.waitForTimeout(500); await p.screenshot({ path: `${OUT}/hol_realm.png` }); await p.click('#hosub [data-ht="gear"]'); await p.waitForTimeout(400); await p.screenshot({ path: `${OUT}/hol_gear.png` }); await p.click('#hosub [data-ht="forge"]'); await p.waitForTimeout(300); await p.screenshot({ path: `${OUT}/hol_forge.png` }); await p.click('#hosub [data-ht="realm"]'); await p.waitForTimeout(200); await p.click('[data-hgo="go"]'); }
    else await p.evaluate(fl => peek().G.startHol(fl), f + 1);
    await p.evaluate(() => { const G = peek().G; G.on((t, d) => { if (t === 'wave' && d.hol) window.hw = 1; if (t === 'holBoss') window.hb = 1; if (t === 'holWin') window.hwin = d; if (t === 'holFail') window.hfail = d; }); });
    await p.waitForFunction(() => window.hw, null, { timeout: 30000 });
    await p.waitForTimeout(700);
    await p.screenshot({ path: `${OUT}/hol_wave_${f + 1}.png` });
    await p.waitForFunction(() => window.hb || window.hfail, null, { timeout: 120000 });
    if (await p.evaluate(() => !!window.hfail)) throw new Error('failed waves on floor ' + (f + 1));
    await p.evaluate(() => { const b = peek().G.B.boss; b.max *= 1e60; b.hp = b.max; b.atk = 0; b.shieldDone = b.addsDone = true; });
    await p.waitForTimeout(5500);
    await p.screenshot({ path: `${OUT}/hol_boss_${f + 1}.png` });
    await p.evaluate(() => { const b = peek().G.B.boss; if (b) { b.hp = 1; b.shield = 0; b.undid = 1; b.reborn = 1; b.regen = 0; } });
    await p.waitForFunction(() => window.hwin || window.hfail, null, { timeout: 120000 });
    const r = await p.evaluate(() => ({ win: !!window.hwin, keys: peek().G.s.hol.keys, bag: peek().G.s.hol.bag.length }));
    console.log('floor', f + 1, r);
    if (!r.win) throw new Error('lost floor ' + (f + 1));
    await p.waitForTimeout(600);
    if (f === 0) await p.screenshot({ path: `${OUT}/hol_win.png` });
    await ctx.close();
  }
  await b.close();
  if (errs.length) { console.log(errs); process.exit(1); }
  console.log('hollow browser ok');
})().catch(e => { console.error(e); process.exit(1); });
