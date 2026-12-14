const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const { chromium } = require('playwright');
const html = `<!doctype html><body style="margin:0"><script src="../../art.js"></script><script src="../../rig.js"></script><script>
async function make(n, mask) {
  const c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d');
  const g = x.createRadialGradient(n / 2, n * .42, n * .05, n / 2, n / 2, n * .7); g.addColorStop(0, '#6a4aa8'); g.addColorStop(1, '#21182f');
  x.fillStyle = g;
  if (mask) x.fillRect(0, 0, n, n); else { x.beginPath(); x.roundRect(0, 0, n, n, n * .22); x.fill(); }
  x.fillStyle = 'rgba(255,201,74,.18)'; x.beginPath(); x.arc(n / 2, n * .44, n * .3, 0, 7); x.fill();
  const rig = await Rig.load(Art.hero('warrior', 4, null, { helmet: 4, armor: 4, gloves: 3, boots: 3 }), n / 300);
  const sc = (mask ? 1.05 : 1.35) * n / 300;
  Rig.shadow(x, n / 2, n * (mask ? .8 : .9), n * .12, .3);
  Rig.draw(x, rig, new Rig.Actor(rig, Art.anims.hero('warrior')).pose(), n / 2, n * (mask ? .8 : .9), sc);
  return c.toDataURL('image/png');
}
</script>`;
(async () => {
  fs.writeFileSync(path.join(OUT, 'icon.html'), html);
  const b = await chromium.launch(), p = await b.newPage();
  p.on('pageerror', e => console.log(e.message));
  await p.goto('file://' + path.join(OUT, 'icon.html'));
  for (const [n, m, f] of [[192, 0, 'icon-192.png'], [512, 0, 'icon-512.png'], [512, 1, 'maskable-512.png'], [180, 1, 'apple-touch-icon.png'], [32, 0, 'favicon-32.png']]) {
    const d = await p.evaluate(([n, m]) => make(n, m), [n, m]);
    fs.writeFileSync(path.join(ROOT, 'icons', f), Buffer.from(d.split(',')[1], 'base64'));
  }
  await b.close();
})();
