import json, os, re
import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, OUT = os.path.join(ROOT, 'art/heroes_src'), os.path.join(ROOT, 'img/heroes')
SPEC = os.path.join(SRC, 'anims.json')


def frames(path, n, drop):
    im = np.asarray(Image.open(path).convert('RGBA'))
    a = im[..., 3]
    lab, k = ndimage.label(a > 24)
    area = ndimage.sum(np.ones_like(lab), lab, range(1, k + 1))
    sl = ndimage.find_objects(lab)
    big = sorted([i for i in range(k) if area[i] > .2 * area.max()], key=lambda i: sl[i][1].start)
    if len(big) != n:
        raise SystemExit('%s: found %d frames, expected %d' % (path, len(big), n))
    mid = [(sl[i][1].start + sl[i][1].stop) / 2 for i in big]
    own = np.zeros(k + 1, int)
    for j, i in enumerate(big):
        own[i + 1] = j + 1
    for i in range(k):
        if own[i + 1] or area[i] < 40:
            continue
        c = (sl[i][1].start + sl[i][1].stop) / 2
        own[i + 1] = int(np.argmin([abs(c - m) for m in mid])) + 1
    who = own[lab]
    out = []
    for j in range(n):
        if j in drop:
            continue
        m = ndimage.binary_dilation(who == j + 1, iterations=6)
        ys, xs = np.where(m)
        y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
        c = im[y0:y1, x0:x1].copy()
        c[..., 3] = c[..., 3] * m[y0:y1, x0:x1]
        body = who[y0:y1, x0:x1] == j + 1
        cx, gy = foot(c, body)
        out.append((Image.fromarray(c, 'RGBA'), cx, gy, body))
    return out


def foot(c, m):
    r, g, b = (c[..., i].astype(int) for i in range(3))
    sh = m & (b > 90) & (b > r + 50) & (b > g + 25)
    sh[:sh.shape[0] // 2] = False
    ys, xs = np.where(sh)
    gy = ys.max()
    return xs[ys > gy - 6].mean(), gy


def height(f):
    by = np.where(f[3])[0]
    return by.max() - by.min()


def build(hid, M):
    spec = json.load(open(SPEC))[hid]
    old = Image.open(os.path.join(OUT, hid + '.webp')).convert('RGBA')
    c0 = np.asarray(old.crop((0, 0, M['w'], M['h'])))
    f0 = c0[..., 3] > 24
    H0 = np.ptp(np.where(f0)[0])
    sx, sy = foot(c0, f0)
    dx, lift = M['cx'] - sx, sy - M['gy']
    placed, a = [], {}
    for an in spec['order']:
        S = spec['anims'][an]
        fr = frames(os.path.join(SRC, spec['dir'], an + '.png'), S['n'], S.get('drop', []))
        k = H0 / height(fr[S.get('ref', 0)])
        a[an] = [len(placed), len(fr)]
        for im, cx, gy, _ in fr:
            w, h = max(1, round(im.width * k)), max(1, round(im.height * k))
            placed.append((im.resize((w, h), Image.LANCZOS), cx * k, gy * k))
    L = max(p[1] for p in placed)
    R = max(p[0].width - p[1] for p in placed)
    T = max(p[2] for p in placed)
    B = max(p[0].height - p[2] for p in placed)
    w, h = int(np.ceil(L + R)), int(np.ceil(T + B))
    strip = Image.new('RGBA', (w * len(placed), h))
    for i, (im, cx, gy) in enumerate(placed):
        strip.paste(im, (i * w + round(L - cx), round(T - gy)), im)
    strip.save(os.path.join(OUT, hid + '.webp'), 'WEBP', quality=84, method=4)
    print(hid, len(placed), w, h)
    return {'w': w, 'h': h, 'cx': round(L + dx, 1), 'gy': round(T - lift, 1), 'a': a}


def apply(meta):
    if not os.path.exists(SPEC):
        return meta
    for hid in json.load(open(SPEC)):
        if hid in meta:
            meta[hid] = build(hid, meta[hid])
    return meta


def main():
    p = os.path.join(ROOT, 'herosprites.js')
    src = open(p).read()
    m = re.match(r'const HeroSprites = \{ u: ([\d.]+), s: (.*) \};\n$', src, re.S)
    meta = json.loads(m.group(2))
    for hid in json.load(open(SPEC)):
        if 'a' in meta[hid]:
            raise SystemExit('%s already has frames; rerun tools/heroimport.py instead' % hid)
    apply(meta)
    with open(p, 'w') as fp:
        fp.write('const HeroSprites = { u: %s, s: %s };\n' % (m.group(1), json.dumps(meta, separators=(',', ':'))))


if __name__ == '__main__':
    main()
