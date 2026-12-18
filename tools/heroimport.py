import json, os
import numpy as np
from PIL import Image
from scipy import ndimage
import heroanim

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, OUT = os.path.join(ROOT, 'art/heroes_src'), os.path.join(ROOT, 'img/heroes')
TW, C, GAP, LH, RP = 1828, 300, 4, 34, 338
U = 1.3
OWN = {'novice': 'heroes_12.png'}


def clean(c, s, top):
    a = c[..., 3].copy()
    a[:int(30 * s), :int(160 * s)] = 0
    if top:
        a[:int(24 * s)] = 0
    lab, n = ndimage.label(a > 24)
    if n:
        sizes = ndimage.sum(np.ones_like(lab), lab, range(1, n + 1))
        keep = np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s > 40])
        a = a * ndimage.binary_dilation(keep, iterations=4)
    return np.dstack([c[..., :3], a])


def main():
    os.makedirs(OUT, exist_ok=True)
    A = json.load(open(os.path.join(SRC, 'anchors.json')))
    order, rows = A['order'], A['rows']
    meta = {}
    base = [h for h in order if h not in OWN]
    groups = [('heroes_%02d.png' % (i // 4 + 1), base[i:i + 4]) for i in range(0, len(base), 4)]
    groups += [(OWN[h], [h]) for h in order if h in OWN]
    for name, ids in groups:
        im = np.asarray(Image.open(os.path.join(SRC, name)).convert('RGBA')).astype(float)
        s = im.shape[1] / TW
        for r, hid in enumerate(ids):
            R = rows[hid]
            frames = []
            for i in range(6):
                x0, y0 = round((GAP + i * (C + GAP)) * s), round((GAP + r * RP + LH) * s)
                cs = round(C * s)
                c = im[y0:y0 + cs, x0:x0 + cs].copy()
                c[:3], c[-3:], c[:, :3], c[:, -3:] = 0, 0, 0, 0
                frames.append(clean(c, s, hid in OWN))
            al = np.max([f[..., 3] for f in frames], 0) > 16
            ys, xs = np.where(al)
            ax, ay = R['x'] * s, R['y'] * s
            if hid in OWN:
                fy, fx = np.where(frames[0][..., 3] > 16)
                ay = fy.max() - 4 * s
                ax = fx[fy > fy.max() - 40 * s].mean()
            y0, y1 = ys.min(), max(ys.max() + 1, int(ay) + 1)
            x0, x1 = xs.min(), xs.max() + 1
            k = U / (R['fit'] * s)
            ow, oh = max(1, round((x1 - x0) * k)), max(1, round((y1 - y0) * k))
            strip = Image.new('RGBA', (ow * 6, oh))
            for i, f in enumerate(frames):
                fr = Image.fromarray(f[y0:y1, x0:x1].astype(np.uint8), 'RGBA').resize((ow, oh), Image.LANCZOS)
                strip.paste(fr, (i * ow, 0))
            strip.save(os.path.join(OUT, hid + '.webp'), 'WEBP', quality=84, method=4)
            pk = .9 / U
            fr = strip.crop((0, 0, ow, oh))
            fr = fr.resize((max(1, round(ow * pk)), max(1, round(oh * pk))), Image.LANCZOS)
            pic = Image.new('RGBA', (168, 184))
            pic.paste(fr, (round(84 - (ax - x0) * k * pk), round(176 - (ay - y0) * k * pk)), fr)
            pic.save(os.path.join(OUT, hid + '_p.webp'), 'WEBP', quality=88, method=4)
            pic.crop((22, 4, 146, 128)).resize((96, 96), Image.LANCZOS).save(os.path.join(OUT, hid + '_h.webp'), 'WEBP', quality=88, method=4)
            meta[hid] = {'w': ow, 'h': oh, 'cx': round((ax - x0) * k, 1), 'gy': round((ay - y0) * k, 1)}
            print(hid, ow, oh, meta[hid]['cx'], meta[hid]['gy'])
    heroanim.apply(meta)
    with open(os.path.join(ROOT, 'herosprites.js'), 'w') as fp:
        fp.write('const HeroSprites = { u: %s, s: %s };\n' % (U, json.dumps(meta, separators=(',', ':'))))


if __name__ == '__main__':
    main()
