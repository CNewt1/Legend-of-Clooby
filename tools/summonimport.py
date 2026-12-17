import json, os
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, OUT = os.path.join(ROOT, 'art/summons_src'), os.path.join(ROOT, 'img/summons')
SHEETS = [
    ('summons_squire_hound', ['squire', 'hound']),
    ('summons_fox_golem', ['fox', 'golem']),
    ('summons_treant_eldertreant', ['treant', 'eldertreant']),
    ('summons_thrall_bonecolossus', ['thrall', 'bonecolossus']),
]
BODY = {'squire': 46, 'hound': 42, 'fox': 46, 'golem': 56, 'treant': 69, 'eldertreant': 132, 'thrall': 33, 'bonecolossus': 100}
RES = 3


def runs(v):
    r, s = [], None
    for i, x in enumerate(v):
        if x and s is None:
            s = i
        if not x and s is not None:
            r.append((s, i))
            s = None
    if s is not None:
        r.append((s, len(v)))
    return r


def main():
    os.makedirs(OUT, exist_ok=True)
    flips = {k: v.get('flip', []) for k, v in json.load(open(os.path.join(ROOT, 'art/facing.json'))).get('sums', {}).items()}
    meta = {}
    for name, ids in SHEETS:
        a = np.asarray(Image.open(os.path.join(SRC, name + '.png')).convert('RGBA'))
        al = a[..., 3] > 40
        bands = [r for r in runs(al.sum(1) > 2) if r[1] - r[0] > 60]
        cw = a.shape[1] // 6
        for (y0, y1), sid in zip(bands, ids):
            y0, y1 = max(0, y0 - 6), min(a.shape[0], y1 + 6)
            frames = []
            for i in range(6):
                c = a[y0:y1, i * cw:(i + 1) * cw].copy()
                if i in flips.get(sid, []):
                    c = c[:, ::-1]
                frames.append(c)
            solid = [f[..., 3] > 150 for f in frames]
            feet = [np.where(s.sum(1) >= 3)[0].max() for s in solid[:4]]
            gy = float(np.median(feet))
            ys, xs = np.where(solid[0])
            body = gy - ys.min()
            cx = (xs.min() + xs.max()) / 2
            union = np.max([f[..., 3] for f in frames], 0) > 12
            uy, ux = np.where(union)
            bx0, bx1 = max(0, ux.min() - 2), min(cw, ux.max() + 3)
            by0, by1 = max(0, uy.min() - 2), min(y1 - y0, uy.max() + 3)
            k = BODY[sid] * RES / body
            fw, fh = round((bx1 - bx0) * k), round((by1 - by0) * k)
            strip = Image.new('RGBA', (fw * 6, fh))
            for i, f in enumerate(frames):
                strip.paste(Image.fromarray(f[by0:by1, bx0:bx1]).resize((fw, fh), Image.LANCZOS), (i * fw, 0))
            strip.save(os.path.join(OUT, sid + '.webp'), 'WEBP', quality=88, method=6)
            meta[sid] = {'fw': fw, 'fh': fh, 'gy': round((gy - by0) * k, 1), 'cx': round((cx - bx0) * k, 1), 's': round(1 / RES, 4)}
            print(sid, fw, fh, meta[sid])
    with open(os.path.join(ROOT, 'summonsprites.js'), 'w') as fp:
        fp.write('const SumSprites = ' + json.dumps(meta, separators=(',', ':')) + ';\n')


if __name__ == '__main__':
    main()
