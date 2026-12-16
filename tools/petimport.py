import json, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, OUT = os.path.join(ROOT, 'art/pets_src'), os.path.join(ROOT, 'img/pets')
SHEETS = [
    ('sheet1_burn_freeze', ['cinderwolf', 'solflare', 'rimewyrm', 'polaris']),
    ('sheet2_shock_bleed', ['voltcub', 'tempest', 'razorwing', 'crimsonreaper']),
    ('sheet3_poison_mark', ['venomoth', 'hydrabell', 'oculynx', 'starfall']),
    ('sheet4_shield_corruption', ['pebblegard', 'aegisseraph', 'gloomhorn', 'cerbie']),
    ('sheet5_summons', ['ossling', 'soulshepherd']),
    ('sheet6_common_uncommon', ['glowbug', 'mossnail', 'emberpup', 'puffowl']),
    ('sheet7_rare', ['tidepup', 'gemhopper', 'thornback', 'bogtoad']),
    ('sheet8_epic', ['stormferret', 'rootling', 'shellguard', 'drake']),
    ('sheet9_legendary', ['rimefox', 'nimbus', 'lunacat', 'krakling']),
]
TW, C, GAP, LH, RP, LINE = 1828, 300, 4, 34, 338, 276
H = 192


def matte(c):
    h, w = c.shape[:2]
    rows = np.array([np.median(np.concatenate([c[y, :5], c[y, -5:]]), 0) for y in range(h)])
    bg = ndimage.uniform_filter1d(rows, 21, axis=0)[:, None, :]
    d = c - bg
    dist = np.sqrt((d ** 2).sum(-1))
    ratio = c / np.maximum(bg, 1)
    flat = (np.abs(ratio[..., 0] - ratio[..., 2]) < .07) & (np.abs(ratio[..., 1] - ratio[..., 2]) < .07) & (ratio.mean(-1) > .55)
    a = np.clip((dist - 22) / 40, 0, 1)
    a[flat] = 0
    core = (dist > 48) & ~flat
    lab, n = ndimage.label(ndimage.binary_dilation(core, iterations=2))
    if n:
        sizes = ndimage.sum(np.ones_like(lab), lab, range(1, n + 1))
        keep = np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s > 80])
        a = a * ndimage.binary_dilation(keep, iterations=3)
    lab, n = ndimage.label(a > .08)
    for i, sl in enumerate(ndimage.find_objects(lab)):
        if sl and sl[0].stop - sl[0].start <= 6 and sl[1].stop - sl[1].start > 12:
            a[sl][lab[sl] == i + 1] = 0
    a = ndimage.gaussian_filter(a, .45)
    solid = a > .92
    f = np.clip(bg + d / np.maximum(a[..., None], .3), 0, 255)
    if solid.any():
        _, (iy, ix) = ndimage.distance_transform_edt(~solid, return_indices=True)
        near = f[iy, ix]
        k = np.clip((a - .35) / .57, 0, 1)[..., None]
        f = f * k + near * (1 - k)
    return np.dstack([f, a * 255])


def clean(c):
    a = c[..., 3].copy()
    lab, n = ndimage.label(a > 24)
    if n:
        sizes = ndimage.sum(np.ones_like(lab), lab, range(1, n + 1))
        keep = np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s > 40])
        a = a * ndimage.binary_dilation(keep, iterations=4)
    return np.dstack([c[..., :3], a])


def main():
    os.makedirs(OUT, exist_ok=True)
    meta = {}
    for name, ids in SHEETS:
        src = np.asarray(Image.open(os.path.join(SRC, name + '.png')).convert('RGBA')).astype(float)
        cut = (src[..., 3] < 10).mean() > .3
        im = src if cut else src[..., :3]
        s = im.shape[1] / TW
        for r, pid in enumerate(ids):
            frames = []
            for i in range(6):
                x0, y0 = (GAP + i * (C + GAP)) * s, (GAP + r * RP + LH) * s
                cs = C * s
                c = im[int(y0 + 3):int(y0 + cs - 3), int(x0 + 3):int(x0 + cs - 3)]
                m = clean(c) if cut else matte(c)
                m[:int(28 * s), :int(170 * s), 3] = 0
                frames.append(m)
            fh, fw = min(f.shape[0] for f in frames), min(f.shape[1] for f in frames)
            frames = [f[:fh, :fw] for f in frames]
            al = np.max([f[..., 3] for f in frames], 0) > 20
            ys, xs = np.where(al)
            gy = (LINE - 3) * s
            if cut:
                feet = []
                for f in frames[:3]:
                    rr = np.where((f[..., 3] > 150).sum(1) >= 3)[0]
                    if len(rr): feet.append(rr.max())
                gy = float(np.median(feet)) - 3 * s if feet else gy
            y0, y1 = max(0, ys.min() - 2), min(fh, max(ys.max() + 2, int(gy) + 1))
            x0, x1 = max(0, xs.min() - 2), min(fw, xs.max() + 2)
            k = H / (y1 - y0)
            ow = int(round((x1 - x0) * k))
            strip = Image.new('RGBA', (ow * 6, H))
            for i, f in enumerate(frames):
                fr = Image.fromarray(f[y0:y1, x0:x1].astype(np.uint8), 'RGBA').resize((ow, H), Image.LANCZOS)
                strip.paste(fr, (i * ow, 0))
            strip.save(os.path.join(OUT, pid + '.webp'), 'WEBP', quality=88, method=6)
            for tag, i in (('i', 0), ('h', 5)):
                fr = strip.crop((i * ow, 0, (i + 1) * ow, H))
                tk = min(118 / H, 132 / ow)
                fr = fr.resize((max(1, round(ow * tk)), round(H * tk)), Image.LANCZOS)
                th = Image.new('RGBA', (150, 150))
                th.paste(fr, (75 - fr.width // 2, 142 - fr.height), fr)
                th.save(os.path.join(OUT, f'{pid}_{tag}.webp'), 'WEBP', quality=90, method=6)
            meta[pid] = {'w': ow, 'h': H, 'gy': round((gy - y0) * k, 1), 'cx': round(((fw / 2) - x0) * k, 1)}
            print(pid, ow, H, meta[pid]['gy'])
    with open(os.path.join(ROOT, 'petsprites.js'), 'w') as fp:
        fp.write('const PetSprites = ' + json.dumps(meta, separators=(',', ':')) + ';\n')


if __name__ == '__main__':
    main()
