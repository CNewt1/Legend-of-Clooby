const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(__dirname, 'out/skillcap');
const { chromium } = require('playwright');
const Core = require(ROOT + '/game.js');

const LINES = [
  ['novice'],
  ['warrior', 'paladin', 'dawnguard', 'sunseraph'], ['warrior', 'berserker', 'ravager', 'worldrender'], ['warrior', 'hellknight', 'dreadknight', 'sovereign'],
  ['archer', 'sharpshooter', 'skyhunter', 'astral'], ['archer', 'warden', 'wildheart', 'primeval'],
  ['mage', 'pyromancer', 'emberlord', 'phoenixking'], ['mage', 'stormcaller', 'skybreaker', 'thunderking'],
  ['druid', 'moonfang', 'eclipsefang', 'devourer'], ['druid', 'grovecaller', 'eldergrove', 'worldtree'], ['druid', 'necromancer', 'lich', 'boneemperor']
];
const ONLY = process.env.LINES ? process.env.LINES.split(',') : null;
const SC = 2, M = 140;

function page() {
  let s = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const rep = (a, b) => { if (!s.includes(a)) throw new Error('hook point gone: ' + a); s = s.replace(a, b); };
  rep('<head>', `<head><base href="file://${ROOT}/">`);
  rep('G.on((t, d) => { curTint = tintFor(t, d); try { onEvent(t, d); }', 'G.on((t, d) => { curTint = tintFor(t, d); try { window.__hook ? window.__hook(t, d, onEvent) : onEvent(t, d); }');
  rep('function peek() { return { G, R, P, alts }; }', 'function peek() { return { G, R, P, alts, fxImg, setCtx: c => { ctx = c; }, getCtx: () => ctx }; }');
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, 'cap.html'), s);
  return 'file://' + path.join(OUT, 'cap.html');
}

function save(line) {
  const [cls, adv, asc, rasc] = line, s = Core.fresh();
  Object.assign(s, { lvl: 200, cls, stage: 12, best: 12, farm: true, classAsk: true, advAsk: true, ascAsk: true });
  if (adv) Object.assign(s, { adv, asc, rasc });
  s.train.hp = 1e6; s.train.atk = 1; s.saved = Date.now();
  for (const sl of Core.SLOTS) s.eq[sl] = null;
  return s;
}

