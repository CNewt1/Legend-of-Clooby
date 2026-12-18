import json, os, re, sys
import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, OUT = os.path.join(ROOT, 'art/heroes_src'), os.path.join(ROOT, 'img/heroes')
JS = os.path.join(ROOT, 'rigsprites.js')
FAR = ('thigh', 'shin', 'foot')
STORE = .5


def comps(a):
    m = ndimage.binary_closing(a[..., 3] > 40, iterations=2)
    lab, n = ndimage.label(m)
    return lab


def cut(a, lab, at, s):
    x, y = at
    i = lab[y, x]
    if not i:
        ys, xs = np.nonzero(lab)
        j = np.argmin((xs - x) ** 2 + (ys - y) ** 2)
        i = lab[ys[j], xs[j]]
    m = ndimage.binary_dilation(lab == i, iterations=3)
    ys, xs = np.nonzero(m)
    x0, y0, x1, y1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
    c = a[y0:y1, x0:x1].copy()
    c[..., 3] = (c[..., 3] * m[y0:y1, x0:x1]).astype(np.uint8)
    k = s * STORE
    im = Image.fromarray(c)
    im = im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS)
    return im, (x0, y0), k


def pack(ims):
    order = sorted(ims, key=lambda k: -ims[k].height)
    W, x, y, rh, at = 1024, 0, 0, 0, {}
    for k in order:
        im = ims[k]
        if x + im.width > W:
            x, y, rh = 0, y + rh + 2, 0
        at[k] = (x, y)
        x += im.width + 2
        rh = max(rh, im.height)
    sheet = Image.new('RGBA', (W, y + rh))
    for k, (px, py) in at.items():
        sheet.paste(ims[k], (px, py))
    return sheet, at


def main(ids):
    data = {}
    if os.path.exists(JS):
        m = re.search(r'=\s*(\{.*\});', open(JS).read(), re.S)
        if m:
            data = json.loads(m.group(1))
    for k in ids:
        C = json.load(open(os.path.join(SRC, f'rig_{k}.json')))
        a = np.array(Image.open(os.path.join(SRC, f'rig_{k}.png')).convert('RGBA'))
        lab = comps(a)
        ims, piv, J = {}, {}, {}
        for n, P in C.items():
            im, (x0, y0), s = cut(a, lab, P['at'], P['s'])
            px, py = P['p']
            ims[n], piv[n] = im, ((px - x0) * s, (py - y0) * s)
            if 'j' in P:
                J[n] = {j: [round((q[0] - px) * s, 1), round((q[1] - py) * s, 1)] for j, q in P['j'].items()}
            if n in FAR:
                d = np.array(im).astype(float)
                d[..., :3] *= .72
                ims[n + '_b'], piv[n + '_b'] = Image.fromarray(d.astype(np.uint8)), piv[n]
        sheet, at = pack(ims)
        sheet.save(os.path.join(OUT, f'rig_{k}.webp'), quality=92)
        data[k] = {'p': {n: [at[n][0], at[n][1], ims[n].width, ims[n].height, round(piv[n][0], 1), round(piv[n][1], 1)] for n in sorted(ims)}, 'j': J}
        print(k, sheet.size, len(ims))
    open(JS, 'w').write('const RigSprites = ' + json.dumps(data, separators=(',', ':')) + ';\n')


main(sys.argv[1:] or ['warrior'])
