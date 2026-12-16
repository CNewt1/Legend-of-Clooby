import json, os
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, OUT = os.path.join(ROOT, 'art/bg_src'), os.path.join(ROOT, 'img/bg')
LAYERS = ['1_sky', '2_far', '3_middle', '4_ground', '5_foreground']
W, H, SEAM = 1600, 840, .08


def tile(a):
    w = a.shape[1]
    s = int(w * SEAM)
    keep = w - s
    pm = a.copy()
    pm[..., :3] *= pm[..., 3:] / 255
    t = (np.arange(s) / s)[None, :, None]
    out = pm[:, :keep].copy()
    out[:, :s] = pm[:, :s] * t + pm[:, keep:] * (1 - t)
    al = out[..., 3:]
    out[..., :3] = np.where(al > 0, out[..., :3] * 255 / np.maximum(al, 1e-3), 0)
    return out


def main():
    os.makedirs(OUT, exist_ok=True)
    keys = sorted(d for d in os.listdir(SRC) if os.path.isdir(os.path.join(SRC, d)))
    for k in keys:
        for i, n in enumerate(LAYERS):
            a = np.asarray(Image.open(os.path.join(SRC, k, n + '.png')).convert('RGBA')).astype(float)
            if i == 0:
                a[..., 3] = 255
            im = Image.fromarray(np.clip(tile(a), 0, 255).astype(np.uint8), 'RGBA').resize((W, H), Image.LANCZOS)
            if i == 0:
                im = im.convert('RGB')
            im.save(os.path.join(OUT, f'{k}_{i}.webp'), 'WEBP', quality=86, method=6)
        print(k)
    with open(os.path.join(ROOT, 'bgpaint.js'), 'w') as fp:
        fp.write('const BgPaint = ' + json.dumps(keys) + ';\n')


if __name__ == '__main__':
    main()