async function run(b, url, line, done) {
  const ctx = await b.newContext({ viewport: { width: 480, height: 900 } });
  await ctx.addInitScript(v => { if (!sessionStorage.x) { localStorage.setItem('clooby.save.v1', v); sessionStorage.x = 1; } }, JSON.stringify(save(line)));
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(url);
  await p.waitForSelector('#load', { state: 'detached', timeout: 90000 });
  await p.locator('#title').click(); await p.waitForSelector('#title', { state: 'detached' });
  await p.evaluate(() => { while (document.querySelector('#modal.show')) closeModal(); });
  await p.waitForTimeout(1500);
  const res = await p.evaluate(async ([line, done, SC, M]) => {
    const { G, R, fxImg, setCtx, getCtx } = peek(), SD = SkillData, K = Core.K;
    window.requestAnimationFrame = () => 0;
    await new Promise(r => setTimeout(r, 120));
    const [cls, adv, asc, rasc] = line;
    const tier = k => k.rasc ? 3 : k.asc ? 2 : k.adv ? 1 : 0;
    const ids = SD.LIST.filter(k => k.cls === cls && (!k.adv || k.adv === adv) && (!k.asc || k.asc === asc) && (!k.rasc || k.rasc === rasc) && tier(k) === line.length - 1 && !done.includes(k.id)).map(k => k.id);
    const known = new Set(SD.LIST.map(k => k.id));
    const EVSK = { arrowDrop: d => d.big ? 'volley' : 'rain', meteor: () => 'meteor', starFall: () => 'star', shards: () => 'split', quakeHit: () => 'quake' };
    let cur = null, wantPart = null;
    const imgName = new Map(); for (const k in fxImg) imgName.set(fxImg[k].cv, k);
    const tagOf = (t, d) => {
      const id = t === 'heroSwing' || t === 'core' || t === 'cast' ? d.id : t === 'heroHit' ? d.src : EVSK[t] ? EVSK[t](d) : t === 'advFx' ? (known.has(d.id) ? d.id : null) : t === 'summon' ? cur : null;
      if (!id || id !== cur || (t === 'heroHit' && d.dot)) return null;
      const part = t === 'heroSwing' ? (d.core ? 'swing' : 'windup') : t === 'heroHit' ? (d.crit ? 'crit' : 'hit') : t === 'summon' ? 'summon' : 'cast';
      return { id, part, ev: t };
    };
    const wrapNew = (tag, f0, t0) => {
      for (let i = f0; i < R.fx.length; i++) if (!R.fx[i].tag) R.fx[i].tag = tag;
      for (let i = t0; i < R.tm.length; i++) { const tm = R.tm[i]; if (tm.wr) continue; const f = tm.f, tg = tag && { ...tag, part: tag.part === 'windup' ? 'projectile' : tag.part }; tm.wr = 1; tm.f = () => { const a = R.fx.length, c = R.tm.length; f(); wrapNew(tg, a, c); }; }
    };
    window.__hook = (t, d, on) => { const tag = tagOf(t, d), a = R.fx.length, c = R.tm.length; on(t, d); if (tag) wrapNew(tag, a, c); };
    const cw = (400 + 2 * M) * SC, ch = (300 + 2 * M) * SC;
    const cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
    const x = cv.getContext('2d', { willReadFrequently: true });
    const di = x.drawImage.bind(x); let used = null;
    x.drawImage = (im, ...a) => { const n = imgName.get(im); if (n && used) used.add(n); return di(im, ...a); };
    const elems = {}, srcHash = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
    const grab = () => {
      const d = x.getImageData(0, 0, cw, ch).data; let x0 = cw, y0 = ch, x1 = -1, y1 = -1;
      for (let yy = 0; yy < ch; yy += 2) for (let xx = 0; xx < cw; xx += 2) if (d[(yy * cw + xx) * 4 + 3] > 8) { if (xx < x0) x0 = xx; if (xx > x1) x1 = xx; if (yy < y0) y0 = yy; if (yy > y1) y1 = yy; }
      if (x1 < 0) return null;
      x0 = Math.max(0, x0 - 4); y0 = Math.max(0, y0 - 4); x1 = Math.min(cw, x1 + 6); y1 = Math.min(ch, y1 + 6);
      const c2 = document.createElement('canvas'); c2.width = x1 - x0; c2.height = y1 - y0; c2.getContext('2d').drawImage(cv, x0, y0, x1 - x0, y1 - y0, 0, 0, x1 - x0, y1 - y0);
      return { b: [x0, y0, x1, y1], c: c2 };
    };
    const tick = (dt, cap) => {
      G.step(dt);
      for (let i = R.tm.length - 1; i >= 0; i--) { R.tm[i].t -= dt; if (R.tm[i].t <= 0) { const { f } = R.tm[i]; R.tm.splice(i, 1); f(); } }
      const seen = new Set();
      for (let i = R.fx.length - 1; i >= 0; i--) {
        const f = R.fx[i]; f.t += dt; if (f.t > f.d) { R.fx.splice(i, 1); continue; }
        if (!cap || !f.tag || f.t < 0) continue;
        if (!f.key) {
          used = new Set(); x.setTransform(SC, 0, 0, SC, M * SC, M * SC); x.clearRect(-M, -M, cw, ch);
          const old = getCtx(); setCtx(x); try { f.draw(Math.min(1, f.t / f.d), f.t); } catch (e) { } setCtx(old);
          f.key = f.tag.id + '|' + f.tag.part + '|' + srcHash(f.draw.toString()) + '|' + [...used].sort().join(',');
          f.imgs = [...used];
          if (elems[f.key] && elems[f.key].inst !== f) { f.skip = 1; continue; }
          elems[f.key] = elems[f.key] || { tag: f.tag, imgs: f.imgs, d: f.d, inst: f, fr: [], sk: srcHash(f.draw.toString()) + '|' + f.imgs.slice().sort().join(',') };
        }
        if (f.skip || seen.has(f.key)) continue; seen.add(f.key);
        x.setTransform(SC, 0, 0, SC, M * SC, M * SC); x.clearRect(-M, -M, cw, ch);
        const old = getCtx(); setCtx(x); try { f.draw(Math.min(1, f.t / f.d), f.t); } catch (e) { } setCtx(old);
        const g = grab(); if (g) elems[f.key].fr.push({ t: f.t, ...g });
      }
    };
    const B = G.B, H = B.hero, dt = 1 / 60;
    const tough = () => { for (const m of B.mons) { m.hp = m.max = 1e15; } if (B.boss) B.boss.hp = 1e15; };
    const settle = async n => { for (let i = 0; i < n; i++) { tough(); tick(dt, false); } };
    const fight = async () => { for (let i = 0; i < 900 && !(B.phase === 'fight' && B.mons.length); i++) { tough(); tick(dt, false); } };
    const out = {}, icon = id => new Promise(r => { const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = c.height = 256; c.getContext('2d').drawImage(im, 0, 0, 256, 256); r(c.toDataURL()); }; im.onerror = () => r(null); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(Skills.icon(id).replace('width="128" height="128"', 'width="256" height="256"')); });
    for (const id of ids) {
      const sk = SD.byId[id];
      G.s.sk[id] = { lv: 5, c: 0 };
      for (const k in elems) delete elems[k];
      R.fx.length = 0; R.tm.length = 0; B.sums && (B.sums.length = 0);
      if (B.form && B.form !== 'human') B.form = sk.cls === 'druid' ? B.form : B.form;
      await fight();
      cur = id;
      const base = SD.LIST.find(k => k.cls === cls && k.cat === 'Basic' && !k.adv).id;
      const core0 = SD.LIST.find(k => k.cls === cls && k.cat === 'Core' && !k.adv).id;
      if (sk.cat === 'Basic') { G.s.load.basic = id; G.s.load.core = core0; H.mana = 0; for (let i = 0; i < 150; i++) { tough(); H.mana = 0; tick(dt, true); } }
      else if (sk.cat === 'Core') { G.s.load.basic = base; G.s.load.core = id; H.mana = K.mana; let n = 0; for (let i = 0; i < 260; i++) { tough(); if (n < 2 && H.mana >= K.mana) n++; if (i < 100) H.mana = K.mana; tick(dt, true); } }
      else { G.s.load.flex = [id, null, null]; B.cds = {}; H.mana = K.mana; H.hp = G.st.hp * .3; G.T.tryCast(id); for (let i = 0; i < 240; i++) { tough(); tick(dt, true); } }
      cur = null;
      await settle(40);
      const el = Object.values(elems).filter(e => e.fr.length && !e.fr.some(f => f.b[2] - f.b[0] > 380 * SC && f.b[3] - f.b[1] > 280 * SC)).map(e => {
        const fr = e.fr, t1 = fr[fr.length - 1].t, life = Math.min(e.d, t1 + dt);
        const u = fr.reduce((a, f) => [Math.min(a[0], f.b[0]), Math.min(a[1], f.b[1]), Math.max(a[2], f.b[2]), Math.max(a[3], f.b[3])], [1e9, 1e9, -1e9, -1e9]);
        const mw = Math.max(...fr.map(f => f.b[2] - f.b[0])), mh = Math.max(...fr.map(f => f.b[3] - f.b[1]));
        const moving = (u[2] - u[0]) > mw * 2.2 || (u[3] - u[1]) > mh * 2.2 || e.tag.part === 'projectile';
        const loop = life > 1.3;
        const n = e.tag.part === 'projectile' ? 2 : Math.max(2, Math.min(loop ? 4 : e.tag.part === 'cast' ? 8 : 6, Math.round(life / .08)));
        const pick = Array.from({ length: n }, (_, i) => fr[Math.min(fr.length - 1, Math.round(loop ? i * (fr.length / n) : i * (fr.length - 1) / Math.max(1, n - 1)))]);
        const box = moving ? [mw, mh] : [u[2] - u[0], u[3] - u[1]];
        const imgs = pick.map(f => {
          const c = document.createElement('canvas'); c.width = box[0]; c.height = box[1];
          const ox = moving ? (box[0] - (f.b[2] - f.b[0])) / 2 : f.b[0] - u[0], oy = moving ? (box[1] - (f.b[3] - f.b[1])) / 2 : f.b[1] - u[1];
          c.getContext('2d').drawImage(f.c, ox, oy); return c.toDataURL();
        });
        return { key: e.sk, part: e.tag.part, ev: e.tag.ev, imgs: e.imgs, life: +life.toFixed(2), loop, moving, n, box, origin: moving ? null : [u[0] / SC - M, u[1] / SC - M], frames: imgs };
      });
      out[id] = { icon: await icon(id), el };
    }
    return out;
  }, [line, done, SC, M]);
  await ctx.close();
  return { res, errs };
}

