let _s = +process.env.SEED || 7; Math.random = () => { _s |= 0; _s = _s + 0x6D2B79F5 | 0; let t = Math.imul(_s ^ _s >>> 15, 1 | _s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const Core = require(require('path').resolve(__dirname, '..', 'game.js'));
const f = process.argv[2], base = JSON.parse(require('fs').readFileSync(f)), N = +process.env.N || 10, MUL = +process.env.MUL || 20;
if (process.env.T) Core.tune(JSON.parse(process.env.T));
const CU = Core.CURSES || [{ k: 'atkP', v: 40, dk: 'hpP', dv: -15 }, { k: 'critDmg', v: 90, dk: 'dr', dv: -12 }, { k: 'aspd', v: 25, dk: 'hpP', dv: -12 }, { k: 'boss', v: 60, dk: 'hpP', dv: -10 }, { k: 'life', v: 6, dk: 'atkP', dv: -8 }, { k: 'hpP', v: 45, dk: 'aspd', dv: -10 }, { k: 'cdr', v: 15, dk: 'atkP', dv: -10 }, { k: 'crit', v: 12, dk: 'dr', dv: -10 }];
const GOOD = CU.filter(c => ['atkP', 'critDmg', 'boss', 'aspd'].includes(c.k));
function ttk(eq) {
  const s = JSON.parse(JSON.stringify(base)); Object.assign(s.eq, eq); s.stage = 150; s.farm = false; s.radFix = 1;
  const G = Core.create(s);
  G.challenge(); for (let i = 0; i < 2000 && !G.B.boss; i++) { G.B.mons.forEach(m => m.hp = 0); G.B.hero.hp = G.st.hp; G.step(.05); }
  const b = G.B.boss; b.hp = b.max = b.hp * MUL;
  let t = 0; for (; t < 1200 && G.B.boss === b && b.hp > 0; t += .05) { G.B.timer = 999; G.B.hero.hp = Math.max(G.B.hero.hp, G.st.hp * .9); G.step(.05); }
  return t;
}
const s0 = JSON.parse(JSON.stringify(base));
const set = r => Object.fromEntries(Core.SLOTS.map(sl => [sl, Object.assign(Core.rollItem(s0, 150, sl, r), r === 7 ? { pow: sl } : { curse: { ...GOOD[Math.floor(Math.random() * GOOD.length)] } })]));
const avg = a => a.reduce((p, q) => p + q) / a.length;
const c = avg(Array.from({ length: N }, () => ttk(set(6)))), r = avg(Array.from({ length: N }, () => ttk(set(7))));
console.log(f.split('b150_')[1].padEnd(28), 'cursed ' + c.toFixed(1) + 's  radiant ' + r.toFixed(1) + 's  radiant dps vs cursed ' + ((c / r - 1) * 100).toFixed(0) + '%');
