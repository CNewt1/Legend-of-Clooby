const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const Core = require(ROOT + '/game.js');
if (process.env.TUNE) Core.tune(JSON.parse(process.env.TUNE));
const SD = Core.SD;
let seed = 1, SEED = 99; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647; Math.random = rnd;

const BUILDS = [
  ['Paladin Radiant', 'warrior', 'paladin', ['smite', 'aegis', 'dawn', 'quake', 'squire'], ['sunlance', 'verdict', 'sunhalo', 'dawn', 'squire'], ['brawn', 'hide', 'grit', 'bulw', 'jugg', 'radiant', 'bulwark', 'dawnw', 'solar', 'undying', 'zenith']],
  ['Berserker Bleed', 'warrior', 'berserker', ['maul', 'whirl', 'rage', 'quake', 'squire'], ['cleaver', 'skullsplit', 'rampage', 'rage', 'squire'], ['brawn', 'blood', 'gash', 'jugg', 'bloodl', 'wild', 'redmist', 'carnage', 'frenzy', 'savage']],
  ['Sharpshooter Mark', 'archer', 'sharpshooter', ['snipe', 'mark', 'volley', 'pierce', 'fox'], ['falcon', 'starpierce', 'comet', 'volley', 'fox'], ['keen', 'hunt', 'sharp', 'deadeye', 'steady', 'hair', 'pinpt', 'quivm', 'talon', 'eagle', 'starf']],
  ['Warden Venom', 'archer', 'warden', ['vine', 'stag', 'grove', 'fox', 'hawk'], ['thornvolley', 'moonpack', 'bloom', 'grove', 'fox'], ['feet', 'venom', 'virul', 'deadeye', 'oldgr', 'nettle2', 'pack', 'wildb', 'nettle', 'alpha']],
  ['Pyromancer Burn', 'mage', 'pyromancer', ['scorch', 'pyre', 'phoenix', 'meteor', 'golem'], ['magma', 'firepillar', 'cataclysm', 'phoenix', 'golem'], ['might', 'kindle', 'quick', 'arch', 'kindle2', 'fanned', 'phxh', 'magmah', 'ignite', 'sunb']],
  ['Pyromancer Frost', 'mage', 'pyromancer', ['frost', 'glacier', 'phoenix', 'meteor', 'golem'], ['frost', 'glacier', 'cataclysm', 'meteor', 'golem'], ['might', 'rime', 'quick', 'arch', 'fanned', 'kindle2', 'phxh', 'ignite', 'magmah', 'sunb']],
  ['Stormcaller Shock', 'mage', 'stormcaller', ['jolt', 'tempest', 'eye', 'moon', 'golem'], ['arclance', 'thunderclap', 'stormcrown', 'eye', 'golem'], ['focus', 'static', 'quick', 'arch', 'charged', 'static2', 'thund', 'overl', 'conduit', 'crownt']],
  ['Moonfang Feral', 'druid', 'moonfang', ['moonclaw', 'feralleap', 'bloodmoon', 'stampede', 'treant'], ['eclipseclaw', 'lunarmaul', 'eclipse', 'bloodmoon', 'treant'], ['wildg', 'mauler', 'primal', 'heartg', 'lunar', 'frenzy2', 'howl', 'umbral', 'devour', 'blackm']],
  ['Grovecaller Sap', 'druid', 'grovecaller', ['seedburst', 'overgrowth', 'eldertreant', 'treant', 'barkskin'], ['sapbolt', 'worldroot', 'verdant', 'eldertreant', 'treant'], ['fur', 'thornb', 'droot', 'heartg', 'sapw', 'thicket', 'elderc', 'amber', 'worldv', 'eldst']],
  ['Hell Knight Corrupt', 'warrior', 'hellknight', ['hellslash', 'doomcleave', 'hellgate', 'quake', 'squire'], ['dreadblade', 'soulrend', 'dreadaura', 'hellgate', 'squire'], ['brawn', 'blood', 'gash', 'jugg', 'brimst', 'rot', 'doomb', 'dread', 'harvest', 'enddays']],
  ['Necromancer Thralls', 'druid', 'necromancer', ['gravebolt', 'corpseburst', 'raisedead', 'treant', 'barkskin'], ['lichtouch', 'deathpact', 'bonecolossus', 'raisedead', 'treant'], ['fur', 'thornb', 'droot', 'heartg', 'gravec', 'bones', 'blight', 'phyl', 'host', 'wither']]
];
const STAGES = (process.env.STAGES || '50,100,150').split(',').map(Number);
const SKLV = { 50: 5, 100: 8, 150: 10 };

