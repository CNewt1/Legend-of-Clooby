const path = require('path');
const Core = require(path.resolve(__dirname, '..', 'game.js'));
const K = Core.K, DAY = 864e5;
let bad = 0;
const ok = (c, m) => { if (!c) { bad++; console.error('FAIL', m); } else console.log('ok  ', m); };
const rand = Math.random;
const game = o => { const s = Core.fresh(); s.lvl = 40; s.stage = 30; s.best = 30; Object.assign(s, o); const G = Core.create(s), ev = []; G.on((t, d) => ev.push([t, d])); return { G, s: G.s, ev }; };

{
  const { G, s } = game({ tix: 0 });
  ok(G.spin(1) === null, 'no spin without a ticket');
  s.tix = 8; ok(G.spin(10) === null, 'ten spins need ' + K.tixMulti + ' tickets');
  s.tix = 200; Math.random = () => .999;
  const ev = G.wheelState().ev, before = s.tix;
  G.spin(10); ok(before - s.tix === K.tixMulti, 'ten spins cost ' + K.tixMulti);
  let grandAt = 0;
  for (let i = 11; i <= K.pity && !grandAt; i++) { const o = G.spin(1); if (o[0].id === 'grand') grandAt = i; }
  ok(grandAt === K.pity, `pity gives the grand prize on spin ${K.pity} (got ${grandAt})`);
  ok(s.cos.own['hskin:' + ev.hskin] && s.pets[ev.pet], 'first grand prize gives the hero skin and the pet');
  Math.random = () => 0;
  const c0 = s.pets[ev.pet].c, lv0 = s.pets[ev.pet].lv, o = G.spin(1)[0];
  ok(o.id === 'grand' && !o.got.hs && (s.pets[ev.pet].c !== c0 || s.pets[ev.pet].lv !== lv0), 'a repeat grand prize gives pet copies');
  ok(G.wheelState().w.pity === 0, 'grand prize resets pity');
  Math.random = () => (1.5 / Core.WHEEL.reduce((a, b) => a + b.w, 0));
  const r1 = G.spin(1)[0]; ok(r1.id === 'rare' && s.cos.own['outfit:' + ev.outfit], 'rare slice gives the event outfit');
  const ce = s.curse, r2 = G.spin(1)[0]; ok(r2.id === 'rare' && s.curse - ce === K.rareDupeCe, 'owned rare outfit pays energy');
  Math.random = rand;
}
{
  const { G, s } = game({ curse: 99999 });
  ok(!G.buyCos('hskin', 'jester') && !G.buyCos('outfit', 'carnival') && !G.buyCos('aura', 'patron'), 'exclusives cannot be bought with energy');
  ok(G.buyCos('aura', 'void'), 'normal cosmetics still sell');
  G.passState().pts = 5 * K.passNeed;
  ok(G.claimPass('p', 1) === null, 'premium track is locked before the pass');
  ok(G.claimPass('f', 6) === null, 'levels above yours cannot be claimed');
  ok(G.claimPass('f', 1) && G.claimPass('f', 1) === null, 'free reward claims once');
  ok(G.buyStore('pass') && !G.buyStore('pass'), 'premium pass buys once');
  ok(G.claimAllPass().length === 9, 'claim all picks up the rest');
  G.passState().pts = 99 * Core.PASSLV * K.passNeed; G.claimAllPass();
  const S = Core.seasonAt().ss;
  ok(s.cos.own['hskin:' + S.hskin] && s.cos.own['aura:' + S.aura] && s.cos.own['outfit:' + S.outfit] && s.cos.own['skin:*.' + S.skin], 'premium track gives every season cosmetic');
  ok(G.buyStore('supporter') && s.ent.sup && s.cos.own['outfit:patron'] && s.cos.own['aura:patron'] && !G.buyStore('supporter'), 'supporter pack buys once and unlocks its looks');
  const t = s.tix; ok(G.buyStore('tix10') && s.tix - t === 10, 'ticket pack adds tickets');
}
{
  const { G, s } = game({ curse: 99999 });
  G.passState().pts = 3 * K.passNeed; G.buyStore('pass'); G.claimPass('f', 1);
  const eggs = s.eggs, P = G.passState(Core.seasonAt().ends + 1000);
  ok(P.pts === 0 && P.prem === 0, 'a new season starts a fresh pass');
  ok(s.eggs > eggs, 'unclaimed rewards are paid out when the season ends');
}
{
  const { G, s, ev } = game({ curse: 99999 });
  K.paid = 1;
  ok(!G.buyStore('pass') && s.curse === 99999 && ev.some(e => e[0] === 'pay' && e[1].usd === Core.STORE.pass.usd), 'paid store sends purchases to checkout');
  K.paid = 0;
}
{
  const a = Core.evAt(K.epoch + DAY), b = Core.evAt(K.epoch + (K.evDays + 1) * DAY);
  ok(a.ev.id !== b.ev.id && a.ends === K.epoch + K.evDays * DAY, `events rotate every ${K.evDays} days`);
  Core.setLive({ wheel: { id: 'sunken', from: '2000-01-01', to: '2100-01-01' } });
  ok(Core.evAt(K.epoch + DAY).ev.id === 'sunken', 'live.json can pin the wheel event');
  Core.setLive({});
}
if (bad) { console.error(bad + ' store checks failed'); process.exit(1); }
console.log('all store checks passed');
