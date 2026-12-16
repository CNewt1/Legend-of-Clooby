const path = require('path');
const Core = require(path.resolve(__dirname, '..', 'game.js'));
const K = Core.K;
let bad = 0;
const ok = (c, m) => { if (!c) { bad++; console.error('FAIL', m); } else console.log('ok  ', m); };
const rand = Math.random;
const still = () => { Math.random = () => .5; };

function arena(o = {}) {
  const s = Core.fresh(); s.kw = 1; s.lvl = 60; s.stage = 40; s.best = 45;
  Object.assign(s, o);
  const G = Core.create(s), B = G.B, ev = [];
  G.on((t, d) => ev.push([t, d]));
  const mon = (n = 1, hp = 1e9) => { B.mons = []; for (let i = 0; i < n; i++) { const m = G.T.mkMon('snapjaw', 40, {}, 200 + i * 40, i); m.hp = m.max = hp; m.arrived = true; m.atkT = 99; B.mons.push(m); } B.phase = 'fight'; B.hero.stun = 1e9; return B.mons; };
  const run = t => { for (let i = 0; i < t / .05; i++) G.step(.05); };
  return { G, B, ev, mon, run, reacts: id => ev.filter(e => e[0] === 'react' && e[1].id === id).length };
}

{
  const { G, mon } = arena(); const [m] = mon();
  for (let i = 0; i < 9; i++) G.T.dot(m, 'burn', 40);
  ok(G.stacks(m, 'burn') === K.burnCap, `Burn caps at ${K.burnCap} stacks`);
  for (let i = 0; i < 12; i++) G.T.dot(m, 'bleed', 40);
  ok(G.stacks(m, 'bleed') === K.bleedCap, `Bleed caps at ${K.bleedCap} stacks`);
  for (let i = 0; i < 14; i++) G.T.dot(m, 'poison', 40);
  ok(G.stacks(m, 'poison') === K.poisonCap, `Poison caps at ${K.poisonCap} stacks`);
}
{
  still();
  const { G, mon } = arena(); const [a, b] = mon(2);
  const plain = G.T.strike(a, 100, { noCrit: 1 });
  for (let i = 0; i < 5; i++) G.T.dot(b, 'bleed', 1);
  const cut = G.T.strike(b, 100, { noCrit: 1 });
  ok(Math.abs(cut / plain - (1 + 5 * K.bleedAmp / 100)) < .01, 'Bleed makes direct hits deal 3% more per stack');
  G.T.mark(a);
  const marked = G.T.strike(a, 100, { noCrit: 1 });
  ok(Math.abs(marked / plain - (1 + K.markAmp / 100)) < .01, 'Mark adds 15% damage taken');
  Math.random = rand;
}
{
  const one = n => { const { G, mon, run } = arena(); const [m] = mon(); for (let i = 0; i < n; i++) G.T.dot(m, 'poison', 60); const hp = m.hp; run(1); return (hp - m.hp) / n; };
  ok(one(8) > one(1) * 1.35, 'Poison ticks ramp with stacks');
}
{
  const { G, mon, reacts } = arena(); const ms = mon(3);
  for (let i = 0; i < K.shockCap; i++) G.T.shock(ms[0]);
  ok(ms[0].shock === K.shockCap && reacts('overload') === 0, 'Shock fills to 5 without Overload');
  G.T.shock(ms[0]);
  ok(ms[0].shock === 0 && reacts('overload') === 1, 'Shock on a full stack Overloads and resets');
}
{
  const { G, mon, run } = arena(); const [m] = mon();
  G.T.shock(m, 3); run(K.shockT + .2);
  ok(!m.shock, 'Shock fades after 4s');
}
{
  const { G, mon, reacts } = arena(); const [m] = mon();
  for (let i = 0; i < K.chillCap - 1; i++) G.T.chill(m);
  ok(m.chill === K.chillCap - 1 && !(m.frz > 0), 'Chill stacks below the Freeze');
  G.T.chill(m);
  ok(m.frz > 0 && m.chill === 0, 'The 5th Chill Freezes');
  G.T.chill(m);
  ok(m.chill === 0, 'Frozen enemies cannot be Chilled');
  const hp = m.hp; G.T.strike(m, 100, { alwaysCrit: 1 });
  ok(reacts('shatter') === 1 && !(m.frz > 0), 'A crit on a Frozen enemy Shatters and ends the Freeze');
  ok(hp > m.hp, 'Shatter deals damage');
}
{
  const { G, mon, reacts } = arena(); const [m] = mon();
  G.T.chill(m, 3); const hp = m.hp; G.T.dot(m, 'burn', 10);
  ok(reacts('thaw') === 1 && m.chill === 0 && hp > m.hp, 'Burn on a Chilled enemy sets off a Thaw Blast');
}
{
  const { G, mon, run } = arena(); const [m] = mon();
  m.atkT = 0; G.T.root(m, 2); const hp = G.B.hero.hp; run(1.5);
  ok(G.B.hero.hp === hp, 'Rooted enemies do not attack');
  const dmg = r => { const a = arena(); const [x] = a.mon(); if (r) a.G.T.root(x, 5); a.G.T.dot(x, 'bleed', 100); const h = x.hp; a.run(1); return h - x.hp; };
  ok(dmg(1) / dmg(0) > 1.2, 'Rooted enemies take more DoT damage');
}
{
  const { G, B, mon } = arena(); B.boss = G.T.mkMon('snapjaw', 40, {}, 280, 0); B.boss.chapter = 1; B.boss.hp = B.boss.max = 1e9; B.mons = [];
  G.T.root(B.boss, 2);
  ok(Math.abs(B.boss.root - 1) < .01, 'Chapter bosses are Rooted half as long');
}
{
  const { G, mon, reacts } = arena(); const [a, b] = mon(2, 1e9);
  for (let i = 0; i < 4; i++) G.T.dot(a, 'burn', 50);
  for (let i = 0; i < 6; i++) G.T.dot(a, 'poison', 50);
  a.hp = 1; G.T.strike(a, 100, { noCrit: 1 });
  ok(reacts('wildfire') === 1 && G.stacks(b, 'burn') === K.wildfire, 'Wildfire jumps 2 Burn on death');
  ok(reacts('plague') === 1 && G.stacks(b, 'poison') === 3, 'Plague spreads half the Poison on death');
}
{
  const { G, mon, reacts } = arena(); const [m] = mon();
  for (let i = 0; i < 4; i++) G.T.dot(m, 'bleed', 100);
  const hp = m.hp, v = G.T.burst(m, 'bleed', 200);
  ok(reacts('rupture') === 1 && G.stacks(m, 'bleed') === 0 && v > 0 && hp - m.hp >= v * .99, 'Rupture cashes in every Bleed');
  for (let i = 0; i < 3; i++) G.T.dot(m, 'burn', 100);
  G.T.burst(m, 'burn', 120);
  ok(reacts('detonate') === 1, 'Detonate consumes Burn');
}
{
  const s = { cls: 'mage', adv: 'stormcaller', advSk: 1, sk: { arclance: { lv: 1, c: 0 }, thunderclap: { lv: 1, c: 0 } }, load: { basic: 'spark', core: 'thunderclap', flex: [null, null, null] } };
  const { G, mon, run } = arena(s); const ms = mon(3);
  ms.forEach(m => G.T.shock(m, 4)); G.B.hero.mana = 0;
  G.T.doCore('thunderclap', ms[0]); run(.5);
  ok(ms.every(m => !m.shock) && G.B.hero.mana >= 40 - 1, 'Thunderclap eats Shock for mana');
}
{
  const { G, B, mon } = arena({ cls: 'druid', load: { basic: 'claw', core: 'shift', flex: [null, null, null] }, sk: { claw: { lv: 1, c: 0 }, shift: { lv: 1, c: 0 } } });
  const [m] = mon();
  ok(B.form === 'bloom', 'Druids start in Bloom');
  G.T.doBasic('claw', m);
  ok(G.stacks(m, 'poison') === 1, 'Bloom claws Poison');
  G.T.doCore('shift', m);
  ok(B.form === 'bear' && B.primal === 1, 'Wild Shift moves into Bear and readies a Primal Strike');
  still();
  const a = G.T.strike(m, 100, { noCrit: 1 });
  B.form = 'bloom'; const b = G.T.strike(m, 100, { noCrit: 1 }); B.form = 'bear';
  ok(Math.abs(a / b - (1 + K.bearDmg / 100)) < .02, 'Bear form hits harder');
  Math.random = rand;
  G.T.doBasic('claw', m);
  ok(B.primal === 0 && G.stacks(m, 'bleed') === 1, 'Bear claws Bleed and spend the Primal Strike');
}
{
  const { G, B, mon, run } = arena({ cls: 'druid', adv: 'grovecaller', advSk: 1, load: { basic: 'seedburst', core: 'overgrowth', flex: [null, null, null] } });
  const ms = mon(2);
  G.T.healHero(G.st.hp * .2);
  ok(B.hero.sap > 0, 'Grovecaller overheal becomes Sap');
  const cap = G.st.hp * K.sapMax / 100; G.T.healHero(G.st.hp * 5);
  ok(Math.abs(B.hero.sap - cap) < 1, 'Sap caps at half max HP');
  const hp = ms[0].hp; G.T.doCore('overgrowth', ms[0]); run(.6);
  ok(B.hero.sap === 0 && hp > ms[0].hp && ms[0].root > 0, 'Overgrowth Roots and releases Sap');
}
{
  const { G, mon } = arena({ cls: 'warrior', load: { basic: 'hack', core: 'cleave', flex: [null, null, null] } });
  const [m] = mon(); G.T.dot(m, 'bleed', 10);
  ok(G.stacks(m, 'bleed') === 1, 'Hack path: Bleed applies');
}
{
  const old = Core.fresh(); delete old.kw; old.cls = 'warrior'; old.lvl = 30;
  old.sk.hound = { lv: 3, c: 1 }; old.sk.tonic = { lv: 1, c: 0 }; old.sk.hack = { lv: 2, c: 0 };
  old.load = { basic: 'hack', core: 'cleave', flex: ['hound', 'tonic', null] };
  old.runes = { 'hack:burn': { lv: 2, c: 0 }, 'hack:leech': { lv: 1, c: 0 } }; old.runeEq = { hack: 'hack:burn', cleave: 'cleave:leech' };
  old.tal = { brawn: 3, cry: 2 }; old.dust = 5; const sc = old.sChests;
  const G = Core.create(old), s = G.s;
  ok(!s.sk.hound && !s.sk.tonic, 'Migration removes cut skills');
  ok(s.sChests === sc + (1 + 1 + Core.copies(1) + Core.copies(2)) + 1, 'Migration refunds every copy as a skill chest');
  ok(s.load.flex[0] === null && s.load.flex[1] === null, 'Cut skills leave the loadout');
  ok(!s.runes['hack:burn'] && s.runes['hack:leech'] && s.dust === 5 + (1 + 1) * K.forgeCost, 'Removed runes come back as dust, kept runes stay');
  ok(!s.runeEq.hack && !s.runeEq.cleave, 'Equipped runes that are gone or unowned are cleared');
  ok(Object.keys(s.tal).length === 0 && s.kwNote && s.kwNote.tal, 'Talents reset with a note');
  ok(s.kw === 1, 'Save marked as migrated');
  const again = Core.create(JSON.parse(JSON.stringify(s)));
  ok(again.s.sChests === s.sChests && again.s.dust === s.dust, 'Migration runs once');
  const nu = Core.create(null);
  ok(nu.s.kw === 1 && !nu.s.kwNote, 'New saves skip migration');
}
{
  const base = arena({ cls: 'mage' }).G.st.burnP;
  const s = Core.fresh(); s.kw = 1; s.lvl = 60; s.cls = 'mage';
  for (const sl of Core.SLOTS.slice(0, 4)) s.eq[sl] = { id: 900 + Core.SLOTS.indexOf(sl), slot: sl, r: 2, ilvl: 40, z: 4, main: { k: sl === 'weapon' ? 'atk' : 'hp', v: 100 }, subs: [], name: 'Test' };
  const G = Core.create(s);
  ok(G.st.burnP - base === Core.ZSET[4].v2[1], 'Four Cinder pieces add Burn damage');
}
{
  still();
  const tick = o => { const { G, mon, ev, run } = arena(o); const [m] = mon(); G.T.dot(m, 'burn', 100); run(2); return ev.filter(e => e[0] === 'heroHit' && e[1].src === 'burn').reduce((a, e) => a + e[1].d, 0); };
  const plain = tick({ cls: 'mage' }), hot = tick({ cls: 'mage', tal: { kindle: 5 } });
  ok(hot > plain * 1.2, 'Burn talents make Burn ticks hit harder');
  Math.random = rand;
}
{
  const { G, mon, run } = arena({ cls: 'mage', pets: { emberpup: { lv: 5, c: 0 } }, petEq: ['emberpup', null] }); const [m] = mon();
  run(6);
  ok(G.stacks(m, 'burn') > 0, 'Ember Pup leaves Burn');
}
{
  const { G, mon, run } = arena({ cls: 'mage', pets: { stormferret: { lv: 5, c: 0 } }, petEq: ['stormferret', null] }); const [m] = mon();
  run(8);
  ok(m.shock > 0, 'Stormferret Shocks');
}
{
  still();
  const { G, mon } = arena({ cls: 'mage', sk: { frost: { lv: 3, c: 0 } }, runes: { 'frost:burn': { lv: 1, c: 0 } }, runeEq: { frost: 'frost:burn' } }); const [m] = mon();
  G.T.doBasic('frost', m);
  ok(G.stacks(m, 'burn') > 0 && m.chill > 0, 'Searing rune makes Frost Bolt Chill and Burn');
  Math.random = rand;
}
{
  still();
  const { G, mon, run, ev } = arena({ cls: 'archer', sk: { nock: { lv: 3, c: 0 } }, runes: { 'nock:chain': { lv: 1, c: 0 } }, runeEq: { nock: 'nock:chain' } }); const [a, b] = mon(2);
  G.T.doBasic('nock', a); run(.3);
  ok(a.shock > 0 && ev.some(e => e[0] === 'runeArc'), 'Arcing rune Shocks and arcs to a second enemy');
  Math.random = rand;
}
{
  const plain = arena({ cls: 'archer', sk: { thorn: { lv: 3, c: 0 } } }), [p] = plain.mon();
  plain.G.T.doBasic('thorn', p);
  const { G, mon } = arena({ cls: 'archer', sk: { thorn: { lv: 3, c: 0 } }, runes: { 'thorn:expose': { lv: 1, c: 0 } }, runeEq: { thorn: 'thorn:expose' } }); const [m] = mon();
  G.T.doBasic('thorn', m);
  ok(!(p.mark > 0) && m.mark > 0, 'Sundering rune Marks');
}
{
  const pet = (id, t = 8, n = 1) => { const a = arena({ cls: 'mage', pets: { [id]: { lv: 5, c: 0 } }, petEq: [id, null] }); const ms = a.mon(n); a.run(t); return { ...a, ms }; };
  { const { G, ms } = pet('thornback'); ok(G.stacks(ms[0], 'bleed') > 0, 'Thornback leaves Bleed'); }
  { const { G, ms } = pet('bogtoad'); ok(G.stacks(ms[0], 'poison') >= 2, 'Bogtoad leaves 2 Poison'); }
  { const { ev } = pet('rootling'); ok(ev.some(e => e[0] === 'root'), 'Rootling Roots its target'); }
  { const { B } = pet('shellguard'); ok(B.hero.ward > 0, 'Shellguard Shields the hero'); }
  { const { ev } = pet('rimefox'); ok(ev.some(e => e[0] === 'freeze'), 'Rimefox Chills fast enough to Freeze'); }
  { const { ms } = pet('nimbus', 8, 3); ok(ms.every(m => m.shock > 0), 'Nimbus Shocks every enemy'); }
}
{
  const s = Core.fresh(); s.pets = { thornback: { lv: 1, c: 0 }, bogtoad: { lv: 1, c: 0 }, rootling: { lv: 1, c: 0 } };
  s.petEq = ['thornback', 'rootling']; const mix = Core.stats(s);
  s.petEq = ['thornback', 'bogtoad']; const pair = Core.stats(s);
  ok(Core.petSet(s) === 'wild' && pair.bleedP - mix.bleedP === Core.PETSET.wild.v, 'Two Wild pets give the Wild pair bonus');
  s.petEq = ['thornback', null]; ok(!Core.petSet(s), 'One pet gives no pair bonus');
  ok(Object.keys(Core.PETS).every(id => Core.PETSET[Core.PETFAM[id]]), 'Every pet has a family');
  ok(Object.keys(Core.PETSET).every(f => Object.values(Core.PETFAM).filter(x => x === f).length >= 2), 'Every family has at least two pets');
}
{
  still();
  const { G, B, ev, mon, run, reacts } = arena({ cls: 'warrior', adv: 'hellknight', advSk: 1, load: { basic: 'hellslash', core: 'doomcleave', flex: [null, null, null] } });
  const [a, b, c] = mon(3);
  for (let i = 0; i < K.corrCap + 1; i++) G.T.corrupt(a);
  ok(a.corr === 0 && reacts('erupt') === 1, `Corruption caps at ${K.corrCap} and the next stack Erupts`);
  run(.2);
  ok(b.corr === K.corrSpread && c.corr === K.corrSpread && b.hp < b.max, 'An Eruption hits the other enemies and spreads Corruption');
  const [x, y] = mon(2); G.T.corrupt(x, 5);
  const hx = x.hp; G.T.strike(x, 100); const hy = y.hp; G.T.strike(y, 100);
  ok(Math.abs((x.max - hx) - (hx - x.hp)) > 0 && (hx - x.hp) / (hy - y.hp) > 1.1, 'Corrupted enemies take more from your hits');
  run(K.corrT + .5);
  ok(!(x.corr > 0), 'Corruption fades');
  const [z] = mon(); G.T.doBasic('hellslash', z);
  ok(z.corr === 1, 'Hellfire Slash adds Corruption');
  Math.random = rand;
}
{
  still();
  const { G, B, mon, run, reacts } = arena({ cls: 'druid', adv: 'necromancer', advSk: 1, load: { basic: 'gravebolt', core: 'corpseburst', flex: [null, null, null] } });
  const ms = mon(3, 50);
  const th = () => B.sums.filter(x => x.id === 'thrall').length;
  ms[0].raiseSure = 1; G.T.kill(ms[0]);
  ok(th() === 1, 'A slain foe rises as a thrall');
  G.T.raise(20);
  ok(th() === K.thrallMax, `Thralls cap at ${K.thrallMax}`);
  const [m] = mon(1, 1e9);
  const hp = m.hp; G.T.doCore('corpseburst', m); run(1);
  ok(th() === K.thrallMax - 3 && reacts('sacrifice') === 1 && m.hp < hp, 'Corpse Explosion sacrifices thralls to hit every enemy');
  G.T.sacrifice(99, 10, { src: 'corpseburst' }); run(1);
  const h0 = B.hero.hp; G.T.doCore('corpseburst', m); run(1);
  ok(B.hero.hp < h0, 'With no thralls, Corpse Explosion costs HP');
  G.T.raise(2); run(K.thrallT + 1);
  ok(th() === 0, 'Thralls crumble after a while');
  ok(B.form === 'bloom', 'Two Core casts leave Wraith form again');
  G.T.doCore('corpseburst', m);
  ok(B.form === 'wraith', 'Necromancer Core skills shift into Wraith, never Bear');
  still();
  const a = G.T.strike(m, 100, { noCrit: 1 });
  B.form = 'bloom'; const b = G.T.strike(m, 100, { noCrit: 1 }); B.form = 'wraith';
  ok(Math.abs(a / b - (1 + K.wraithDmg / 100)) < .02, 'Wraith form hits harder');
  Math.random = rand;
}
if (bad) { console.error(bad + ' failed'); process.exit(1); }
console.log('all keyword checks passed');