(async () => {
  const url = page(), b = await chromium.launch(), done = [], all = {};
  const tiers = LINES.flatMap(l => l.map((_, i) => l.slice(0, i + 1))).filter((l, i, a) => a.findIndex(o => o.join() === l.join()) === i);
  for (const line of tiers) {
    if (ONLY && !ONLY.includes(line[1] || line[0])) continue;
    const { res, errs } = await run(b, url, line, done);
    for (const [id, v] of Object.entries(res)) {
      done.push(id);
      const dir = path.join(OUT, id); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
      if (v.icon) fs.writeFileSync(path.join(dir, 'icon.png'), Buffer.from(v.icon.split(',')[1], 'base64'));
      v.el.forEach((e, i) => e.frames.forEach((f, j) => fs.writeFileSync(path.join(dir, `e${i}_${j}.png`), Buffer.from(f.split(',')[1], 'base64'))));
      all[id] = { line: line.join('/'), el: v.el.map(({ frames, ...e }) => e) };
      console.log(line[1] || line[0], id, v.el.map(e => `${e.part}:${e.n}${e.moving ? 'm' : ''}${e.loop ? 'L' : ''}[${e.imgs.join('+') || 'drawn'}]`).join(' '));
    }
    if (errs.length) console.log('errors', [...new Set(errs)].join(' | '));
  }
  const mf = path.join(OUT, 'manifest.json'), old = fs.existsSync(mf) ? JSON.parse(fs.readFileSync(mf, 'utf8')) : {};
  fs.writeFileSync(mf, JSON.stringify({ ...old, ...all }, null, 1));
  await b.close();
})();
