import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

SRC = os.path.join(os.path.dirname(__file__), '..', 'art', 'hearth_src')
OUT = os.path.join(SRC, 'out')

NAMES = ['hearthfire', 'tower', 'classhall', 'post', 'forge', 'market',
         'workshop', 'petden', 'records', 'relics', 'dig', 'stable']
PLOTS = {
    'tower': (320, 600, 330), 'classhall': (710, 650, 370), 'post': (1110, 600, 360),
    'forge': (290, 1110, 380), 'market': (695, 1200, 370), 'workshop': (1120, 1105, 360),
    'petden': (285, 1690, 390), 'records': (715, 1785, 360), 'relics': (1130, 1680, 340),
    'dig': (290, 2290, 400), 'stable': (720, 2340, 390), 'hearthfire': (1130, 2275, 330),
}
HCAP = 410


def cut_buildings(kind):
    sheet = Image.open(os.path.join(SRC, f'buildings_{kind}.png')).convert('RGBA')
    a = np.asarray(sheet)
    sw, sh = sheet.size
    out = {}
    for i, n in enumerate(NAMES):
        r, c = divmod(i, 4)
        x0, y0 = c * sw // 4, r * sh // 3
        cell = a[y0:(r + 1) * sh // 3, x0:(c + 1) * sw // 4]
        m = cell[..., 3] > 40
        lab, k = ndimage.label(m)
        big = np.argmax(ndimage.sum(m, lab, range(1, k + 1))) + 1
        ys, xs = np.where(lab == big)
        pad = 40
        crop = Image.fromarray(cell).crop((max(0, xs.min() - pad), max(0, ys.min() - pad),
                                           min(cell.shape[1], xs.max() + 1 + pad), ys.max() + 1))
        out[n] = crop
    return out


def shadow(img, x, y, w):
    m = Image.new('L', img.size, 0)
    ImageDraw.Draw(m).ellipse((x - w * .5, y - w * .08, x + w * .5, y + w * .08), fill=110)
    blk = Image.new('RGBA', img.size, (16, 22, 14, 0))
    blk.putalpha(m.filter(ImageFilter.GaussianBlur(14)))
    img.alpha_composite(blk)


def place(im, x, base, s):
    cols = np.where((np.asarray(im)[..., 3] > 40).any(0))[0]
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    cx = (cols[0] + cols[-1]) / 2 * s
    return im, (round(x - cx), base - im.height)


def main():
    os.makedirs(OUT, exist_ok=True)
    blds = cut_buildings('restored')
    ruins = cut_buildings('ruined')
    ground = Image.open(os.path.join(SRC, 'hearth_backdrop.jpg')).convert('RGBA')
    rows = []
    for n, (x, base, w) in PLOTS.items():
        im = blds[n]
        cols = np.where((np.asarray(im)[..., 3] > 40).any(0))[0]
        s = min(w / (cols[-1] - cols[0] + 1), HCAP / im.height)
        rows.append((base, n, place(im, x, base, s), place(ruins[n], x, base, s), x, w))
    rows.sort(key=lambda r: r[0])
    for base, n, _, _, x, w in rows:
        shadow(ground, x, base - 8, w)
    bg, bg_ruin = ground.copy(), ground.copy()
    with open(os.path.join(OUT, 'placements.txt'), 'w') as f:
        for base, n, (im, pos), (rim, rpos), x, w in rows:
            bg.alpha_composite(im, pos)
            bg_ruin.alpha_composite(rim, rpos)
            im.save(os.path.join(OUT, f'placed_{n}.webp'), quality=90)
            rim.save(os.path.join(OUT, f'placed_{n}_ruin.webp'), quality=90)
            f.write(f'{n} {pos[0]} {pos[1]} {im.width} {im.height} {rpos[0]} {rpos[1]} {rim.width} {rim.height}\n')
    bg.convert('RGB').save(os.path.join(OUT, 'hearth_bg.webp'), quality=88)
    bg_ruin.convert('RGB').save(os.path.join(OUT, 'hearth_bg_ruined.webp'), quality=88)
    ground.convert('RGB').save(os.path.join(OUT, 'hearth_ground.webp'), quality=88)


if __name__ == '__main__':
    main()
