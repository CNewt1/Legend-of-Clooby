const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(__dirname, 'out');
const Core = require(ROOT + '/game.js');
if (process.env.TUNE) Core.tune(JSON.parse(process.env.TUNE));
let seed = 7; Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const STAGES = (process.env.STAGES || '110,200,300').split(',').map(Number);
const ADVS = (process.env.ADVS || 'paladin,hellknight,pyromancer,sharpshooter,necromancer,moonfang').split(',');
const DAYS = +(process.env.DAYS || 14);
function attempt(s, f) {
  const G = Core.create(JSON.parse(JSON.stringify(s))); const Q = G.holState(); Q.keys = 5;
  let out = null; G.on((k, d) => { if (k === 'holWin' || k === 'holFail') out = { k, d, s: G.s }; });
  G.startHol(f); for (let t = 0; t < 300 && !out; t += .05) G.step(.05);
  return out || { k: 'holFail' };
}
function climb(s) {
  let f = s.hol.best + 1, wins = 0;
  while (f <= Core.K.holMax) { const r = attempt(s, f); if (r.k !== 'holWin') break; s.hol.best = f; f++; wins++; if (wins > 80) break; }
  return s.hol.best;
}
function upgrade(s) {
  const G = Core.create(JSON.parse(JSON.stringify(s))), Q = G.s.hol;
  for (const it of [...Q.bag].sort((a, b) => b.t - a.t)) { const cp = G.st.cp; if (!Q.bag.includes(it)) continue; G.holEquip(it.id); if (G.st.cp <= cp) { const back = Q.bag.find(x => x.id !== it.id && x.slot === it.slot && x === Q.bag[Q.bag.length - 1]); if (back) G.holEquip(back.id); } }
  G.holSalvBelow(Core.HTIER.length);
  for (let n = 0; n < 50; n++) { const sl = Core.SLOTS.filter(x => Q.eq[x] && Q.eq[x].enh < Core.K.holEnhMax).sort((a, b) => Core.holEnhCost(Q.eq[a]) - Core.holEnhCost(Q.eq[b]))[0]; if (!sl || !G.holEnhance(sl)) break; }
  return G.s;
}
for (const st of STAGES) for (const adv of ADVS) {
  const file = `${OUT}/b${st}_warrior_${adv}.json`; if (!fs.existsSync(file)) continue;
  let s = JSON.parse(fs.readFileSync(file, 'utf8'));
  s = Core.create(s).s; s.hol = { best: 0, keys: 5, keyT: Date.now(), eq: {}, bag: [], shards: 0, sel: 1, salv: -1, auto: false, mi: 0 };
  const cp0 = Core.stats(s).cp, start = climb(s), line = [start];
  for (let d = 1; d <= DAYS; d++) {
    const runs = Math.round(24 / Core.K.holKeyH) + Math.floor(s.hol.best / 10) - Math.floor((line[d - 2] || 0) / 10);
    for (let i = 0; i < runs; i++) { const r = attempt(s, s.hol.best); if (r.k === 'holWin') { s.hol.bag = r.s.hol.bag; s.hol.shards = r.s.hol.shards; } }
    s = upgrade(s); line.push(climb(s));
  }
  console.log(`${st} ${adv.padEnd(13)} first ${String(start).padStart(3)}  by day: ${line.filter((_, i) => i % 2 === 0).join(' ')}  cp +${Math.round(Core.stats(s).cp / cp0 * 100 - 100)}%  gear ${Core.SLOTS.map(x => s.hol.eq[x] ? s.hol.eq[x].t : '-').join('')}`);
}
