const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 1300 }, deviceScaleFactor: Number(process.env.DPR || 1) });
  p.on('pageerror', e => console.log('pageerror:', e.message));
  fs.writeFileSync(OUT + '/skins.html', `<body style="margin:0;background:#8ad0f0"><canvas id="c" width="1200" height="1300"></canvas><script src="file://${ROOT}/art.js"></script><script src="file://${ROOT}/rig.js"></script><script src="file://${ROOT}/skins.js"></script></body>`);
  await p.goto('file://' + OUT + '/skins.html');
  await p.waitForFunction(() => typeof HeroSkin !== 'undefined');
  const err = await p.evaluate(async (anim) => {
    const x = document.getElementById('c').getContext('2d'), CL = ['warrior', 'archer', 'mage'], when = { idle: .5, attack: .3, walk: .15 };
    try {
      let row = 0;
      for (const id of HeroSkin.ids) {
        let col = 0;
        for (const cls of CL) for (const an of ['idle', anim]) {
          const rig = await Rig.load(HeroSkin.rig(id, cls, col === 1 ? 5 : 2), 1.2), A = new Rig.Actor(rig, HeroSkin.anims(id, cls)); A.play(an); A.update(when[an] || .3);
          const cx = 100 + col * 200, cy = 200 + row * 210; Rig.shadow(x, cx, cy, 40); Rig.draw(x, rig, A.pose(), cx, cy, .9);
          x.fillStyle = '#2b1d2f'; x.font = 'bold 14px sans-serif'; x.fillText(`${id} ${cls} ${an}`, cx - 90, cy + 18); col++;
        }
        row++;
      }
    } catch (e) { return e.stack; }
  }, process.env.ANIM || 'attack');
  if (err) console.log(err);
  await p.screenshot({ path: OUT + '/skins.png' });
  await b.close();
})();
