import json, os
import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, OUT = os.path.join(ROOT, 'art/mons_src'), os.path.join(ROOT, 'img/mons')
GAP, LH = 4, 34
UM, UB = 1.3, 1.1


def clean(c, s, boss):
    a = c[..., 3].copy()
    a[:int(30 * s), :int((210 if boss else 160) * s)] = 0
    lab, n = ndimage.label(a > 24)
    if n:
        sizes = ndimage.sum(np.ones_like(lab), lab, range(1, n + 1))
        keep = np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s > 40])
        a = a * ndimage.binary_dilation(keep, iterations=4)
    return np.dstack([c[..., :3], a])


def main():
    os.makedirs(OUT, exist_ok=True)
    A = json.load(open(os.path.join(SRC, 'anchors.json')))
    flips = {k: v.get('flip', []) for k, v in json.load(open(os.path.join(ROOT, 'art/facing.json')))['mons'].items()}
    sheets, specs = {}, {}
    meta = {}
    for mid, R in A.items():
        boss = R['boss']
        C, NF = (440, 8) if boss else (300, 6)
        if R['sheet'] not in sheets:
            sheets[R['sheet']] = np.asarray(Image.open(os.path.join(SRC, R['sheet'] + '.png')).convert('RGBA')).astype(float)
            sp = os.path.join(SRC, R['sheet'] + '.json')
            specs[R['sheet']] = json.load(open(sp)) if os.path.exists(sp) else {}
        im = sheets[R['sheet']]
        s = im.shape[1] / (GAP + NF * (C + GAP))
        spec = specs[R['sheet']].get(mid)
        top = round((GAP + R['row'] * (C + LH + GAP)) * s)
        oy = round((GAP + R['row'] * (C + LH + GAP) + LH) * s) - top if spec else 0
        frames = []
        for i in range(NF):
            x0, y0 = round((GAP + i * (C + GAP)) * s), round((GAP + R['row'] * (C + LH + GAP) + LH) * s)
            cs = round(C * s)
            if spec:
                bot = round((GAP + (R['row'] + 1) * (C + LH + GAP)) * s)
                lo, hi = max(spec[i][0], x0 - cs), min(spec[i][1], x0 + 2 * cs)
                f = np.zeros((bot - top, 3 * cs, 4))
                f[:, lo - x0 + cs:hi - x0 + cs] = im[top:bot, lo:hi]
                f = clean(f, 0, boss)
            else:
                c = im[y0:y0 + cs, x0:x0 + cs].copy()
                c[:3], c[-3:], c[:, :3], c[:, -3:] = 0, 0, 0, 0
                f = np.pad(clean(c, s, boss), ((0, 0), (cs, cs), (0, 0)))
            if i in flips.get(mid, []):
                f = np.roll(f[:, ::-1], round(2 * (R['x'] * s + cs) - (f.shape[1] - 1)), 1)
            frames.append(f)
        al = np.max([f[..., 3] for f in frames], 0) > 16
        ys, xs = np.where(al)
        ax, ay = R['x'] * s + round(C * s), R['y'] * s + oy
        y0, y1 = ys.min(), max(ys.max() + 1, int(ay) + 1)
        x0, x1 = xs.min(), xs.max() + 1
        U = UB if boss else UM
        k = U / (R['fit'] * s)
        ow, oh = max(1, round((x1 - x0) * k)), max(1, round((y1 - y0) * k))
        strip = Image.new('RGBA', (ow * NF, oh))
        for i, f in enumerate(frames):
            fr = Image.fromarray(f[y0:y1, x0:x1].astype(np.uint8), 'RGBA').resize((ow, oh), Image.LANCZOS)
            strip.paste(fr, (i * ow, 0))
        strip.save(os.path.join(OUT, mid + '.webp'), 'WEBP', quality=84, method=4)
        idle = strip.crop((0, 0, ow, oh))
        bb = idle.getchannel('A').point(lambda v: 255 if v > 10 else 0).getbbox()
        idle = idle.crop(bb)
        sz = max(idle.size) + 10
        th = Image.new('RGBA', (sz, sz))
        th.paste(idle, ((sz - idle.width) // 2, (sz - idle.height) // 2), idle)
        th.resize((96, 96), Image.LANCZOS).save(os.path.join(OUT, mid + '_i.webp'), 'WEBP', quality=88, method=4)
        meta[mid] = {'w': ow, 'h': oh, 'cx': round((ax - x0) * k, 1), 'gy': round((ay - y0) * k, 1), 'u': U, 'n': NF, 'atk': R['atk'], 'fly': R['fly']}
        print(mid, ow, oh, meta[mid]['cx'], meta[mid]['gy'])
    with open(os.path.join(ROOT, 'monsprites.js'), 'w') as fp:
        fp.write('const MonSprites = ' + json.dumps(meta, separators=(',', ':')) + ';\n')


if __name__ == '__main__':
    main()
