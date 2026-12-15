const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const Core = require(ROOT + '/game.js');
const SD = Core.SD; if (process.env.HP) { Core.K.earlyHp = +process.env.HP; Core.K.earlyAtk = +process.env.ATK; }
if (process.env.TUNE) Core.tune(JSON.parse(process.env.TUNE));
global.btoa = s => Buffer.from(s,'binary').toString('base64');
function bestLoad(G) {
  const s = G.s, own = Object.keys(s.sk).map(id => SD.byId[id]).filter(k => Core.canUse(s, k));
  const score = k => k.r * 10 + s.sk[k.id].lv;
  for (const cat of ['Basic', 'Core']) { const b = own.filter(k => k.cat === cat).sort((a, b) => score(b) - score(a))[0]; if (b) G.equipSkill(b.id); }
  const flex = own.filter(k => !['Basic','Core'].includes(k.cat)).sort((a, b) => score(b) - score(a));
  const op = Core.flexOpen(s); let i = 0;
  for (const k of flex) { while (i < 3 && !op[i]) i++; if (i >= 3) break; if (s.load.flex[i] !== k.id) G.equipSkill(k.id, i); i++; }
}
function run(mins, cls) {
  const G = Core.create(null);
  let towT = 0; const log = []; let fails = {}, lastStage = 1, bt = [], lv10 = 0, spent = { sk: 0 };
  G.on((t, d) => { if (t === 'towerWin') towT = 0; if (t === 'towerFail') towT = 300;
    if (t === 'bossFail') fails[d.stage] = (fails[d.stage]||0)+1; if (t==='timeout') fails['to'+G.s.stage]=(fails['to'+G.s.stage]||0)+1; if (t==='heroDie' && !G.B.boss) fails['wd'+G.s.stage]=(fails['wd'+G.s.stage]||0)+1;
    if (t === 'bossWin') bt.push(d.stage+':'+Math.round((d.chapter?60:30)-G.B.timer)+'s');
    if (t === 'ascReady') G.pickAsc(Core.ascOf(G.s.adv));
    if (t === 'advReady') G.pickAdv(Core.advOf(G.s.cls)[+(process.env.ADV||0)]); if (t === 'stage' && d.stage > lastStage) { lastStage = d.stage; log.push([Math.round(G.s.tot.play), d.stage]); if (process.env.SNAP && process.env.SNAP.split(',').includes(String(d.stage))) fs.writeFileSync(`${OUT}/snap_${cls}_${d.stage}.json`, JSON.stringify(G.s)); }
  });
  const dt = +process.env.DT || 0.1; let shopT = 0;
  for (let t = 0; t < mins * 60; t += dt) {
    G.step(dt);
    while (G.s.chests > 0 && !G.s.pending) { const it = G.openChest(); if (G.isUp(it)) G.equip(); else G.sell(); }
    shopT -= dt;
    if (shopT <= 0) { shopT = 5;
      if (G.s.lvl >= 10 && G.s.cls === 'novice') { G.pickClass(cls); lv10 = Math.round(G.s.tot.play); }
      if (!process.env.NOACH) { for (const a of Core.ACH) while (G.claimAch(a.id)); if (G.s.daily) { G.s.daily.goals.forEach((q, i) => G.claimDaily(i)); G.claimDaily('bonus'); } for (const id in G.s.pets) G.evolvePet(id); }
      if (!process.env.NOCURSE && !G.s.pending) { G.shopCheck(); G.s.shop.deals.forEach((q, i) => { if (!G.s.pending) { G.buyDeal(i); if (G.s.pending) { if (G.isUp(G.s.pending)) G.equip(); else G.sell(); } } }); for (const sl of Core.SLOTS) if (G.s.curse >= Core.cgCost(G.s) && !(G.s.eq[sl] && G.s.eq[sl].r >= 6)) { G.buyCursed(sl); if (G.isUp(G.s.pending)) G.equip(); else G.sell(); } }
      while (G.s.sChests > 0) G.openSkillChest();
      bestLoad(G);
      if (!process.env.NOPET) { while (G.s.eggs > 0) G.hatch(); const own = Object.keys(G.s.pets).sort((x, y) => (Core.PETS[y].r * 10 + G.s.pets[y].lv) - (Core.PETS[x].r * 10 + G.s.pets[x].lv)); if (own[0] && G.s.petEq[0] !== own[0]) G.equipPet(own[0], 0); if (own[1] && G.s.best >= Core.K.pet2Stage && G.s.petEq[1] !== own[1]) G.equipPet(own[1], 1); }
      towT -= 5; if (!process.env.NOTOW && towT <= 0 && !G.B.boss && G.s.best >= Core.K.towerStage) { towT = 1e9; G.startTower(); }
      const tl = Core.talsOf(G.s); for (let k = 0; k < 40; k++) { const n = tl.slice().reverse().find(x => (G.s.tal[x.id]||0) < x.max && Core.talSpent(G.s) >= Core.TIERNEED[x.t]); if (!n || Core.talSpent(G.s) >= Core.talPts(G.s)) break; G.addTal(n.id); }
      for (let i=0;i<20;i++){
        const opts = [['chest', G.s.chestLv < Core.CHEST_MAX ? Core.chestCost(G.s.chestLv) : 1e99], ['sk', Core.sChestCost(G.s) * 1.5], ...(G.s.best >= Core.K.petStage && !process.env.NOPET ? [['egg', Core.eggCost(G.s) * 3]] : []), ['skup', G.s.sChestLv < Core.K.sChestMax ? Core.sChestUpCost(G.s.sChestLv) : 1e99], ...['atk','hp','crit'].map(k => [k, G.s.train[k] < Core.TRAIN[k].max ? Core.trainCost(k, G.s.train[k]) : 1e99])];
        opts.sort((a,b)=>a[1]-b[1]); const [k,c] = opts[0];
        if (G.s.gold < (k === 'sk' ? c / 1.5 : k === 'egg' ? c / 3 : c)) break;
        if (k==='chest') G.upChest(); else if (k === 'sk') { G.buySkillChest(); spent.sk++; } else if (k === 'egg') G.buyEgg(); else if (k === 'skup') G.upSkillChest(); else G.train(k);
      }
    }
  }
  const s = G.s;
  return { log, fails, bt, lv10, end: ['tower' + s.tower + ' ce' + (s.tot.curse || 0) + ' cg' + (s.cgBought || 0), 'pets' + JSON.stringify(s.petEq), 'runes' + Object.keys(s.runes).length, s.stage, G.st.cp, s.lvl, s.chestLv, 'sk'+s.sChestLv, 'bought'+spent.sk, JSON.stringify(s.load), Object.entries(s.sk).map(([k,v])=>k+v.lv).join(',')] };
}
const mins = +process.argv[2] || 60;
const classes = ['warrior','archer','mage','druid'];
for (let r = 0; r < (+process.argv[3]||3); r++) {
  const cls = process.env.CLS || classes[r % classes.length];
  const o = run(mins, cls);
  console.log("RUN", r, cls, "end", o.end.slice(0,7).join(" "));
  console.log(" stages:", o.log.map(x => `${x[1]}@${x[0] < 7200 ? (x[0]/60).toFixed(0) + "m" : (x[0]/3600).toFixed(1) + "h"}`).join(" "));
  console.log(' fails:', JSON.stringify(o.fails)); console.log(' bosstimes:', o.bt.filter((x,i,a)=>a.findIndex(y=>y.split(':')[0]===x.split(':')[0])===i).join(' '));
}
