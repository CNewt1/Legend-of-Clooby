const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const { chromium } = require('playwright');
const Z = +process.env.ZOOM || 1, C = 150, SM = 90, GW = C * 4 + SM + 10, RH = C + 22, COLS = 2, W = GW * COLS + 20;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: W, height: 1600 }, deviceScaleFactor: 1 });
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  fs.writeFileSync(OUT + '/petsheet.html', `<body style="margin:0;background:#8ad0f0"><canvas id="c"></canvas><script src="file://${ROOT}/art.js"></script><script src="file://${ROOT}/rig.js"></script><script src="file://${ROOT}/pets.js"></script></body>`);
  await p.goto('file://' + OUT + '/petsheet.html');
  await p.waitForFunction(() => typeof PetArt !== 'undefined');
  const r = await p.evaluate(async ([C, SM, GW, RH, COLS, W, only, Z]) => {
    const ids = Object.keys(PetArt.rigs).filter(id => !only || only.includes(id)), rows = Math.ceil(ids.length / COLS), fxk = Object.keys(PetArt.fx);
    const cv = document.getElementById('c'); const H = 40 + rows * RH + 30 + Math.ceil(fxk.length / 7) * 110; cv.width = W * Z; cv.height = H * Z;
    const x = cv.getContext('2d'); x.scale(Z, Z);
    x.fillStyle = '#8ad0f0'; x.fillRect(0, 0, W, H);
    const lab = (s, X, Y, sz = 13) => { x.font = `bold ${sz}px sans-serif`; x.lineWidth = 3; x.strokeStyle = '#fff'; x.strokeText(s, X, Y); x.fillStyle = '#2b1d2f'; x.fillText(s, X, Y); };
    ['base idle', 'base hit', 'evo idle', 'evo hit', 'in-game'].forEach((s, i) => { for (let c = 0; c < COLS; c++) lab(s, 10 + c * GW + i * C + 6, 26); });
    try {
      for (let i = 0; i < ids.length; i++) {
        const id = ids[i], gx = 10 + (i % COLS) * GW, gy = 40 + Math.floor(i / COLS) * RH;
        for (let j = 0; j < 4; j++) {
          const evo = j > 1, rig = await Rig.load(PetArt.rigs[id](evo ? 1 : 0), 1.6 * Z), A = new Rig.Actor(rig, PetArt.anims[id]());
          if (j % 2) { A.play('attack'); A.update(A.an.hit); } else A.update(.2);
          const X = gx + j * C;
          x.fillStyle = j > 1 ? '#a8dcf4' : '#9ad6f2'; x.fillRect(X, gy, C - 2, C);
          Rig.shadow(x, X + 75, gy + 140, 26, rig.fly ? .12 : .22); Rig.draw(x, rig, A.pose(), X + 75, gy + (rig.fly ? 128 : 140), .75);
          if (j === 0) lab(id, X + 4, gy + 14, 12);
          if (j === 2) lab(PetArt.evoName[id] || '?', X + 4, gy + 14, 12);
        }
        const ix = gx + 4 * C + 2;
        x.fillStyle = '#8ab85a'; x.fillRect(ix, gy, SM, C); x.fillStyle = '#6a9a4a'; x.fillRect(ix, gy + 66, SM, 9); x.fillRect(ix, gy + 141, SM, 9);
        for (const e of [0, 1]) {
          const rg = await Rig.load(PetArt.rigs[id](e), 1.6 * Z), Y = gy + 66 + e * 75;
          Rig.shadow(x, ix + 45, Y, rg.fly ? 8 : 12, rg.fly ? .12 : .2); Rig.draw(x, rg, new Rig.Actor(rg, PetArt.anims[id]()).pose(), ix + 45, Y, .45);
        }
      }
      const fy = 40 + rows * RH + 20;
      lab('projectiles', 10, fy);
      for (let i = 0; i < fxk.length; i++) {
        const k = fxk[i], im = await Rig.bake(PetArt.fx[k], 1.5 * Z), X = 10 + (i % 7) * 190, Y = fy + 10 + Math.floor(i / 7) * 110;
        x.fillStyle = '#9ad6f2'; x.fillRect(X, Y, 186, 100);
        const s = k === 'drakeBreath' ? .35 : 1, cx = X + (k === 'drakeBreath' ? 40 : 93), cy = Y + 55;
        x.save(); x.translate(cx, cy); x.scale(s, s); x.drawImage(im.cv, im.b[0], im.b[1], im.b[2], im.b[3]); x.restore();
        lab(k, X + 4, Y + 14, 12);
      }
    } catch (e) { return e.stack; }
    return [cv.width, cv.height];
  }, [C, SM, GW, RH, COLS, W, process.env.IDS ? process.env.IDS.split(',') : null, Z]);
  if (typeof r === 'string') console.log(r);
  else { await p.setViewportSize({ width: r[0], height: r[1] }); await p.screenshot({ path: OUT + '/petsheet.png', clip: { x: 0, y: 0, width: r[0], height: r[1] } }); }
  console.log('errors', errs.length, errs.join(' | '));
  await b.close();
})();
