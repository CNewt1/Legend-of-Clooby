const path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  await p.goto('file://' + ROOT + '/previews/music_preview.html');
  const r = await p.evaluate(async () => {
    const hp = (d, sr, fc) => { const a = 1 / (1 + 2 * Math.PI * fc / sr); let y = 0, x0 = 0; const o = new Float32Array(d.length); for (let i = 0; i < d.length; i++) { y = a * (y + d[i] - x0); x0 = d[i]; o[i] = y; } return o; };
    const rms = d => Math.sqrt(d.reduce((a, v) => a + v * v, 0) / d.length);
    const out = {};
    for (const k of Music.keys) {
      const c = new OfflineAudioContext(1, 44100 * 8, 44100);
      const buf = await Music.render(c, k, 8, .6), d = buf.getChannelData(0);
      out[k] = [rms(d).toFixed(3), rms(hp(d, 44100, 250)).toFixed(3), d.reduce((a, v) => Math.max(a, Math.abs(v)), 0).toFixed(2)];
    }
    const c = new OfflineAudioContext(1, 44100, 44100), o = c.createOscillator(), g = c.createGain();
    o.type = 'square'; o.frequency.value = 660; g.gain.value = .03; o.connect(g); g.connect(c.destination); o.start(); o.stop(.04);
    const d = (await c.startRendering()).getChannelData(0).slice(0, 1700);
    out.sfxClick = [rms(d).toFixed(3), rms(hp(d, 44100, 250)).toFixed(3)];
    return out;
  });
  for (const k in r) console.log(k.padEnd(9), 'rms', r[k][0], ' phone-band', r[k][1], r[k][2] ? ' peak ' + r[k][2] : '');
  await b.close();
})();
