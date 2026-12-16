const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const { chromium } = require('playwright');
const name = process.env.NAME || 'hkpreview';
(async () => {
  const b = await chromium.launch();
  const W = 1240, H = 3 * 260 + 20;
  const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: Number(process.env.DPR || 1) });
  p.on('pageerror', e => console.log('pageerror:', e.message));
  const src = ['art.js', 'rig.js', 'skins.js', 'asclooks.js', 'radart.js', 'radlooks_a.js', 'radlooks_b.js', 'druidart.js', 'darkart_hk.js'].map(f => `<script src="file://${ROOT}/${f}"></script>`).join('');
  fs.writeFileSync(OUT + '/hkpreview.html', `<body style="margin:0;background:#5a4a5a"><canvas id="c" width="${W}" height="${H}"></canvas>${src}`);
  await p.goto('file://' + OUT + '/hkpreview.html');
  await p.waitForFunction(() => typeof AscLook !== 'undefined' && typeof RadLook !== 'undefined');
  const err = await p.evaluate(async () => {
    const x = document.getElementById('c').getContext('2d');
    const look = (row, t) => row === 0 ? [AscLook.rig('hellknight', 'warrior', t), AscLook.anims('hellknight', 'warrior')]
      : row === 1 ? [AscLook.rig('dreadknight', 'warrior', t), AscLook.anims('dreadknight', 'warrior')] : [RadLook.rig('sovereign', 'warrior', t), RadLook.anims('sovereign', 'warrior')];
    const cells = [[1, 'idle', .2], [3, 'idle', .6], [5, 'idle', 1.1], [6, 'attack', .25], [6, 'hit', .1], [6, 'idle', .9]];
    try {
      for (let row = 0; row < 3; row++) for (let col = 0; col < cells.length; col++) {
        const [t, an, at] = cells[col], [svg, anims] = look(row, t), rig = await Rig.load(svg, 1.2);
        const A = new Rig.Actor(rig, anims); A.play(anims[an] ? an : 'idle'); A.update(at);
        const cx = 105 + col * 205, cy = 225 + row * 260; Rig.shadow(x, cx, cy, 40); Rig.draw(x, rig, A.pose(), cx, cy, .9);
        x.fillStyle = '#fff'; x.font = 'bold 14px sans-serif'; x.fillText(`${['hellknight', 'dreadknight', 'sovereign'][row]} t${t} ${an}`, cx - 90, cy + 22);
      }
    } catch (e) { return e.stack; }
  });
  if (err) console.log(err);
  await p.screenshot({ path: OUT + '/' + name + '.png' });
  await b.close();
  console.log('ok');
})();
