const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(__dirname, 'out');
const Core = require(ROOT + '/game.js');
if (process.env.TUNE) Core.tune(JSON.parse(process.env.TUNE));
let seed = 7; Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const builds = (process.env.BUILDS || 'paladin,berserker,sharpshooter,warden,pyromancer,stormcaller,moonfang,grovecaller,hellknight,necromancer').split(',');
const load = (st, adv) => JSON.parse(fs.readFileSync(`${OUT}/b${st}_warrior_${adv}.json`, 'utf8'));
function climb(G, mins) {
  let wins = 0, fails = 0;
  G.on(t => { if (t === 'riftWin') wins++; if (t === 'riftFail') fails++; });
  G.s.won = 1; G.setRiftAuto(true);
  for (let t = 0; t < mins * 60 && fails < 3; t += .05) { G.step(.05); if (!G.s.riftAuto && !G.B.boss && !G.B.wantTrial) G.setRiftAuto(true); }
  return G.riftState().best;
}
function dunTop(G, id) {
  let L = 0;
  G.on(t => { if (t === 'dunWin') G.res = 1; if (t === 'dunFail') G.res = 0; });
  for (let lv = 1; lv <= Core.K.dunLvls; lv++) {
    G.s.dun = { day: G.dunState().day, used: {}, best: { [id]: lv - 1 } };
    G.res = null;
    G.startDun(id, lv);
    for (let i = 0; i < 2400 && G.res == null; i++) G.step(.05);
    const res = G.res;
    if (!res) break; L = lv;
  }
  return L;
}
const mins = +(process.env.MINS || 20);
for (const adv of builds) {
  const row = [adv.padEnd(13)];
  for (const st of [50, 100, 150]) {
    const f = `${OUT}/b${st}_warrior_${adv}.json`; if (!fs.existsSync(f)) { row.push(`s${st} -`); continue; }
    const top = Core.DUNS.map(d => d.id + ' ' + (st >= d.stage ? dunTop(Core.create(load(st, adv)), d.id) : '-')).join(' ');
    row.push(`s${st} ${top}`);
  }
  row.push('rift ' + climb(Core.create(load(150, adv)), mins));
  console.log(row.join(' | '));
}
