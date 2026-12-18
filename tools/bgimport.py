import json, os
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, OUT = os.path.join(ROOT, 'art/bg_src'), os.path.join(ROOT, 'img/bg')
LAYERS = ['1_sky', '2_far', '3_middle', '4_ground', '5_foreground']
LAYERS3 = ['1_backdrop', '2_scenery', '3_ground']
W, H, SEAM = 1600, 840, .08
DROP = {('frost', 4): .1}


def tile(a, wide):
    w = a.shape[1]
    pm = a.copy()
    pm[..., :3] *= pm[..., 3:] / 255
    small = pm[::4, :, :]
    best, s = None, 0
    for k in range(int(w * .02), int(w * SEAM) + 1, 2):
        d = np.abs(small[:, :6] - small[:, w - k:w - k + 6]).mean() / (np.sqrt(k) if wide else 1)
        if best is None or d < best:
            best, s = d, k
    keep = w - s
    t = (np.arange(s) / s)[None, :, None]
    out = pm[:, :keep].copy()
    out[:, :s] = pm[:, :s] * t + pm[:, keep:] * (1 - t)
    al = out[..., 3:]
    out[..., :3] = np.where(al > 0, out[..., :3] * 255 / np.maximum(al, 1e-3), 0)
    return out


def main():
    os.makedirs(OUT, exist_ok=True)
    keys = sorted(d for d in os.listdir(SRC) if os.path.isdir(os.path.join(SRC, d)))
    counts = {}
    for k in keys:
        names = LAYERS3 if os.path.exists(os.path.join(SRC, k, LAYERS3[0] + '.png')) else LAYERS
        counts[k] = len(names)
        for i, n in enumerate(names):
            a = np.asarray(Image.open(os.path.join(SRC, k, n + '.png')).convert('RGBA')).astype(float)
            if i == 0:
                a[..., 3] = 255
            d = int(a.shape[0] * DROP.get((k, i), 0))
            if d:
                a = np.concatenate([np.zeros_like(a[:d]), a[:-d]])
            im = Image.fromarray(np.clip(tile(a, n not in ('3_middle', '2_scenery')), 0, 255).astype(np.uint8), 'RGBA').resize((W, H), Image.LANCZOS)
            if i == 0:
                im = im.convert('RGB')
            im.save(os.path.join(OUT, f'{k}_{i}.webp'), 'WEBP', quality=86, method=6)
        print(k)
    with open(os.path.join(ROOT, 'bgpaint.js'), 'w') as fp:
        fp.write('const BgPaint = ' + json.dumps(keys) + ';\nconst BgPaintN = ' + json.dumps(counts) + ';\n')


if __name__ == '__main__':
    main()
