const Core = require('../game.js'), SD = Core.SD, assert = require('assert');
const seed = (stage, o = {}) => {
  const s = Core.fresh(); Object.assign(s, { lvl: 300, cls: 'warrior', adv: 'hellknight', asc: 'dreadknight', rasc: 'sovereign', stage, best: stage, farm: true, classAsk: true, advAsk: true, ascAsk: true, rascAsk: true, tower: 120, chests: 0, won: 1, radFix: 1, ...o });
  for (const x of SD.LIST.filter(k => Core.canUse(s, k))) s.sk[x.id] = { lv: 6, c: 0 };
  const mine = SD.LIST.filter(k => k.rasc === s.rasc);
  s.load = { basic: mine.find(k => k.cat === 'Basic').id, core: mine.find(k => k.cat === 'Core').id, flex: [mine.find(k => k.cat === 'Ultimate').id, null, null] };
  s.ascSk = s.advSk = s.rascSk = true;
  for (const sl of Core.SLOTS) s.eq[sl] = Core.rollItem(s, stage, sl, 5);
  s.train.atk = 9000; s.train.hp = 9000;
  return s;
};
const run = (G, max = 400) => { let t = 0, out = null; const off = []; G.on((k, d) => { if (k === 'holWin' || k === 'holFail') out = { k, d }; }); while (!out && t < max) { G.step(.05); t += .05; } return { ...out, t }; };

{
  const G = Core.create(seed(100));
  assert(!G.startHol(1), 'locked below stage 110');
}
{
  const G = Core.create(seed(150)), ev = {};
  G.on((k, d) => { ev[k] = (ev[k] || 0) + 1; if (k === 'holBoss') ev.afx = d.afx; });
  assert(G.startHol(1));
  const r = run(G);
  assert.strictEqual(r.k, 'holWin', 'floor 1 should be won at stage 150: ' + JSON.stringify(r).slice(0, 200));
  assert.strictEqual(ev.wave, 5); assert.strictEqual(ev.holBoss, 1); assert.strictEqual(ev.afx.length, 1);
  const Q = G.s.hol;
  assert.strictEqual(Q.best, 1); assert.strictEqual(Q.keys, Core.K.holKeys - 1);
  assert(Q.shards > 0 && Q.bag.length >= 1 && Q.bag[0].t === 0, 'drop');
  console.log('floor 1 won in', r.t.toFixed(1) + 's', 'afx', ev.afx);
}
{
  const s = seed(150); const G = Core.create(s);
  const Q = G.holState(); Q.keys = 0;
  assert(!G.startHol(1), 'no keys');
  Q.keyT = Date.now() - Core.K.holKeyH * 36e5 * 2 - 1000; assert.strictEqual(G.holState().keys, 2, 'key regen');
  Q.keys = 5; Q.best = 0; assert(!G.startHol(3), 'cannot skip floors');
}
{
  const s = seed(150), G = Core.create(s), Q = G.holState();
  const counts = [0, 0, 0, 0, 0, 0];
  for (let i = 0; i < 4000; i++) counts[Core.rollHol(G.s, 200, Math.min(5, i % 6)).t]++;
  const o = Core.holOdds(1); assert.strictEqual(o.length, 1);
  const o2 = Core.holOdds(200); assert.strictEqual(o2.length, 6); assert(o2[5] > o2[0]);
  const o3 = Core.holOdds(45); assert.strictEqual(o3.length, 4);
  console.log('odds f45', o3.map(x => x.toFixed(1)).join(' '), 'f200', o2.map(x => x.toFixed(1)).join(' '));
  const cp0 = G.st.cp;
  for (const sl of Core.SLOTS) { const it = Core.rollHol(G.s, 200, 5, sl, 'ironshade'); Q.bag.push(it); assert(G.holEquip(it.id)); }
  assert.strictEqual(Core.holSets(G.s).ironshade, 8);
  const p = Core.holPow(G.s); assert.strictEqual(p.id, 'hellknight');
  console.log('full primal set cp gain', (G.st.cp / cp0 * 100 - 100).toFixed(0) + '%');
  Q.shards = 1e6; const w = Q.eq.weapon, v0 = Core.holMainV(w);
  assert(G.holEnhance('weapon')); assert(Core.holMainV(w) > v0);
  const k0 = w.subs[0].k; G.holReroll('weapon', 0); assert(!w.subs.slice(1).some(x => x.k === w.subs[0].k));
  assert(G.holUnequip('weapon')); assert(!Q.eq.weapon);
  const n = Q.bag.length, sh = Q.shards; G.holSalvage(Q.bag[0].id); assert(Q.bag.length === n - 1 && Q.shards > sh);
  const s2 = seed(150, { cls: 'mage', adv: 'pyromancer', asc: 'emberlord', rasc: 'phoenixking' }); s2.hol = JSON.parse(JSON.stringify(G.s.hol));
  assert.strictEqual(Core.holPow(s2), null, 'class set power only for its class');
}
{
  const s = seed(300), G = Core.create(s), Q = G.holState(); Q.best = 99; Q.keys = 50;
  const ev = { pulse: 0 };
  for (const sl of Core.SLOTS) { const it = Core.rollHol(G.s, 100, 5, sl, 'ironshade'); Q.bag.push(it); G.holEquip(it.id); }
  G.on((k, d) => { if (k === 'holPulse') ev.pulse++; if (k === 'holBoss') ev.afx = d.afx; });
  assert(G.startHol(100));
  const r = run(G, 600);
  console.log('floor 100 at stage 300 with primal set:', r.k, r.t.toFixed(1) + 's', 'pulses', ev.pulse, 'afx', ev.afx);
  assert(ev.pulse > 0); assert.strictEqual(r.k, "holWin"); assert.strictEqual(ev.afx.length, 2);
}
{
  const s = seed(150), G = Core.create(s), Q = G.holState(); Q.best = 9; Q.mi = 0;
  G.startHol(10); const r = run(G);
  if (r.k === 'holWin') { assert.strictEqual(Q.mi, 10); assert(r.d.ms.length === 1); }
  console.log('floor 10', r.k);
}
{
  const s = seed(150), G = Core.create(s); G.holState().keys = 2; G.setHolAuto(true);
  let wins = 0; G.on(k => { if (k === 'holWin') wins++; });
  for (let t = 0; t < 400 && G.s.hol.auto; t += .05) G.step(.05);
  assert.strictEqual(wins, 2); assert.strictEqual(G.s.hol.keys, 0); assert(!G.s.hol.auto);
}
{
  const s = seed(150), G = Core.create(s); G.startHol(1); for (let i = 0; i < 60; i++) G.step(.05);
  assert(G.B.hol || G.B.wantHol === 0); G.leaveHol(); assert(!G.B.hol); assert.strictEqual(G.s.hol.keys, Core.K.holKeys);
}
console.log('hollow logic ok');
