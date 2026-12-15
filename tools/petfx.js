const path = require('path'), fs = require('fs');
const ROOT = path.resolve(process.env.ROOT || path.join(__dirname, '..')), OUT = path.join(__dirname, 'out', 'fx');
fs.mkdirSync(OUT, { recursive: true });
const { chromium } = require('playwright');
const Core = require(ROOT + '/game.js');
const tag = process.env.TAG || 'pet', evo = +process.env.EVO || 0, reps = +process.env.REPS || 1;
const pets = (process.env.PETS || 'glowbug,emberpup').split(',');
const FR = (process.env.FR || '.05,.15,.25,.35,.48,.65').split(',').map(Number);
(async () => {
  const b = await chromium.launch();
  const s = Core.fresh(); s.lvl = 60; s.cls = 'warrior'; s.stage = 30; s.best = 60; s.farm = true; s.classAsk = s.advAsk = s.ascAsk = true; s.saved = Date.now(); s.kw = 1; s.tut = 99;
  s.pets = {}; for (const id of pets) s.pets[id] = { lv: 5, c: 0, evo }; s.petEq = [pets[0], pets[1] || null];
  const set = process.env.REDUCE ? JSON.stringify({ reduce: 1 }) : '';
  const ctx = await b.newContext({ viewport: { width: 480, height: 860 }, deviceScaleFactor: 1 });
  await ctx.addInitScript(([v, set]) => { if (!sessionStorage.x) { localStorage.setItem('clooby.save.v1', v); if (set) localStorage.setItem('clooby.set.v1', set); sessionStorage.x = 1; } }, [JSON.stringify(s), set]);
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(e.message + ' @ ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  await p.goto('file://' + ROOT + '/index.html');
  await p.waitForSelector('#load', { state: 'detached', timeout: 90000 }); await p.locator('#title').click(); await p.waitForSelector('#title', { state: 'detached' });
  await p.waitForTimeout(500);
  await p.evaluate(() => { const m = document.getElementById('modal'); if (m.classList.contains('show')) m.classList.remove('show'); });
  if (process.env.NOFX) await p.evaluate(() => { for (const k in SkillFx.PET) delete SkillFx.PET[k]; });
  await p.evaluate(() => {
    const { G } = peek();
    window.go = -1; window.sw = 0;
    G.on((t, d) => { if (t === 'heroSwing') G.B.hero.atkT = 99; if (t === 'petSwing') window.sw = performance.now(); });
    G.B.hero.atkT = 99;
    setInterval(() => { const G = peek().G, B = G.B; B.hero.hp = G.st.hp; B.hero.atkT = 99; for (let i = 0; i < 2; i++) if (window.go !== i) B.pets[i] = 99; for (const m of B.mons) { m.hp = m.max = Math.max(m.max, 1e15); m.atk = 0; } if (B.boss) B.boss.atk = 0; for (const k in B.cds) B.cds[k] = 99; B.hero.mana = 0; }, 20);
  });
  const ready = () => p.waitForFunction(() => { const G = peek().G, B = G.B, f = B.mons.filter(m => !m.dead && m.hp > 0); return f.length >= 2 && f.every(m => Math.abs(m.x - m.tx) < 2) && B.phase === 'fight'; }, null, { timeout: 30000 }).catch(() => { });
  const done = [];
  for (let i = 0; i < pets.length; i++) for (let r = 0; r < reps; r++) {
    const id = pets[i], key = reps > 1 ? `${id}${r}` : id;
    await ready(); await p.waitForTimeout(500);
    await p.evaluate(i => { const B = peek().G.B; for (const m of B.mons) { m.chill = 0; m.shock = 0; m.root = 0; m.frz = 0; m.stun = 0; m.dots = []; m.mark = 0; } window.sw = 0; window.go = i; B.pets[i] = 0; }, i);
    await p.waitForFunction(() => window.sw > 0, null, { timeout: 5000 }).catch(() => { });
    const t0 = Date.now();
    await p.evaluate(() => { window.go = -1; });
    for (let j = 0; j < FR.length; j++) {
      const w = t0 + FR[j] * 1000 - Date.now(); if (w > 0) await p.waitForTimeout(w);
      await p.screenshot({ path: `${OUT}/${tag}_${key}_${j}.png`, clip: { x: 0, y: 40, width: 480, height: 330 } });
    }
    done.push(key);
    await p.waitForTimeout(900);
  }
  const mf = `${OUT}/${tag}_pets.json`, old = fs.existsSync(mf) && !process.env.FRESH ? JSON.parse(fs.readFileSync(mf)).ids : [];
  fs.writeFileSync(mf, JSON.stringify({ ids: [...new Set([...old, ...done])], n: FR.length }));
  console.log(pets.join(','), 'errors', errs.length, errs.slice(0, 3).join(' | '));
  await b.close();
})();
