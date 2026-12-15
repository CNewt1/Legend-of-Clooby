const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const { chromium } = require('playwright');
const IDS = (process.env.IDS || 'bone,wraith,jester,corsair,blossom').split(','), SC = Number(process.env.SC || .72), T = Number(process.env.T || 2);
const CL = (process.env.CLS || 'warrior,archer,mage,druid,novice').split(','), AN = (process.env.AN || 'idle,attack').split(',');
const at = { idle: Number(process.env.IT || .5), attack: .3, walk: .15, cast: .35, hit: .06 };
(async () => {
  const b = await chromium.launch();
  const cw = Math.round(220 * SC), rh = Math.round(250 * SC), W = cw * CL.length * AN.length, H = rh * IDS.length + 130;
  const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  p.on('pageerror', e => console.log('pageerror:', e.message));
  fs.writeFileSync(OUT + '/hsheet.html', `<body style="margin:0;background:#8ad0f0"><canvas id="c" width="${W}" height="${H}"></canvas><script src="file://${ROOT}/art.js"></script><script src="file://${ROOT}/rig.js"></script><script src="file://${ROOT}/skins.js"></script></body>`);
  await p.goto('file://' + OUT + '/hsheet.html');
  await p.waitForFunction(() => typeof HeroSkin !== 'undefined');
  const err = await p.evaluate(async ({ IDS, CL, AN, SC, T, at, cw, rh }) => {
    const x = document.getElementById('c').getContext('2d');
    try {
      for (const [r, id] of IDS.entries()) {
        let col = 0;
        for (const cls of CL) for (const an of AN) {
          const rig = await Rig.load(HeroSkin.rig(id, cls, T), 1.2 * SC / .72), A = new Rig.Actor(rig, HeroSkin.anims(id, cls)); A.play(an); A.update(at[an] || .3);
          const cx = col * cw + cw * .42, cy = (r + 1) * rh - 34 * SC; Rig.shadow(x, cx, cy, 40 * SC / .9); Rig.draw(x, rig, A.pose(), cx, cy, SC);
          x.fillStyle = '#2b1d2f'; x.font = `bold ${Math.round(15 * SC)}px sans-serif`; x.fillText(`${id} ${cls} ${an}`, col * cw + 6, cy + 22 * SC); col++;
        }
      }
      let col = 0;
      for (const id of IDS) for (const cls of ['warrior', 'mage']) {
        const rig = await Rig.load(HeroSkin.rig(id, cls, T), 1), A = new Rig.Actor(rig, HeroSkin.anims(id, cls)); A.play('idle'); A.update(.5);
        const cx = 40 + col * 70, cy = IDS.length * rh + 115; Rig.shadow(x, cx, cy, 18); Rig.draw(x, rig, A.pose(), cx, cy, .55); col++;
      }
    } catch (e) { return e.stack; }
  }, { IDS, CL, AN, SC, T, at, cw, rh });
  if (err) console.log(err);
  await p.screenshot({ path: OUT + '/' + (process.env.NAME || 'hsheet') + '.png' });
  await b.close();
})();
