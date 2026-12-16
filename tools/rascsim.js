let _s = +process.env.SEED || 7; Math.random = () => { _s |= 0; _s = _s + 0x6D2B79F5 | 0; let t = Math.imul(_s ^ _s >>> 15, 1 | _s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const Core = require(require('path').resolve(__dirname, '..', 'game.js'));
const SD = Core.SD, f = process.argv[2], base = JSON.parse(require('fs').readFileSync(f)), N = +process.env.N || 6, MUL = +process.env.MUL || 20, LV = +process.env.LV || 5, R = +process.env.R || 7;
if (process.env.T) Core.tune(JSON.parse(process.env.T));
const ra = Core.rascOf(base.asc), mine = k => SD.LIST.filter(x => x.rasc === ra && x.cat === k)[0].id, old = k => SD.LIST.filter(x => x.asc === base.asc && !x.rasc && x.cat === k)[0].id;
function ttk(rs, eq) {
  const s = JSON.parse(JSON.stringify(base)); s.eq = eq; s.stage = 150; s.farm = false; s.radFix = 1; s.rasc = rs ? ra : null; s.rascSk = 1; s.tower = 100;
  const ids = rs ? [mine('Basic'), mine('Core'), mine('Ultimate')] : [old('Basic'), old('Core'), old('Ultimate')];
  for (const id of ids) s.sk[id] = { lv: LV, c: 0 };
  s.load.basic = ids[0]; s.load.core = ids[1];
  const u = old('Ultimate'), fl = s.load.flex.slice(); const i = fl.indexOf(u); if (i >= 0) fl[i] = ids[2]; else fl[0] = ids[2]; s.load.flex = fl;
  const G = Core.create(s);
  G.challenge(); for (let i = 0; i < 2000 && !G.B.boss; i++) { G.B.mons.forEach(m => m.hp = 0); G.B.hero.hp = G.st.hp; G.step(.05); }
  const b = G.B.boss; b.max *= MUL; b.hp = b.max * .9;
  let dmg = 0; for (let t = 0; t < 60 && G.B.boss === b; t += .05) { G.B.timer = 999; G.B.hero.hp = Math.max(G.B.hero.hp, G.st.hp * .9); const h = b.hp; G.step(.05); dmg += Math.max(0, h - b.hp); b.hp = b.max * .9; }
  if (process.env.DBG) console.log(rs, dmg, G.B.boss === b, b.hp, b.max);
  return 1 / dmg;
}
const s0 = JSON.parse(JSON.stringify(base));
const set = () => Object.fromEntries(Core.SLOTS.map(sl => [sl, Object.assign(Core.rollItem(s0, 150, sl, R), R === 7 ? { pow: sl } : {})]));
const avg = a => a.reduce((p, q) => p + q) / a.length;
let a = 0, b = 0; for (let i = 0; i < N; i++) { const e = set(); a += ttk(0, e); b += ttk(1, JSON.parse(JSON.stringify(e))); }
console.log(ra.padEnd(12), 'radiant dps +' + ((a / b - 1) * 100).toFixed(0) + '%');
