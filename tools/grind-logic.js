const path = require('path');
const Core = require(path.resolve(__dirname, '..', 'game.js'));
const K = Core.K, DAY = 864e5;
let bad = 0;
const ok = (c, m) => { if (!c) { bad++; console.error('FAIL', m); } else console.log('ok  ', m); };
const game = o => { const s = Core.fresh(); s.lvl = 40; s.stage = 30; s.best = 30; Object.assign(s, o); const G = Core.create(s), ev = []; G.on((t, d) => ev.push([t, d])); return { G, s: G.s, ev }; };
const run = (G, ev, types, sec = 120, ez) => { for (let i = 0; i < sec * 20; i++) { if (ez && G.B.boss) { G.B.boss.hp = Math.min(G.B.boss.hp, 1); G.B.boss.shellT = 0; G.B.boss.shield = 0; G.B.boss.atk = 0; G.B.mons.forEach(m => { m.atk = 0; }); G.B.hero.hp = G.st.hp; } G.step(.05); if (ev.some(e => types.includes(e[0]))) return ev.find(e => types.includes(e[0])); } return null; };

{
  const { G, s, ev } = game({});
  s.best = 29; ok(!G.startDun('rune', 1), 'rune vault opens at stage 30'); s.best = 30;
  ok(!G.startDun('forge', 2), 'cannot skip to an uncleared level');
  ok(G.sweepDun('forge') === null, 'nothing to sweep before a clear');
  s.best = 15; ok(!G.startDun('forge', 1), 'ember forge is locked below stage 20');
  s.best = 30;
  G.st.atk; s.train.atk = 4000; s.train.hp = 4000; G.recalc();
  ok(G.startDun('forge', 1), 'start ember forge level 1');
  const e = run(G, ev, ['dunWin', 'dunFail']);
  ok(e && e[0] === 'dunWin' && s.embers === K.dunEmb, `level 1 win pays ${K.dunEmb} embers (got ${s.embers})`);
  ok(G.dunLeft('forge') === K.dunTries - 1 && G.dunState().best.forge === 1, 'a win uses an attempt and records the level');
  const o = G.sweepDun('forge'); ok(o && o.embers === K.dunEmb && G.dunLeft('forge') === 0, 'sweep pays the best level and uses an attempt');
  ok(G.sweepDun('forge') === null && !G.startDun('forge', 1), 'no attempts left after two');
  s.dun.day = 'old'; ok(G.dunLeft('forge') === K.dunTries && G.dunState().best.forge === 1, 'attempts reset each day, best level stays');
}
{
  const { G, s, ev } = game({});
  s.train.atk = 0; s.train.hp = 0; G.recalc();
  G.dunState().best.pet = 19; s.dun.used = {};
  ev.length = 0; ok(G.startDun('pet', 20), 'start a level far above the hero');
  const e = run(G, ev, ['dunWin', 'dunFail']);
  ok(e && e[0] === 'dunFail' && G.dunLeft('pet') === K.dunTries, 'a loss does not use an attempt');
}
{
  const { G, s, ev } = game({ best: 149 });
  ok(!Core.riftOpen(s) && !G.startRift(), 'rift is locked before the stage 150 boss');
  const g2 = game({ best: 150 }); ok(Core.riftOpen(g2.s), 'an old save that beat stage 150 has the rift open');
  s.best = 150; s.won = 1; s.train.atk = 6000; s.train.hp = 6000; G.recalc();
  G.setRiftAuto(true);
  for (let i = 0; i < 200 && !(G.B.boss && G.B.boss.trial); i++) G.step(.05);
  ok(G.B.boss && G.B.boss.trial && G.B.boss.trial.f === 1, 'auto-climb starts floor 1');
  G.B.boss.hp = 1; G.B.boss.atk = 0;
  const e = run(G, ev, ['riftWin', 'riftFail']);
  G.setRiftAuto(false);
  ok(e && e[0] === 'riftWin' && s.rift.best === 1, 'rift floor 1 cleared');
  ok(G.riftNext() === 2, 'next rift floor is 2');
  Object.assign(s.rift, { best: 9, top: 9, got: 5 });
  ok(Core.riftBoss(10) && !Core.riftBoss(9), 'every 5th floor is a boss');
  ok(Core.riftHpM(11) > Core.riftHpM(10), 'rift foes grow every floor');
  const w = Core.riftWeek(), m = Core.riftMods(w), m2 = Core.riftMods(w + 1);
  ok(m.foe.id !== m2.foe.id && m.boon.id !== m2.boon.id, 'weekly modifiers change every week');
  ok(Core.riftEnds() - Date.now() <= 7 * DAY && Core.riftEnds() > Date.now(), 'the rift week ends within 7 days');
  Object.assign(s.rift, { wk: w - 1, best: 30, top: 30 });
  const R = G.riftState(); ok(R.wk === w && R.best === 0 && R.from === Math.floor(30 * K.riftKeep / 100), 'a new week resets the weekly best and starts from half the best ever');
}
{
  const { G, s } = game({ gold: 1e12, embers: 1e5, curse: 1e5, curseOn: 1 });
  const it = Core.rollItem(s, 30, 'weapon', 4); s.eq.weapon = it; G.recalc();
  const a0 = G.st.atk;
  ok(G.enhance('weapon') && s.enh.weapon === 1 && G.st.atk > a0, 'enhance raises ATK');
  for (let i = 0; i < 30; i++) G.enhance('weapon');
  ok(s.enh.weapon === K.enhMax && !G.enhance('weapon'), `enhance stops at +${K.enhMax}`);
  const it2 = Core.rollItem(s, 30, 'weapon', 4); s.eq.weapon = it2; G.recalc();
  ok(Core.enhMul(s, 'weapon') === 1 + K.enhMax * K.enhStep / 100, 'enhancement stays with the slot');
  const keep = { ...it2.subs[1] }, emb = s.embers, ce = s.curse;
  for (let i = 0; i < 6; i++) G.reroll('weapon', 1);
  ok(it2.subs[1].k === keep.k && it2.subs[1].v === keep.v, 'a locked stat survives rerolls');
  ok(emb - s.embers === 6 * K.rerollEmb * it2.r && ce - s.curse === 6 * K.lockCe, 'reroll with a lock costs embers and cursed energy');
  const ce2 = s.curse; G.reroll('weapon', null); ok(s.curse === ce2, 'reroll without a lock costs no cursed energy');
  const c = G.craft(2, 'ring'); ok(c && c.z === 2 && c.slot === 'ring' && c.r >= 3 && s.pending === c, 'craft makes an Epic or better piece of the chosen set');
  ok(G.craft(1, 'ring') === null, 'one crafted item at a time');
  s.pending = null; ok(G.craft(Core.craftZones(s), 'ring') === null, 'cannot craft a set from a zone not reached');
  s.snacks = K.snackCost; const pid = Object.keys(Core.PETS)[0]; s.pets[pid] = { lv: 1, c: 0 };
  ok(G.feedPet(pid) && s.snacks === 0, 'feeding uses snacks');
}
{
  const now = Date.now(), { G, s } = game({ best: 1, stage: 1 });
  G.dayCheck();
  ok(s.jour && Core.jday(s, now) === 1 && Core.jourOpen(s, now), 'journey starts on day 1');
  ok(Core.jpts(s, now) === 0 && G.claimJour(0) === null, 'no journey reward before points');
  s.tot.kills += 100; s.best = 5;
  ok(Core.jpts(s, now) === 2 * K.jourPts, 'finished day 1 tasks give points');
  const day2 = Core.JTASKS.find(t => t.d === 2 && t.v === 'stage'); s.best = 10;
  ok(!Core.jdone(s, day2, now), 'day 2 tasks wait for day 2');
  s.jour.day0 -= 1; ok(Core.jdone(s, day2, now), 'day 2 opens the next day');
  s.jour.day0 -= 6; for (const k of ['kills', 'chests', 'skills', 'spins', 'daily', 'dun', 'enh', 'reroll', 'craft', 'claims', 'hatch']) s.tot[k] = 1e6; Object.assign(s, { best: 200, chestLv: 20, tower: 50, cls: 'warrior' });
  ok(Core.jpts(s, now) === Core.JTASKS.length * K.jourPts, 'all tasks done gives every point');
  for (let i = 0; i < Core.JMILES.length - 1; i++) G.claimJour(i);
  const o = G.claimJour(Core.JMILES.length - 1);
  ok(o && s.cos.own['aura:dawn'] && o.it && o.it.r === 5, 'final milestone gives First Light and a Mythic weapon');
  ok(!Core.jourOpen(s, now), 'journey closes once every reward is claimed');
  const g2 = game({}); g2.G.dayCheck(); g2.s.jour.day0 -= K.jourDays; ok(!Core.jourOpen(g2.s), `journey closes after ${K.jourDays} days`);
}
{
  const { G, s } = game({});
  G.dayCheck();
  ok(s.cal.n === 1 && G.claimCal() && G.claimCal() === null, 'one calendar reward per login day');
  s.cal.last -= 1; G.calState(); ok(s.cal.n === 2 && G.claimCal(), 'a new day unlocks the next reward');
  s.cal.last -= 5; G.calState(); ok(s.cal.n === 3, 'missed days do not skip ahead or reset');
  ok(Core.CAL.length === 28 && Core.CAL[27].tix >= 10, 'day 28 is the biggest reward');
}
{
  ok(Core.K.towerMax === 200 && Core.towerN(60) === 94, 'tower has 200 floors and the first 60 are unchanged');
  let smooth = true; for (let f = 61; f <= 200; f++) { const r = Core.towerHpM(f) * Core.curves.mhp(Core.towerN(f)) / (Core.towerHpM(f - 1) * Core.curves.mhp(Core.towerN(f - 1))); if (!(r > 1 && r < 1.6)) smooth = false; }
  ok(smooth, 'tower foes grow smoothly every floor from 61 to 200');
  ok([70, 80, 100, 200].every(Core.radFloor) && ![60, 65, 71].some(Core.radFloor), 'Radiant gear on every 10th floor from 70');
  const { G, s, ev } = game({ best: 150, stage: 150, tower: 69 });
  G.startTower(); for (let i = 0; i < 400 && !G.B.boss; i++) G.step(.05);
  run(G, ev, ['towerWin', 'towerFail'], 120, 1);
  const it = s.pending;
  ok(s.tower === 70 && it && it.r === 7 && it.slot === 'weapon' && it.subs.length === 7, 'floor 70 gives a Radiant weapon with seven bonus stats');
  G.equip(); const cp = G.st.cp;
  const c = Core.rollItem(s, 150, 'weapon', 6); s.pending = c;
  ok(Core.TUNABLE.RMULT[7] > Core.TUNABLE.RMULT[6], 'Radiant main stat beats Cursed');
  G.sell();
  Object.assign(s, { tower: 79 }); G.startTower(); for (let i = 0; i < 400 && !G.B.boss; i++) G.step(.05);
  s.pending = Core.rollItem(s, 150, 'ring', 2); ev.length = 0;
  run(G, ev, ['towerWin', 'towerFail'], 120, 1);
  ok(s.radQ.length === 1 && s.radQ[0].slot === 'armor', 'a Radiant piece waits while another item is pending ' + JSON.stringify([s.tower, s.radQ.map(i => i.slot), ev.map(e => e[0]).filter(t => /tower|rad/.test(t))]));
  G.sell(); G.step(.05); ok(s.pending && s.pending.r === 7, 'the waiting Radiant piece shows next');
  G.equip();
  const hp0 = G.st.hp; s.eq.belt = Object.assign(Core.rollItem(s, 150, 'belt', 7), { pow: 'belt' }); G.recalc();
  G.challenge(); for (let i = 0; i < 400 && !G.B.boss; i++) G.step(.05);
  if (G.B.boss) { G.B.boss.atk = G.st.hp * 50; G.B.hero.hp = 10; ev.length = 0; for (let i = 0; i < 200 && !ev.some(e => e[0] === 'radiant' && e[1].k === 'undying'); i++) G.step(.05); }
  ok(ev.some(e => e[0] === 'radiant' && e[1].k === 'undying'), 'the Radiant belt saves the hero once');
  const lost = game({ best: 150, stage: 150, tower: 84 });
  ok(lost.s.pending && lost.s.pending.r === 7 && lost.s.radQ.length === 1 && lost.s.pending.slot !== lost.s.radQ[0].slot, 'a save past floor 80 without its Radiant pieces gets them back in different slots');
  const again = Core.create(JSON.parse(JSON.stringify(lost.s)));
  ok(again.s.radQ.length === 1, 'the Radiant repair only runs once');
}
{
  const L = Core.SD.LIST || Object.values(Core.SD.byId);
  let txt = true;
  for (const c in Core.CPOW) for (const sl of Core.SLOTS) { const p = Core.powOf({ cls: Core.ADV[c].of, adv: c }, sl), d = p && p.d(); if (!p || !p.n || !d || /undefined|NaN/.test(d)) txt = false; }
  ok(txt, 'all 64 class Radiant powers have a name and a description');
  ok(Core.powOf({ cls: 'mage', adv: 'pyromancer' }, 'weapon').n === 'Kindling' && Core.powOf({ cls: 'warrior', adv: null }, 'weapon').n === 'Echo', 'powers follow the advanced class, with the universal set as fallback');
  const errs = [];
  for (const c in Core.CPOW) {
    const cls = Core.ADV[c].of, mine = L.filter(x => x.adv === c), sk = {};
    mine.forEach(x => { sk[x.id] = { lv: 5, c: 0 }; });
    const load = { basic: mine.find(x => x.cat === 'Basic').id, core: mine.find(x => x.cat === 'Core').id, flex: mine.filter(x => x.cat !== 'Basic' && x.cat !== 'Core').slice(0, 3).map(x => x.id) };
    while (load.flex.length < 3) load.flex.push(null);
    const { G, s, ev } = game({ cls, adv: c, best: 150, stage: 150, lvl: 150, sk, load, farm: false });
    s.train.atk = s.train.hp = 3000;
    for (const sl of Core.SLOTS) s.eq[sl] = Object.assign(Core.rollItem(s, 150, sl, 7), { pow: sl });
    G.recalc();
    try {
      G.challenge(); for (let i = 0; i < 400 && !G.B.boss; i++) { G.B.mons.forEach(m => m.hp = 0); G.step(.05); }
      for (let i = 0; i < 600 && G.B.boss; i++) { G.B.boss.hp = G.B.boss.max; G.B.hero.hp = Math.max(G.B.hero.hp, G.st.hp * .3); G.B.timer = 99; G.step(.05); }
      for (let i = 0; i < 600 && !ev.some(e => e[0] === 'radiant' && e[1].k === 'undying'); i++) { if (!G.B.boss) break; G.B.boss.atk = G.st.hp * 10; G.B.hero.hp = Math.min(G.B.hero.hp, 1); G.B.hero.ward = 0; G.step(.05); }
      if (!ev.some(e => e[0] === 'radiant' && e[1].k === 'undying')) errs.push(c + ' belt did not save');
    } catch (e) { errs.push(c + ': ' + e.message); }
  }
  ok(!errs.length, 'every class fights a boss in a full Radiant set ' + errs.join('; '));
  const g = game({ cls: 'mage', adv: 'pyromancer', best: 150, stage: 150, lvl: 150 });
  g.s.eq.weapon = Object.assign(Core.rollItem(g.s, 150, 'weapon', 7), { pow: 'weapon' }); g.G.recalc();
  g.G.challenge(); for (let i = 0; i < 400 && !g.G.B.mons.length; i++) g.G.step(.05);
  const m = g.G.B.mons[0], n0 = (m.dots || []).filter(d => d.kind === 'burn').length;
  g.G.T.doBasic('frost', m);
  ok((m.dots || []).filter(d => d.kind === 'burn').length === n0 + 1, 'the Pyromancer Radiant weapon adds a Burn to every Basic attack');
}
{
  const { G, s } = game({ cls: 'warrior', adv: 'paladin', best: 99, lvl: 120, eggs: 4, snacks: 7, tix: 30, pets: { pup: { lv: 3, c: 0 } }, petEq: ['pup', null], cal: { last: 5, n: 3, got: 1 }, curse: 500, dust: 9 });
  s.cos.own['aura:ember'] = 1; s.cos.aura = 'ember'; s.ach.kills = 2;
  ok(Core.heroSlots([s]) === 1, 'no extra hero slot before stage 100');
  s.best = 100; ok(Core.heroSlots([s]) === 2, 'stage 100 opens a second slot');
  const h = Core.newHero('archer', s);
  ok(h.cls === 'archer' && h.stage === K.heroStage && h.best === K.heroStage && h.lvl === K.heroLv && h.cid && h.cid !== s.cid, 'a new hero starts at stage 10 with its own id and class');
  ok(Core.SLOTS.every(sl => h.eq[sl]) && h.chests === K.heroChests, 'a new hero gets a starter set and chests');
  ok(h.eggs === 4 && h.snacks === 7 && h.tix === 30 && h.pets.pup && h.cal.n === 3 && h.cos.own['aura:ember'], 'pets, eggs, snacks, tickets, calendar and owned cosmetics are shared');
  ok(!h.curse && !h.dust && !Object.keys(h.ach).length && !h.cos.aura && h.gold === 0, 'cursed energy, rune dust, achievements and worn cosmetics stay with each hero');
  h.pets.owl = { lv: 1, c: 0 }; h.eggs = 1;
  const back = Core.share(h, JSON.parse(JSON.stringify(s)));
  ok(back.pets.owl && back.eggs === 1 && back.petEq[0] === 'pup' && back.curse === 500, 'switching back brings shared items and keeps the hero\'s own');
  h.pets = {}; ok(Core.share(h, JSON.parse(JSON.stringify(s))).petEq[0] === null, 'an equipped pet that is gone gets unequipped');
  const all = [s, h];
  ok(Core.advTaken(all, h).join() === 'paladin' && Core.clsOpen([s, h, Core.newHero('warrior', s)]).includes('warrior') && !Core.clsOpen([s, h, Core.newHero('warrior', s), Core.newHero('warrior', s)]).includes('warrior'), 'one of each advanced class: three warriors at most');
  const w = Core.create(Core.newHero('warrior', s)); w.s.best = 30;
  w.pickAdv('paladin', Core.advTaken([s, w.s], w.s)); ok(!w.s.adv, 'an advanced class another hero has is refused');
  w.pickAdv('berserker', Core.advTaken([s, w.s], w.s)); ok(w.s.adv === 'berserker', 'the free advanced class can be picked');
  const many = Object.keys(Core.ADV).map(() => ({ best: 150 }));
  ok(Core.heroSlots(many) === Object.keys(Core.ADV).length, 'slots stop at one per advanced class');
}
{
  const R = Core.RASC, L = Core.SD.LIST.filter(x => x.r === 7);
  ok(Object.keys(R).length === 10 && Object.keys(Core.ASC).every(a => Core.rascOf(a)), 'every ascension has a Radiant ascension');
  ok(L.length === 30 && Object.keys(R).every(a => ['Basic', 'Core', 'Ultimate'].every(c => L.some(x => x.rasc === a && x.cat === c))), 'each Radiant ascension has a Radiant Basic, Core and Ultimate');
  ok(L.every(x => Core.SD.RUNESET[x.id] && Core.SD.desc(x, 1).length > 20), 'Radiant skills have runes and text');
  ok(Object.keys(R).every(a => Core.TAL[a] && Core.TAL[a].length === 4), 'each Radiant ascension has a talent branch');
  const { G, s, ev } = game({ cls: 'mage', adv: 'pyromancer', asc: 'emberlord', best: 109, stage: 109, lvl: 150, tower: 112 });
  G.pickRasc('phoenixking'); ok(!s.rasc, 'Radiant ascension waits for stage 110');
  s.best = 110; G.pickRasc('thunderking'); ok(!s.rasc, 'only the Radiant ascension of your own ascension');
  const cp = G.st.atk; G.pickRasc('phoenixking');
  ok(s.rasc === 'phoenixking' && Core.className(s) === 'Phoenix King' && G.st.atk > cp, 'Radiant ascension applies and raises ATK');
  ok(s.load.basic === 'solarflare' && s.load.core === 'supernova' && s.load.flex.includes('rebirth'), 'Radiant skills are equipped right away');
  const cop = id => { const o = s.sk[id]; let n = o.c; for (let l = 1; l < o.lv; l++) n += Core.copies(l); return n; };
  const got = ['solarflare', 'supernova', 'rebirth'].reduce((a, id) => a + cop(id), 0);
  ok(got === 10 * K.rsCopy + 2 * K.rsCopyBoss && s.rsF === 112, 'floors 101 to 112 already cleared count toward Radiant skill copies');
  ok(Array.from({ length: 200 }, () => { const g = Core.create(JSON.parse(JSON.stringify(s))); g.s.sChests = 1; const r = g.openSkillChest(); return r && Core.SD.byId[r.id].r === 7; }).every(x => !x), 'skill chests never drop Radiant skills');
  s.tower = 115; const c2 = G.rsCatch(); ok(Object.values(c2).reduce((a, b) => a + b, 0) === 2 * K.rsCopy + K.rsCopyBoss && !G.rsCatch(), 'new floors past 100 add copies once');
  const g2 = game({ cls: 'warrior', adv: 'paladin', asc: 'dawnguard', rasc: 'sunseraph', best: 120, stage: 120, lvl: 150 });
  g2.s.load.flex = ['seraphim', null, null]; g2.G.recalc();
  g2.G.challenge(); for (let i = 0; i < 400 && !g2.G.B.mons.length && !g2.G.B.boss; i++) g2.G.step(.05);
  g2.G.T.tryCast('seraphim'); g2.G.B.hero.hp = 1; g2.G.B.hero.ward = 0;
  for (let i = 0; i < 40; i++) { const f = g2.G.B.mons.concat(g2.G.B.boss || []); f.forEach(m => m.atk = g2.G.st.hp * 5); g2.G.step(.05); }
  ok(g2.G.B.hero.hp >= 1 && !g2.ev.some(e => e[0] === 'heroDie'), 'Seraphic Descent keeps you above 1 HP');
  const base = Core.stats(g2.s).radDmg;
  ok(base >= 15, 'Radiant ascension adds Radiant skill damage');
}
{
  const Z = Core.ZONES.slice(Core.CLIMB / 10);
  ok(Core.ZONES.length === 30 && Core.MAXSTAGE === 300 && Z.every(z => z.hz && z.mons.every(k => Core.MON[k]) && Core.MON[z.boss] === undefined), 'thirty zones, the hell ones with hazards and known monsters');
  ok(new Set(Core.ZONES.flatMap(z => z.mons)).size === 150 && Z.every(z => z.mons.some(k => Core.MON[k].dm)), 'every hell zone has demonic monsters and no monster repeats');
  ok(Core.ZSET.length === 30 && Core.curves.mhp(300) / Core.curves.itemBase('atk', 300) < 5 * Core.curves.mhp(150) / Core.curves.itemBase('atk', 150), 'hell growth tracks gear');
  ok(Core.towerN(Core.K.towerTop + 5) === 150 && Core.riftFoe(80).bg && Core.ZONES.slice(0, 15).some(z => z.bg === Core.riftFoe(80).bg), 'tower and Rift stay in the first fifteen zones');
  const soft = g => { for (const m of g.B.mons) { if (m.dm === 'ward' && m.shield > 0) seen.ward = 1; if (!m.soft) { m.soft = 1; m.atk = 0; m.hp = Math.min(m.hp, 1); m.max = 2; m.shield = Math.min(m.shield || 0, 1); } } g.B.hero.hp = g.st.hp; };
  const seen = {};
  const { G, s, ev } = game({ stage: 155, best: 155, lvl: 260 });
  for (let i = 0; i < 2400 && !ev.some(e => e[0] === 'hazard'); i++) { G.step(.05); soft(G); }
  ok(ev.some(e => e[0] === 'hazardWarn') && ev.some(e => e[0] === 'hazard' && e[1].k === 'strike'), 'Fallen Spire hazards warn, then strike');
  const g2 = game({ stage: 25, best: 25 }); for (let i = 0; i < 2400; i++) g2.G.step(.05);
  ok(!g2.ev.some(e => e[0] === 'hazardWarn'), 'no hazards before the descent');
  for (const st of [162, 175, 198, 214, 238, 245, 254, 285, 294]) {
    const g = game({ stage: st, best: st, lvl: 300 });
    for (let i = 0; i < 4000; i++) { g.G.step(.05); for (const m of g.G.B.mons) if (m.dm === 'drain' || m.dm === 'brand') m.atk = 1; soft(g.G); }
    for (const [t, d] of g.ev) { if (t === 'monRise') seen.rise = 1; if (t === 'monDrain') seen.drain = 1; if (t === 'heroBrand') seen.brand = 1; if (t === 'monSplit' && d.imps) seen.imps = 1; if (t === 'spawn' || t === 'kill') { if (d.m && d.m.dm === 'ward') seen.ward = 1; } }
  }
  ok(['rise', 'drain', 'brand', 'imps', 'ward'].every(k => seen[k]), 'every demonic trait shows up: ' + Object.keys(seen).join(' '));
  const f = game({ stage: 300, best: 299, lvl: 400 });
  f.G.B.wantBoss = true; f.G.B.wave = Core.K.waves; f.G.B.phase = 'walk'; f.G.B.t = 0;
  for (let i = 0; i < 400 && f.G.B.phase !== 'boss'; i++) { f.G.step(.05); if (f.G.B.boss) f.G.B.boss.atk = 0; }
  const b = f.G.B.boss; ok(b && b.k === 'malgrath', 'stage 300 brings Malgrath');
  b.hp = 1; for (let i = 0; i < 400 && !f.ev.some(e => e[0] === 'bossReborn'); i++) { b.shield = 0; b.dr = 0; f.G.step(.05); f.G.B.hero.hp = f.G.st.hp; f.G.B.mons.forEach(m => m.atk = 0); }
  ok(f.ev.some(e => e[0] === 'bossReborn') && f.G.B.boss === b && b.hp > b.max * .3, 'Malgrath rises once');
  b.hp = 1; b.shield = 0; b.atk = 0; for (let i = 0; i < 200 && f.G.B.boss; i++) { f.G.step(.05); f.G.B.hero.hp = f.G.st.hp; if (f.G.B.boss) { f.G.B.boss.hp = Math.min(f.G.B.boss.hp, 1); f.G.B.boss.shield = 0; } }
  ok(f.s.hellWon && f.ev.some(e => e[0] === 'finale') && Core.FINALE.every(x => f.s.cos.own[x]), 'beating Malgrath ends the descent and grants the exclusive cosmetics');
  ok(Core.FINALE.every(x => { const [t, id] = x.split(':'); return !Core.exOk(f.s, t, id); }), 'finale cosmetics cannot be bought');
}
if (bad) { console.error(bad + ' failed'); process.exit(1); }
console.log('all passed');
