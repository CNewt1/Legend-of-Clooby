const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '../..'), OUT = path.join(ROOT, 'tools/out');
fs.mkdirSync(OUT, { recursive: true });
const { execSync } = require('child_process');
execSync('python3 ' + path.join(__dirname, 'build.py'));
const { chromium } = require('playwright');
const Core = require(ROOT + '/game.js');
const only = (process.env.ONLY || '').split(',').filter(Boolean);
const list = Object.keys(Core.ASC).filter(a => !only.length || only.includes(a)).map(a => [a, Core.ASC[a].of, Core.ADV[Core.ASC[a].of].of]);
(async () => {
  const b = await chromium.launch();
  const W = 1240, H = 40 + list.length * 230;
  const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: Number(process.env.DPR || 1) });
  p.on('pageerror', e => console.log('pageerror:', e.message));
  const src = ['art.js', 'rig.js', 'skins.js', 'asclooks.js'].map(f => `<script src="file://${ROOT}/${f}"></script>`).join('');
  fs.writeFileSync(OUT + '/asclooks.html', `<body style="margin:0;background:#6a7a9a"><canvas id="c" width="${W}" height="${H}"></canvas>${src}`);
  await p.goto('file://' + OUT + '/asclooks.html');
  await p.waitForFunction(() => typeof AscLook !== 'undefined');
  const err = await p.evaluate(async list => {
    const x = document.getElementById('c').getContext('2d');
    const cells = [['base', 2, 'idle', .5], ['t1', 1, 'idle', .2], ['t3', 3, 'idle', .6], ['t3', 3, 'idle', 1.1], ['t5', 5, 'attack', .3], ['t6', 6, 'idle', .9]];
    try {
      let row = 0;
      for (const [a, adv, cls] of list) {
        let col = 0;
        for (const [lb, t, an, at] of cells) {
          const base = lb === 'base';
          if (!base && !AscLook.has(a)) { col++; continue; }
          const rig = await Rig.load(base ? Art.hero(cls, t, adv) : AscLook.rig(a, cls, t), 1.2);
          const A = new Rig.Actor(rig, base ? Art.anims.hero(cls) : AscLook.anims(a, cls)); A.play(an); A.update(at);
          const cx = 105 + col * 205, cy = 215 + row * 230; Rig.shadow(x, cx, cy, 40); Rig.draw(x, rig, A.pose(), cx, cy, .9);
          x.fillStyle = '#1b1430'; x.font = 'bold 14px sans-serif'; x.fillText(`${base ? adv : a} ${lb} ${an}`, cx - 90, cy + 20); col++;
        }
        row++;
      }
    } catch (e) { return e.stack; }
  }, list);
  if (err) console.log(err);
  await p.screenshot({ path: OUT + '/asclooks' + (only.length === 1 ? '_' + only[0] : '') + '.png' });
  await b.close();
  console.log('ok');
})();
