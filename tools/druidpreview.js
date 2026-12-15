const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const W = 1700, H = 1500;
  const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: Number(process.env.DPR || 1) });
  p.on('pageerror', e => console.log('pageerror:', e.message));
  p.on('console', m => console.log('console:', m.text()));
  const src = ['art.js', 'rig.js', 'skins.js', 'asclooks.js', 'druidart.js'].map(f => `<script src="file://${ROOT}/${f}"></script>`).join('');
  fs.writeFileSync(OUT + '/druidpreview.html', `<body style="margin:0;background:#6a7a9a"><canvas id="c" width="${W}" height="${H}"></canvas>${src}`);
  await p.goto('file://' + OUT + '/druidpreview.html');
  await p.waitForFunction(() => typeof AscLook !== 'undefined');
  const err = await p.evaluate(async ({ an, at }) => {
    const x = document.getElementById('c').getContext('2d');
    const lab = (s, cx, cy) => { x.fillStyle = '#1b1430'; x.font = 'bold 13px sans-serif'; x.textAlign = 'center'; x.fillText(s, cx, cy + 20); };
    const put = async (rig, anims, cx, cy, s, l, a = an, t = at) => {
      await Rig.load(rig, 1.2);
      const A = new Rig.Actor(rig, anims); A.play(a); A.update(t);
      Rig.shadow(x, cx, cy, 40 * s / .8); Rig.draw(x, rig, A.pose(), cx, cy, s); lab(l, cx, cy);
    };
    const img = svg => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); });
    try {
      x.fillStyle = '#1b1430'; x.font = 'bold 18px sans-serif'; x.fillText('Druid preview', 14, 24);
      const r1 = [
        [Art.hero('warrior', 2), Art.anims.hero('warrior'), 'warrior'],
        [Art.hero('archer', 2), Art.anims.hero('archer'), 'archer'],
        [Art.hero('druid', 0), Art.anims.hero('druid'), 'druid t0'],
        [Art.hero('druid', 2, null, { helmet: 2, armor: 2, gloves: 2, boots: 2 }), Art.anims.hero('druid'), 'druid gear 2'],
        [Art.hero('druid', 4, null, { helmet: 4, armor: 4, gloves: 4, boots: 4 }), Art.anims.hero('druid'), 'druid gear 4'],
        [Art.hero('druid', 3, 'moonfang'), Art.anims.hero('druid'), 'moonfang'],
        [Art.hero('druid', 3, 'grovecaller'), Art.anims.hero('druid'), 'grovecaller'],
        ...['eclipsefang', 'eldergrove'].filter(AscLook.has).map(a => [AscLook.rig(a, 'druid', 4), AscLook.anims(a, 'druid'), a])
      ];
      for (let i = 0; i < r1.length; i++) await put(r1[i][0], r1[i][1], 80 + i * 160, 250, .8, r1[i][2]);
      const fm = [[null, null, 'bear'], ['moonfang', null, 'moonfang bear'], ['grovecaller', null, 'grovecaller bear'], ['moonfang', 'eclipsefang', 'eclipsefang bear'], ['grovecaller', 'eldergrove', 'eldergrove bear']];
      if (typeof DruidArt !== 'undefined') for (let i = 0; i < fm.length; i++) await put(DruidArt.bear(fm[i][0], fm[i][1], 3), DruidArt.bearAnims(), 120 + i * 280, 540, .8, fm[i][2]);
      for (let t = 0; t < 7; t++) { const i = await img(Art.icon('weapon', t, 'druid')); x.drawImage(i, 30 + t * 140, 600, 112, 112); lab('totem t' + t, 86 + t * 140, 702); }
      const ids = HeroSkin.ids;
      for (let i = 0; i < ids.length; i++) await put(HeroSkin.rig(ids[i], 'druid', 2), HeroSkin.anims(ids[i], 'druid'), 90 + i * 170, 960, .8, ids[i]);
      for (let i = 0; i < ids.length; i++) await put(HeroSkin.rig(ids[i], 'druid', 5), HeroSkin.anims(ids[i], 'druid'), 90 + i * 170, 1200, .8, ids[i] + ' t5 atk', 'attack', .2);
      const ac = [['idle', .5], ['attack', .22], ['attack', .4], ['cast', .3], ['walk', .2], ['hit', .06]];
      if (typeof DruidArt !== 'undefined') for (let i = 0; i < ac.length; i++) await put(DruidArt.bear('moonfang', null, 2), DruidArt.bearAnims(), 90 + i * 230, 1440, .55, 'bear ' + ac[i][0] + ' ' + ac[i][1], ac[i][0], ac[i][1]);
      for (let i = 0; i < 2; i++) await put(Art.hero('druid', 2), Art.anims.hero('druid'), 1480 + i * 120, 1440, .55, 'druid ' + ['attack', 'cast'][i], ['attack', 'cast'][i], [.22, .3][i]);
    } catch (e) { return e.stack; }
  }, { an: process.env.AN || 'idle', at: Number(process.env.AT || .5) });
  if (err) console.log(err);
  await p.screenshot({ path: OUT + '/druid_sheet.png' });
  await b.close();
  console.log('ok');
})();
