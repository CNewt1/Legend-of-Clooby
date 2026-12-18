const path = require('path');
const Core = require(path.resolve(__dirname, '..', 'game.js'));
const fail = m => { console.error('FAIL', m); process.exit(1); };
const g = Core.create(null);
let errs = 0;
g.on(t => { if (t === 'error') errs++; });
for (let t = 0; t < 1800; t += .05) {
  g.step(.05);
  while (g.s.chests > 0) { const it = g.openChest(); if (g.isUp(it)) g.equip(); else g.sell(); }
  if (g.s.cls === 'novice' && g.s.lvl >= Core.K.classLv) g.pickClass('warrior');
  while (g.s.sChests > 0) g.openSkillChest();
  for (const a of Core.ACH) g.claimAch(a.id);
}
if (g.s.best < 5) fail('only reached stage ' + g.s.best);
if (!g.s.daily || g.s.daily.goals.length !== 5) fail('daily goals missing');
const code = Core.exportSave(g.s), back = Core.importSave(code);
if (back.best !== g.s.best) fail('save round trip');
const h = Core.create(JSON.parse(JSON.stringify(g.s)));
h.step(1);
console.log(`ok: stage ${g.s.best}, level ${g.s.lvl}, ${g.s.tot.kills} kills, ${Object.keys(g.s.codex).length} codex entries`);
