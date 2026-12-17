const fs = require('fs');
const path = require('path'), ROOT = path.resolve(__dirname, '..'), OUT = path.join(__dirname, 'out/skillsheets');
fs.mkdirSync(OUT, { recursive: true });
const { chromium } = require('playwright');
const ROWS = [['squire', 'Squire', 'Warrior summon'], ['hound', 'Hound', 'Summon'], ['fox', 'Fox Spirit', 'Archer summon'], ['golem', 'Golem', 'Mage summon'], ['treant', 'Treant', 'Druid summon'], ['eldertreant', 'Elder Treant', 'Grovecaller summon'], ['thrall', 'Thrall', 'Necromancer summon'], ['bonecolossus', 'Bone Colossus', 'Necromancer summon']];
const FR = [['idle 1', 'idle', 0], ['idle 2', 'idle', .5], ['windup', 'attack', 'w'], ['attack hit', 'attack', 'h'], ['spawn', 'spawn', .5], ['leave', 'leave', .5]];
const C = 300, GAP = 4, LH = 34, RP = C + LH + GAP, W = GAP + 6 * (C + GAP);
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + ROOT + '/index.html');
  await p.waitForFunction(() => typeof SkillFx !== 'undefined' && typeof Skills !== 'undefined' && typeof Rig !== 'undefined', null, { timeout: 60000 });
  for (let si = 0; si < ROWS.length; si += 4) {
    const rows = ROWS.slice(si, si + 4);
    const url = await p.evaluate(async ([rows, FR, C, GAP, LH, RP, W]) => {
      const H = GAP + rows.length * RP, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      const x = cv.getContext('2d');
      x.fillStyle = '#8fcdee'; x.fillRect(0, 0, W, H);
      for (let r = 0; r < rows.length; r++) {
        const [k, n, tag] = rows[r], Y = GAP + r * RP;
        x.fillStyle = '#1b1430'; x.font = '700 22px sans-serif'; x.fillText(n, 14, Y + 25);
        x.font = '600 17px sans-serif'; x.fillStyle = '#5a3a8a'; x.fillText(tag + '  (transparent background)', 26 + x.measureText(n).width * 1.32, Y + 25);
        const svg = (SkillFx.SUM[k] || Skills.SUM[k])(), an = SkillFx.SUMANIM[k] ? SkillFx.SUMANIM[k]() : Skills.sumAnims(k);
        const rig = await Rig.load(svg, 1.3 * 3.2), T = 1100, RY = 860, tmp = [];
        let bx0 = T, by0 = T, bx1 = 0, by1 = 0;
        for (const [lab, a, f] of FR) {
          const A = new Rig.Actor(rig, an), d = an[a].d, hit = an[a].hit ?? d * .5, t = f === 'h' ? hit : f === 'w' ? hit * .55 : f * d;
          if (a !== 'idle') A.play(a); A.update(t);
          const c = document.createElement('canvas'); c.width = T; c.height = T; const cx = c.getContext('2d');
          Rig.draw(cx, rig, A.pose(), T / 2, RY, 3.2);
          const px = cx.getImageData(0, 0, T, T).data;
          for (let y = 0; y < T; y += 2) for (let xx = 0; xx < T; xx += 2) if (px[(y * T + xx) * 4 + 3] > 12) { if (xx < bx0) bx0 = xx; if (xx > bx1) bx1 = xx; if (y < by0) by0 = y; if (y > by1) by1 = y; }
          tmp.push([lab, c]);
        }
        const gyT = Math.max(by1, RY), fit = Math.min(1, (C - 30) / (bx1 - bx0 + 20), (C - 40) / (gyT - by0 + 20));
        const gyC = C - 24, ox = C / 2 - ((bx0 + bx1) / 2) * fit, oy = gyC - gyT * fit;
        tmp.forEach(([lab, c], i) => {
          const X = GAP + i * (C + GAP), CY = Y + LH;
          x.fillStyle = i % 2 ? '#a3d8f1' : '#abdcf3'; x.fillRect(X, CY, C, C);
          x.save(); x.beginPath(); x.rect(X, CY, C, C); x.clip();
          x.strokeStyle = 'rgba(27,20,48,.18)'; x.setLineDash([8, 6]); x.lineWidth = 1.5; x.beginPath(); x.moveTo(X + 12, CY + gyC); x.lineTo(X + C - 12, CY + gyC); x.stroke(); x.setLineDash([]);
          x.drawImage(c, X + ox, CY + oy, T * fit, T * fit);
          x.restore();
          x.fillStyle = '#1b1430'; x.font = '600 15px sans-serif'; x.fillText(lab, X + 10, CY + 20);
        });
      }
      return cv.toDataURL('image/png');
    }, [rows, FR, C, GAP, LH, RP, W]);
    const nm = `clooby_summons_${si / 4 + 1}.png`;
    fs.writeFileSync(`${OUT}/${nm}`, Buffer.from(url.split(',')[1], 'base64'));
    console.log(nm, rows.map(r => r[0]).join(' '));
  }
  console.log('errors', errs.join(' | ') || 0); await b.close();
})();
