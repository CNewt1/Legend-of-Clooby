const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..');
const { chromium } = require('playwright');
const Core = require(ROOT + '/game.js');
const [Z0, Z1] = (process.argv[2] || '1-5').split('-').map(Number), Z = Core.ZONES.slice(Z0 - 1, Z1), B = (Z0 - 1) / 5;
const AN = ['Art', 'Art2', ...Array.from({ length: 28 }, (_, i) => 'ArtZ' + (i + 3))].slice(Z0 - 1, Z1);
const FILES = ['art.js', 'rig.js', ...Array.from({ length: Z1 - Z0 + 1 }, (_, i) => Z0 + i).filter(z => z > 1).map(z => `zone${z}.js`)];
const mons = Z.flatMap((z, i) => z.mons.map(k => ({ id: k, a: i })));
const MS = [0, 4, 8, 12, 16, 20].map((s, i) => mons.slice(s, i === 5 ? 25 : s + 4));
const bosses = Z.map((z, i) => ({ id: z.boss, a: i }));
const SHEETS = [...MS.map((r, i) => [`enemies${B * 6 + i + 1}`, r, 0]), [`bosses${B * 3 + 1}`, bosses.slice(0, 2), 1], [`bosses${B * 3 + 2}`, bosses.slice(2, 4), 1], [`bosses${B * 3 + 3}`, bosses.slice(4), 1]];
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  await p.setContent('<body></body>');
  for (const f of FILES) await p.addScriptTag({ path: ROOT + '/' + f });
  const AP = path.join(ROOT, 'art/mons_src/anchors.json'), out = fs.existsSync(AP) ? JSON.parse(fs.readFileSync(AP)) : {};
  for (const [sheet, rows, boss] of SHEETS) {
    const res = await p.evaluate(async ([rows, boss, AN]) => {
      const ARTS = AN.map(n => new Function('return ' + n)()), C = boss ? 440 : 300, T = 1400, RY = 1000, S = .62 * 3, o = [];
      for (const R of rows) {
        const A = ARTS[R.a], mk = (boss ? A.bosses : A.monsters)[R.id], AN = A.anims[R.id]();
        const atk = Object.keys(AN).filter(k => !['idle', 'enter', 'hit', 'death', 'walk'].includes(k)), m = atk[0];
        const FR = [['idle', 0], ['idle', .5 * AN.idle.d], [m, AN[m].hit * .6], [m, AN[m].hit]];
        if (boss) for (const k of atk.slice(1, 3)) FR.push([k, AN[k].hit ?? AN[k].d * .5]);
        FR.push(['hit', .08], ['death', AN.death.d * .45]);
        const rig = await Rig.load(mk(), (boss ? 1.4 : 1.6) * 3);
        let bx0 = T, by0 = T, bx1 = 0, by1 = 0;
        for (const [an, t] of FR) {
          if (boss && an === 'death') continue;
          const Ac = new Rig.Actor(rig, A.anims[R.id]()); if (an !== 'idle') Ac.play(an); Ac.update(t);
          const c = document.createElement('canvas'); c.width = T; c.height = T; const cx = c.getContext('2d');
          Rig.draw(cx, rig, Ac.pose(), T / 2, RY, S);
          const px = cx.getImageData(0, 0, T, T).data;
          for (let y = 0; y < T; y += 2) for (let xx = 0; xx < T; xx += 2) if (px[(y * T + xx) * 4 + 3] > 12) { if (xx < bx0) bx0 = xx; if (xx > bx1) bx1 = xx; if (y < by0) by0 = y; if (y > by1) by1 = y; }
        }
        const gyT = Math.max(by1, RY), fit = Math.min(1, (C - 30) / (bx1 - bx0 + 20), (C - 40) / (gyT - by0 + 20));
        o.push({ id: R.id, fit: +(fit * S).toFixed(5), x: +(C / 2 - ((bx0 + bx1) / 2 - T / 2) * fit).toFixed(2), y: C - 24, fly: !!rig.fly, atk: boss ? atk.slice(0, 3) : atk });
      }
      return o;
    }, [rows, boss, AN]);
    res.forEach((r, i) => { out[r.id] = { sheet, row: i, boss, ...r }; delete out[r.id].id; });
    console.log(sheet, res.map(r => r.id).join(' '));
  }
  fs.mkdirSync(path.join(ROOT, 'art/mons_src'), { recursive: true });
  fs.writeFileSync(AP, JSON.stringify(out, null, 1) + '\n');
  await b.close();
})();
