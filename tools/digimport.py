import os
import numpy as np
from PIL import Image
from scipy import ndimage

SRC = os.path.join(os.path.dirname(__file__), '..', 'art', 'dig_src')
OUT = os.path.join(SRC, 'out')

TILES = ['rock', 'crack1', 'crack2', 'shatter', 'hole', 'stairs', 'vein_thread', 'vein_ore']
LOOT = ['thread', 'ore_ruby', 'ore_sapphire', 'ore_topaz', 'ore_emerald', 'ore_amethyst',
        'shard', 'gold', 'dust', 'pickaxes', 'chest', 'fossil']


def cells(path, cols, rows):
    a = np.asarray(Image.open(path).convert('RGBA'))
    h, w = a.shape[:2]
    for r in range(rows):
        for c in range(cols):
            yield a[r * h // rows:(r + 1) * h // rows, c * w // cols:(c + 1) * w // cols].copy()


def clean(cell, grow, minarea):
    m = cell[..., 3] > 40
    lab, k = ndimage.label(m)
    sizes = ndimage.sum(m, lab, range(1, k + 1))
    keep = np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s >= minarea])
    keep = ndimage.binary_dilation(keep, iterations=grow)
    cell[..., 3] = np.where(keep, cell[..., 3], 0)
    ys, xs = np.where(cell[..., 3] > 8)
    return cell, (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)


def square(cell, box, size, tight):
    x0, y0, x1, y1 = box
    side = max(x1 - x0, y1 - y0)
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    im = Image.fromarray(cell)
    if tight:
        im = im.crop((x0, y0, x1, y1)).resize((size, size), Image.LANCZOS)
    else:
        half = side / 2 * 1.04
        im = im.crop((round(cx - half), round(cy - half), round(cx + half), round(cy + half)))
        im = im.resize((size, size), Image.LANCZOS)
    return im


def main():
    os.makedirs(OUT, exist_ok=True)
    rock_box = None
    for n, cell in zip(TILES, cells(os.path.join(SRC, 'tiles.png'), 4, 2)):
        cell, box = clean(cell, 30 if n == 'shatter' else 6, 150)
        if n == 'rock':
            rock_box = box
        if n == 'shatter':
            x0, y0, x1, y1 = rock_box
            pad = 60
            box = (x0 - pad, y0 - pad, x1 + pad, y1 + pad)
            square(cell, box, 168, True).save(os.path.join(OUT, f'tile_{n}.webp'), quality=90)
            continue
        square(cell, box, 128, True).save(os.path.join(OUT, f'tile_{n}.webp'), quality=90)
    for n, cell in zip(LOOT, cells(os.path.join(SRC, 'loot.png'), 4, 3)):
        cell, box = clean(cell, 24, 400)
        square(cell, box, 128, False).save(os.path.join(OUT, f'loot_{n}.webp'), quality=90)


if __name__ == '__main__':
    main()
