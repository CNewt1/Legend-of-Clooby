import json, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, OUT, LAY = os.path.join(ROOT, 'art/heroes_src'), os.path.join(ROOT, 'img/heroes'), os.path.join(ROOT, 'tools/out/rigsheets')
JS = os.path.join(ROOT, 'rigsprites.js')
NAMES = {
    'Head: neutral': 'head', 'Head: blink': 'head_blink', 'Head: battle yell': 'head_yell', 'Head: hurt': 'head_hurt',
    'Helmet: neutral': 'head', 'Helmet: strike': 'head_yell', 'Helmet: hurt': 'head_hurt',
    'Plume': 'crest', 'Halo crest': 'crest', 'Halo crown': 'crest', 'Helmet wing': 'hwing',
    'Torso': 'torso', 'Hips': 'hips', 'Cape: upper': 'cape_up', 'Cape: lower': 'cape_lo',
    'Wing: inner': 'wing_in', 'Wing: outer': 'wing_out',
    'Sword arm: upper': 'swU', 'Sword arm: forearm': 'swF', 'Sword hand: grip': 'swH', 'Sword hand: open': 'swO',
    'Shield arm: upper': 'shU', 'Shield arm: forearm': 'shF', 'Shield hand': 'shH',
    'Leg: thigh': 'thigh', 'Leg: shin': 'shin', 'Leg: foot': 'foot', 'Sword': 'sword', 'Shield': 'shield',
}
KEEP_DOT = {'shield'}
NO_DOT = {'sword'}
FAR = ('thigh', 'shin', 'foot')
STORE = .75
INSET = 4


def dot(c, p):
    r, g, b, a = [c[..., i].astype(int) for i in range(4)]
    red = (r > 150) & (r - g > 90) & (r - b > 90) & (a > 200)
    yy, xx = np.mgrid[:c.shape[0], :c.shape[1]]
    near = (yy - p[1]) ** 2 + (xx - p[0]) ** 2 < 40 ** 2
    lab, n = ndimage.label(red & near)
    if not n:
        return None, None
    sizes = ndimage.sum(np.ones_like(lab), lab, range(1, n + 1))
    cm = ndimage.center_of_mass(np.ones_like(lab), lab, range(1, n + 1))
    best = [(np.hypot(x - p[0], y - p[1]), j + 1) for j, (y, x) in enumerate(cm) if 40 <= sizes[j] <= 200]
    if not best:
        return None, None
    i = min(best)[1]
    m = lab == i
    cy, cx = cm[i - 1]
    return (cx, cy), ndimage.binary_dilation(m, iterations=3)


def inpaint(c, m):
    f = c.astype(float)
    f[..., :3] *= f[..., 3:4] / 255
    known = ~m
    k = np.array([[1, 1, 1], [1, 0, 1], [1, 1, 1]], float)
    for _ in range(60):
        if known.all():
            break
        w = ndimage.convolve(known.astype(float), k, mode='constant')
        acc = np.stack([ndimage.convolve(f[..., i] * known, k, mode='constant') for i in range(4)], -1)
        fill = (~known) & (w > 0)
        f[fill] = acc[fill] / w[fill][:, None]
        known = known | fill
    a = f[..., 3:4]
    f[..., :3] = np.where(a > 0, f[..., :3] * 255 / np.maximum(a, 1e-6), 0)
    return np.clip(f, 0, 255).astype(np.uint8)


def part(a, box, piv, name):
    x0, y0, x1, y1 = [int(round(v)) for v in box]
    c = a[y0 + INSET:y1 - INSET, x0 + INSET:x1 - INSET].copy()
    p = (piv[0] - x0 - INSET, piv[1] - y0 - INSET)
    got, m = dot(c, p) if name not in NO_DOT else (None, None)
    if got:
        p = got
        if name not in KEEP_DOT:
            c = inpaint(c, m)
    al = c[..., 3] > 30
    lab, n = ndimage.label(al)
    sizes = ndimage.sum(np.ones_like(lab), lab, range(1, n + 1))
    big = sizes.max()
    keep = np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s > big * .04])
    keep = ndimage.binary_dilation(keep, iterations=3)
    c[..., 3] = (c[..., 3] * keep).astype(np.uint8)
    ys, xs = np.where(c[..., 3] > 8)
    bx0, by0, bx1, by1 = max(0, xs.min() - 2), max(0, ys.min() - 2), min(c.shape[1], xs.max() + 3), min(c.shape[0], ys.max() + 3)
    c = c[by0:by1, bx0:bx1]
    return c, (p[0] - bx0, p[1] - by0)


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
        import re
        m = re.search(r'=\s*(\{.*\});', open(JS).read(), re.S)
        if m:
            data = json.loads(m.group(1))
    for k in ids:
        L = json.load(open(os.path.join(LAY, f'rig_{k}.json')))
        im = Image.open(os.path.join(SRC, f'rig_{k}.png')).convert('RGBA')
        a = np.array(im)
        sx, sy = im.width / L['size'][0], im.height / L['size'][1]
        ims, piv = {}, {}
        for P in L['parts']:
            n = NAMES[P['part']]
            b = P['box']
            c, p = part(a, (b[0] * sx, b[1] * sy, b[2] * sx, b[3] * sy), (P['pivot'][0] * sx, P['pivot'][1] * sy), n)
            img = Image.fromarray(c)
            img = img.resize((max(1, round(img.width * STORE)), max(1, round(img.height * STORE))), Image.LANCZOS)
            ims[n], piv[n] = img, (p[0] * STORE, p[1] * STORE)
            if n in FAR:
                d = np.array(img).astype(float)
                d[..., :3] *= .74
                ims[n + '_b'], piv[n + '_b'] = Image.fromarray(d.astype(np.uint8)), piv[n]
        sheet, at = pack(ims)
        sheet.save(os.path.join(OUT, f'rig_{k}.webp'), quality=92)
        data[k] = {n: [at[n][0], at[n][1], ims[n].width, ims[n].height, round(piv[n][0], 1), round(piv[n][1], 1)] for n in sorted(ims)}
        print(k, sheet.size, len(ims))
    open(JS, 'w').write('const RigSprites = ' + json.dumps(data, separators=(',', ':')) + ';\n')


main(sys.argv[1:] or ['warrior'])
