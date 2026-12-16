const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const { chromium } = require('playwright');
const Core = require(ROOT + '/game.js');
const SD = Core.SD;
const seed = (stage, o = {}) => {
  const s = Core.fresh(); Object.assign(s, { lvl: 300, cls: 'warrior', adv: 'paladin', asc: 'dawnguard', rasc: 'sunseraph', stage, best: stage, farm: false, classAsk: true, advAsk: true, ascAsk: true, rascAsk: true, tower: 120, chests: 0, won: 1, radFix: 1, ...o });
  for (const x of SD.LIST.filter(k => k.cls === 'warrior' && (!k.adv || k.adv === 'paladin') && (!k.asc || k.asc === 'dawnguard') && (!k.rasc || k.rasc === 'sunseraph'))) s.sk[x.id] = { lv: 6, c: 0 };
  const mine = SD.LIST.filter(k => k.rasc === 'sunseraph');
  s.load = { basic: mine.find(k => k.cat === 'Basic').id, core: mine.find(k => k.cat === 'Core').id, flex: [mine.find(k => k.cat === 'Ultimate').id, null, null] };
  s.ascSk = s.advSk = s.rascSk = true;
  for (const sl of Core.SLOTS) s.eq[sl] = Core.rollItem(s, stage, sl, 5);
  s.train.atk = 9000; s.train.hp = 9000;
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
  const shots = (process.env.SHOTS || '155,165,175,185,195,205,215,225,235,245,255,265,275,285,295').split(',').map(Number);
  for (const st of shots) {
    const { ctx, p } = await open(seed(st), 'stage ' + st);
    await p.evaluate(() => { const G = peek().G; G.on((t, d) => { if (t === 'hazard') window.hz = (window.hz || 0) + 1; }); });
    await p.waitForFunction(() => window.hz > 0, null, { timeout: 40000 }).catch(() => { throw new Error('no hazard at stage ' + st); });
    await p.waitForTimeout(400);
    await p.screenshot({ path: `${OUT}/hell_${st}.png` });
    await ctx.close();
    console.log('ok stage', st);
  }
  const { ctx, p } = await open(seed(300, { best: 299 }), 'finale');
  await p.evaluate(() => { const G = peek().G; G.B.wantBoss = true; G.B.wave = Core.K.waves; G.B.phase = 'walk'; G.B.t = 0; });
  await p.waitForFunction(() => { const B = peek().G.B; return B.boss && B.phase === 'boss'; }, null, { timeout: 30000 });
  await p.waitForTimeout(1500); await p.screenshot({ path: `${OUT}/hell_malgrath.png` });
  await p.evaluate(() => { const b = peek().G.B.boss; b.hp = 1; b.atk = 0; b.shieldDone = b.addsDone = true; b.shield = 0; });
  await p.waitForFunction(() => peek().G.B.boss && peek().G.B.boss.reborn, null, { timeout: 20000 });
  await p.waitForTimeout(1200); await p.screenshot({ path: `${OUT}/hell_reborn.png` });
  await p.evaluate(() => { const b = peek().G.B.boss; b.hp = 1; b.shield = 0; });
  await p.waitForSelector('#fin.show', { timeout: 30000 });
  await p.waitForTimeout(6000); await p.screenshot({ path: `${OUT}/hell_finale.png` });
  await p.locator('#fwear').click();
  await p.waitForTimeout(800);
  const st = await p.evaluate(() => { const s = peek().G.s; return { won: s.hellWon, hskin: s.cos.hskin, aura: s.cos.aura }; });
  if (!st.won || st.hskin !== 'hellbound' || st.aura !== 'hellfire') throw new Error('finale rewards not worn ' + JSON.stringify(st));
  await p.waitForTimeout(2500); await p.screenshot({ path: `${OUT}/hell_wear.png` });
  await ctx.close();
  await b.close();
  if (errs.length) { console.error('page errors', errs); process.exit(1); }
  console.log('all descent checks passed');
})().catch(e => { console.error(e); process.exit(1); });