function gear(stage, acc) {
  const src = [120, 115, 110, 100, 50].find(n => n <= stage && fs.existsSync(`${OUT}/snap_${acc}_${n}.json`));
  const a = JSON.parse(fs.readFileSync(`${OUT}/snap_${acc}_${src}.json`, 'utf8'));
  a.lvl += stage - src; a.stage = a.best = stage;
  const g = Core.create(a);
  for (const sl in g.s.eq) { const it = g.s.eq[sl]; if (it && it.ilvl < stage) { it.main.v *= Math.pow(Core.K.itemGrow, stage - it.ilvl); it.ilvl = stage; } }
  return JSON.parse(JSON.stringify(g.s));
}
function save(b, stage, eq, runes) {
  const [, cls, adv, kit, akit, pref] = b;
  const s = JSON.parse(JSON.stringify(eq)); s.cls = cls; s.adv = adv; s.advSk = true; s.classAsk = s.advAsk = true;
  s.stage = stage; s.best = stage; s.farm = true; s.retry = false; s.kw = 1; s.sk = {}; s.asc = null; s.pending = null;
  if (stage >= Core.K.ascStage) { s.asc = Core.ascOf(adv); s.ascAsk = true; }
  const k = s.asc ? akit : kit, lv = SKLV[stage] || 8;
  for (const id of k) s.sk[id] = { lv, c: 0 };
  s.load = { basic: k[0], core: k[1], flex: k.slice(2) };
  s.runes = {}; s.runeEq = {};
  for (const id in runes) if (runes[id]) { s.runes[runes[id]] = { lv: Math.min(5, Math.ceil(stage / 30)), c: 0 }; s.runeEq[id] = runes[id]; }
  s.tal = {};
  const tl = Core.talsOf(s), pts = Core.talPts(s);
  const spent = () => Core.talSpent(s);
  for (let guard = 0; guard < 400 && spent() < pts; guard++) {
    const ok = tl.filter(x => (s.tal[x.id] || 0) < x.max && spent() >= (Core.TIERNEED[x.t] || 0));
    const n = ok.filter(x => pref.includes(x.id)).sort((a, b) => pref.indexOf(a.id) - pref.indexOf(b.id))[0] || ok.sort((a, b) => b.t - a.t)[0];
    if (!n) break; s.tal[n.id] = (s.tal[n.id] || 0) + 1;
  }
  return s;
}
function boss(s, imm) {
  seed = SEED; const g = Core.create(JSON.parse(JSON.stringify(s))); let died = false;
  const by = {}; g.on((t, d) => { if (t === 'heroDie') died = true; if (imm && t === 'heroHit' && d.m === g.B.boss) by[d.src || 'basic'] = (by[d.src || 'basic'] || 0) + d.d; });
  g.B.wantBoss = true; g.B.wave = Core.K.waves; g.B.phase = 'walk'; g.B.t = 0;
  for (let i = 0; i < 400 && !g.B.boss; i++) g.step(.05);
  const m = g.B.boss; if (!m) return { dps: 0, ttd: 0 };
  for (let i = 0; i < 400 && g.B.phase !== 'boss'; i++) g.step(.05);
  if (imm) m.atk = 0;
  const win = g.B.timer, mhp = m.max; m.max *= 1000; m.hp = m.max; let dmg = 0, t = 0, last = m.hp;
  while (t < win - .05) {
    if (imm) { g.B.hero.hp = Math.max(g.B.hero.hp, g.st.hp * .5); for (const x of g.B.mons) x.atk = 0; }
    g.step(.05); t += .05;
    dmg += Math.max(0, last - m.hp); last = m.hp;
    if (!imm && (died || g.B.boss !== m)) break;
  }
  const tot = Object.values(by).reduce((a, b) => a + b, 0) || 1;
  return { dps: dmg / t, t, mhp, win, by: Object.entries(by).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([k, v]) => k + ' ' + Math.round(v / tot * 100)).join(', ') };
}
function waves(s) {
  seed = 5; const g = Core.create(JSON.parse(JSON.stringify(s))); let k = 0, d = 0;
  g.on((t) => { if (t === 'kill') k++; if (t === 'heroDie') d++; });
  for (let t = 0; t < 120; t += .05) g.step(.05);
  return { kpm: k / 2, deaths: d };
}
function score(s) {
  const runs = [11, 99, 523].map(x => { SEED = x; return [boss(s, true), boss(s, false)]; });
  const a = { ...runs[0][0], dps: runs.reduce((t, r) => t + r[0].dps, 0) / runs.length }, b = { t: Math.min(...runs.map(r => r[1].t)) };
  const surv = Math.min(1, b.t / a.win);
  return { dps: a.dps, surv, eff: a.dps * surv, mhp: a.mhp, win: a.win, by: a.by };
}
function pickRunes(b, stage, eq) {
  const kit = stage >= Core.K.ascStage ? b[4] : b[3];
  const runes = {};
  for (let pass = 0; pass < 2; pass++) for (const sk of kit) {
    const opts = (SD.RUNESET[sk] || []).map(e => sk + ':' + e).filter(id => SD.RUNES[id]);
    if (!opts.length) continue;
    const cur = runes[sk]; delete runes[sk];
    let best = null, bv = score(save(b, stage, eq, runes)).eff;
    for (const id of opts) { const v = score(save(b, stage, eq, { ...runes, [sk]: id })).eff; if (v > bv) { bv = v; best = id; } }
    if (best) runes[sk] = best; else if (cur && !pass) runes[sk] = cur;
  }
  return runes;
}
const only = process.env.ONLY, ACCS = (process.env.ACC || 'archer,warrior').split(',');
const rows = [];
for (const st of STAGES) {
  const res = BUILDS.filter(b => !only || b[0].toLowerCase().includes(only)).map(b => ({ n: b[0], st, rel: 0, per: [] }));
  for (const acc of ACCS) {
    const eq = gear(st, acc), one = [];
    for (const r of res) {
      const b = BUILDS.find(x => x[0] === r.n), runes = pickRunes(b, st, eq), s = save(b, st, eq, runes);
      if (process.env.DUMP) { fs.writeFileSync(`${OUT}/b${st}_${acc}_${b[2]}.json`, JSON.stringify(s)); continue; }
      one.push({ ...score(s), ...waves(s), runes: Object.values(runes).join(' ') });
    }
    if (process.env.DUMP) continue;
    const mean = one.reduce((a, r) => a + r.eff, 0) / one.length;
    one.forEach((o, i) => { res[i].rel += o.eff / mean / ACCS.length; res[i].per.push(o); });
  }
  if (process.env.DUMP) continue;
  for (const r of res) {
    rows.push(r);
    const o = r.per[0];
    console.log(`${String(st).padStart(3)} ${r.n.padEnd(19)} rel ${r.rel.toFixed(2)}  ${ACCS.map((a, i) => a + ' ' + (r.per[i].eff / r.per[i].mhp * r.per[i].win * 100).toFixed(0) + '%boss').join('  ')}  surv ${Math.min(...r.per.map(x => x.surv)).toFixed(2)}  kpm ${o.kpm.toFixed(1)}  ${o.runes}${process.env.BY ? '\n      ' + o.by : ''}`);
  }
  const rl = res.map(r => r.rel);
  console.log(`${String(st).padStart(3)} spread ${(Math.max(...rl) / Math.min(...rl)).toFixed(2)}`);
}
fs.writeFileSync(OUT + '/balance.json', JSON.stringify(rows.map(({ per, ...r }) => ({ ...r, boss: per.map(x => +(x.eff / x.mhp * x.win * 100).toFixed(1)), surv: per.map(x => x.surv), kpm: per.map(x => x.kpm) })), null, 1));
