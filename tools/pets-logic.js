const Core = require('../game.js');
const fail = m => { console.error(m); process.exit(1); };
const top = Object.keys(Core.PETS).filter(id => Core.PETS[id].r >= 6);
if (top.length !== 18) fail('expected 18 Mythic and Radiant pets, got ' + top.length);
for (const id of top) {
  const P = Core.PETS[id];
  if (!Core.PETFAM[id]) fail(id + ' has no family');
  if (P.r === 7 && !Core.PETPOW[P.rp]) fail(id + ' has no Radiant power');
  if (P.r === 6 && P.rp) fail(id + ' is Mythic but has a Radiant power');
}
{
  const G = Core.create(null); G.s.eggs = 3000;
  for (let i = 0; i < 3000; i++) { const r = G.hatch(); if (Core.PETS[r.id].r >= 6) fail('a normal egg hatched ' + r.id); }
}
{
  const G = Core.create(null); G.s.heggs = 500; let since = 0, mythic = 0;
  for (let i = 0; i < 500; i++) {
    const r = Core.PETS[G.hatch(true).id].r;
    if (r < 3) fail('Hollow Egg rolled rarity ' + r);
    since = r >= 6 ? 0 : since + 1; if (r >= 6) mythic++;
    if (since >= Core.K.hEggPity) fail('pity did not trigger');
  }
  if (G.s.heggs !== 0) fail('Hollow Eggs not spent');
  if (mythic < 500 / Core.K.hEggPity) fail('too few Mythic or better: ' + mythic);
}
const seen = {};
for (let k = 0; k < top.length; k += 2) {
  const G = Core.create(null), s = G.s;
  G.on((t, d) => { if (t === 'petPow') seen[d.k] = 1; });
  s.lvl = 60; s.best = 40; s.stage = 30; G.pickClass('mage');
  for (const id of [top[k], top[k + 1]]) s.pets[id] = { lv: 10, c: 0 };
  G.equipPet(top[k], 0); G.equipPet(top[k + 1], 1);
  for (let t = 0; t < 300; t += .1) G.step(.1);
}
for (const k in Core.PETPOW) if (!seen[k]) fail('Radiant power never fired: ' + k);
console.log('pet logic checks passed');
