const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const Core = require(ROOT + '/game.js');
if (process.env.TUNE) Core.tune(JSON.parse(process.env.TUNE));
const FL = { warrior: ['quake', 'squire', 'roar'], archer: ['pierce', 'fox', 'hawk'], mage: ['meteor', 'golem', 'moon'] };
const BK = { warrior: ['rend', 'bash'], archer: ['thorn', 'split'], mage: ['wisp', 'cinder'] };
let seed = 1; Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function gear(cls) { seed = 7; const s = Core.fresh(); s.lvl = 110; s.cls = cls; s.stage = 45; s.best = 44; s.farm = true; const g = Core.create(s); g.s.chests = 400; g.s.chestLv = 15; for (let i = 0; i < 400; i++) { const it = g.openChest(); if (g.isUp(it)) g.equip(); else g.sell(); } return JSON.parse(JSON.stringify(g.s)); }
function dps(base, adv, useAdv, lv) {
  const s = JSON.parse(JSON.stringify(base)); s.adv = adv; s.advSk = !useAdv; s.tal = {};
  const [b, c] = BK[s.cls]; for (const id of [b, c, ...FL[s.cls]]) s.sk[id] = { lv, c: 0 };
  s.load = { basic: b, core: c, flex: [...FL[s.cls]] };
  if (useAdv) for (const x of Core.SD.LIST.filter(x => x.adv === adv)) s.sk[x.id] = { lv, c: 0 };
  let tot = 0, T = 0; seed = 99;
  for (let r = 0; r < 3; r++) {
    const g = Core.create(JSON.parse(JSON.stringify(s))); g.on((t, d) => { if (t === 'heroHit') tot += d.d; });
    if (useAdv) for (const x of Core.SD.LIST.filter(x => x.adv === adv)) g.s.sk[x.id] = { lv, c: 0 };
    g.B.hero.hp = 1e30; const st = g.st; st.hp = 1e30;
    for (let i = 0; i < 3000; i++) { g.step(.1); g.B.hero.hp = 1e30; }
    T += 300;
  }
  return tot / T;
}
const out = [];
for (const cls of ['warrior', 'archer', 'mage']) {
  const base = gear(cls); const b0 = dps(base, null, false, 6);
  for (const a of Core.advOf(cls)) { const x = dps(base, a, false, 6), y = dps(base, a, true, 6); out.push(`${a.padEnd(13)} base ${(b0 / 1e6).toFixed(2)}M  advStats ${(x / b0).toFixed(2)}x  advSkills ${(y / b0).toFixed(2)}x`); }
}
console.log(out.join('\n'));
