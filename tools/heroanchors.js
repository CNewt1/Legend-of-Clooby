const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const { chromium } = require('playwright');
const line = (cls, adv, asc, rasc) => [{ id: adv, cls, adv }, { id: asc, cls, adv, asc }, { id: rasc, cls, adv, asc, rasc }];
const ROWS = [
  { id: 'warrior', cls: 'warrior' }, { id: 'archer', cls: 'archer' }, { id: 'mage', cls: 'mage' }, { id: 'druid', cls: 'druid' },
  ...line('warrior', 'paladin', 'dawnguard', 'sunseraph'),
  ...line('warrior', 'berserker', 'ravager', 'worldrender'),
  ...line('warrior', 'hellknight', 'dreadknight', 'sovereign'),
  ...line('archer', 'sharpshooter', 'skyhunter', 'astral'),
  ...line('archer', 'warden', 'wildheart', 'primeval'),
  ...line('mage', 'pyromancer', 'emberlord', 'phoenixking'),
  ...line('mage', 'stormcaller', 'skybreaker', 'thunderking'),
  ...line('druid', 'moonfang', 'eclipsefang', 'devourer'),
  ...line('druid', 'grovecaller', 'eldergrove', 'worldtree'),
  ...line('druid', 'necromancer', 'lich', 'boneemperor'),
  { id: 'bear_druid', cls: 'druid', form: 'bear' },
  { id: 'bear_moonfang', cls: 'druid', adv: 'moonfang', form: 'bear' },
  { id: 'bear_eclipsefang', cls: 'druid', adv: 'moonfang', asc: 'eclipsefang', form: 'bear' },
  { id: 'bear_grovecaller', cls: 'druid', adv: 'grovecaller', form: 'bear' },
  { id: 'bear_eldergrove', cls: 'druid', adv: 'grovecaller', asc: 'eldergrove', form: 'bear' },
  { id: 'wraith_necromancer', cls: 'druid', adv: 'necromancer', form: 'wraith' },
  { id: 'wraith_lich', cls: 'druid', adv: 'necromancer', asc: 'lich', form: 'wraith' },
  { id: 'wraith_boneemperor', cls: 'druid', adv: 'necromancer', asc: 'lich', rasc: 'boneemperor', form: 'wraith' },
  { id: 'novice', cls: 'novice' }
];
const FR = [['idle', 0], ['idle', .8], ['walk', .25], ['attack', 'w'], ['attack', 'h'], ['hit', .07]];
const C = 300, T = 1100, RY = 860, S = .9 * 3.2;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 400, height: 400 } });
  const src = ['art.js', 'rig.js', 'skins.js', 'asclooks.js', 'radart.js', 'radlooks_a.js', 'radlooks_b.js', 'druidart.js', 'darkart_hk.js', 'darkart_nc.js'].map(f => `<script src="file://${ROOT}/${f}"></script>`).join('');
  fs.writeFileSync(OUT + '/heroanchors.html', `<body>${src}</body>`);
  await p.goto('file://' + OUT + '/heroanchors.html');
  await p.waitForFunction(() => typeof AscLook !== 'undefined' && typeof RadLook !== 'undefined' && typeof DruidArt !== 'undefined');
  const res = await p.evaluate(async ([ROWS, FR, C, T, RY, S]) => {
    const lookOf = (cls, t, adv, asc, form, rasc) => form === 'bear' ? [DruidArt.bear(adv, asc, t, rasc), DruidArt.bearAnims()] : rasc && RadLook.has(rasc) ? [RadLook.rig(rasc, cls, t), RadLook.anims(rasc, cls)] : asc && AscLook.has(asc) ? [AscLook.rig(asc, cls, t), AscLook.anims(asc, cls)] : adv === 'hellknight' && AscLook.has(adv) ? [AscLook.rig(adv, cls, t), AscLook.anims(adv, cls)] : [Art.hero(cls, t, adv, null, null), Art.anims.hero(cls)];
    const out = {};
    for (const R of ROWS) {
      const [svg, an] = lookOf(R.cls, 3, R.adv, R.asc, R.form, R.rasc);
      let rig = await Rig.load(svg, 1.2 * 3.2);
      if (R.form === 'wraith') rig = Rig.tint(rig, '#7affb0', .42);
      let bx0 = T, by0 = T, bx1 = 0, by1 = 0;
      for (const [a, f] of FR) {
        const A = new Rig.Actor(rig, an), d = an[a].d, t = f === 'h' ? an[a].hit : f === 'w' ? an[a].hit * .55 : f * d;
        if (a !== 'idle') A.play(a); A.update(t);
        const c = document.createElement('canvas'); c.width = T; c.height = T; const cx = c.getContext('2d');
        Rig.draw(cx, rig, A.pose(), T / 2, RY, S);
        const px = cx.getImageData(0, 0, T, T).data;
        for (let y = 0; y < T; y += 2) for (let xx = 0; xx < T; xx += 2) if (px[(y * T + xx) * 4 + 3] > 12) { if (xx < bx0) bx0 = xx; if (xx > bx1) bx1 = xx; if (y < by0) by0 = y; if (y > by1) by1 = y; }
      }
      const gyT = Math.max(by1, RY), fit = Math.min(1, (C - 30) / (bx1 - bx0 + 20), (C - 40) / (gyT - by0 + 20));
      out[R.id] = { fit: +(fit * S).toFixed(5), x: +(C / 2 - ((bx0 + bx1) / 2 - T / 2) * fit).toFixed(2), y: +(C - 24 - (gyT - RY) * fit).toFixed(2) };
    }
    return out;
  }, [ROWS, FR, C, T, RY, S]);
  const order = ROWS.map(r => r.id);
  fs.writeFileSync(path.join(ROOT, 'art/heroes_src/anchors.json'), JSON.stringify({ order, rows: res }, null, 1) + '\n');
  console.log(order.length, 'rows');
  await b.close();
})();
