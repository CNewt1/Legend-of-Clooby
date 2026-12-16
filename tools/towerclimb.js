const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(__dirname, 'out');
const Core = require(ROOT + '/game.js');
if (process.env.TUNE) Core.tune(JSON.parse(process.env.TUNE));
let seed = 11; Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const builds = (process.env.BUILDS || 'paladin,berserker,sharpshooter,warden,pyromancer,stormcaller,moonfang,grovecaller,hellknight,necromancer').split(',');
const enh = +(process.env.ENH || 0), mins = +(process.env.MINS || 60);
for (const adv of builds) {
  const f = `${OUT}/b150_warrior_${adv}.json`; if (!fs.existsSync(f)) continue;
  const s = JSON.parse(fs.readFileSync(f, 'utf8')); s.tower = Math.max(s.tower || 0, +(process.env.FROM || 60)); s.won = 1;
  if (enh) { s.enh = {}; for (const sl of Core.SLOTS) s.enh[sl] = enh; }
  const G = Core.create(s); let fails = 0, rad = 0;
  G.on(t => { if (t === 'towerFail') fails++; if (t === 'radiant') rad++; });
  G.setTowerAuto(true);
  for (let t = 0; t < mins * 60 && fails < 3; t += .05) {
    G.step(.05);
    if (G.s.pending) { if (G.s.pending.r === 7) G.equip(); else G.sell(); }
    if (!G.s.towerAuto && !G.B.boss && !G.B.wantTower) G.setTowerAuto(true);
  }
  console.log(adv.padEnd(13), 'floor', G.s.tower, 'radiant', Object.values(G.s.eq).filter(i => i && i.r === 7).length, 'cp', Core.fmt(G.st.cp));
}
