import os, sys
import numpy as np
from PIL import Image
from scipy import ndimage

SRC = os.path.join(os.path.dirname(__file__), '..', 'art', 'pack_src')
OUT = os.path.join(SRC, 'out')

SHEETS = {
    'relics1': ('icon', ['lantern', 'moonstone', 'bell', 'acorn', 'crown', 'locket', 'compass', 'flute',
                         'key', 'hourglass', 'orb', 'charm']),
    'relics2': ('icon', ['frog', 'mirror', 'scale', 'die', 'quill', 'horn', 'urn', 'brooch',
                         'fang', 'beetle', 'purse', 'seed']),
    'gems': ('icon', [f'{g}_{t}' for g in ['ruby', 'sapphire', 'topaz', 'emerald', 'amethyst']
                      for t in ['chipped', 'cut', 'brilliant', 'flawless']]),
    'mantles': ('icon', [f't{i}' for i in range(1, 11)]),
    'heirlooms': ('icon', ['warden', 'lamp', 'sigil', 'crown', 'hearthstone', 'map', 'whistle', 'medal']),
    'workshop': ('icon', ['gilded_draught', 'beesbane_tonic', 'swiftroot_brew', 'ironbark_elixir',
                          'clover_tea', 'midnight_oil', 'sunpetal', 'gravemoss', 'ember_salt', 'swiftroot',
                          'owl_down', 'frost_lily', 'toadstool', 'star_honey', 'cauldron_idle',
                          'cauldron_bubbling']),
    'study': ('icon', ['quick_hinges', 'deep_pockets', 'snack_recipes', 'sharp_picks', 'bigger_satchel',
                       'spare_brew', 'master_smith', 'scholars_focus', 'treasure_sense', 'rune_lore',
                       'patient_hunter', 'keen_eye']),
    'ui_icons': ('icon', ['attack', 'health', 'defense', 'crit', 'extra_hit', 'thorns', 'haste', 'mana',
                          'keyword', 'star', 'nav_hero', 'nav_skills', 'nav_battle', 'nav_hearth',
                          'nav_adventure', 'pickaxe']),
    'ranch': ('frames', [f'{c}_{f}' for c in ['plumpkin', 'fluffram', 'cluckernaut']
                         for f in ['idle1', 'idle2', 'windup', 'strike', 'hurt', 'death']]),
}
COLS = {'gems': 4, 'mantles': 5, 'ranch': 6}


def items(a):
    m = a[..., 3] > 40
    core = ndimage.binary_opening(m, structure=np.ones((11, 11)))
    grown = ndimage.binary_dilation(core, iterations=28)
    lab, k = ndimage.label(grown)
    sizes = ndimage.sum(core, lab, range(1, k + 1))
    keep = [i + 1 for i, s in enumerate(sizes) if s > sizes.max() * .06]
    out = []
    for i in keep:
        ys, xs = np.where(lab == i)
        out.append(((ys.min() + ys.max()) / 2, (xs.min() + xs.max()) / 2, lab == i))
    return out


def rows_of(found, ncols):
    found.sort(key=lambda t: t[0])
    rows = [found[i:i + ncols] for i in range(0, len(found), ncols)]
    return [sorted(r, key=lambda t: t[1]) for r in rows]


def cut(a, mask, box=None):
    b = a.copy()
    b[..., 3] = np.where(mask, b[..., 3], 0)
    if box is None:
        ys, xs = np.where(b[..., 3] > 8)
        box = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
    return Image.fromarray(b).crop(box)


def to_square(im, size):
    side = max(im.size)
    sq = Image.new('RGBA', (side, side))
    sq.alpha_composite(im, ((side - im.width) // 2, (side - im.height) // 2))
    return sq.resize((size, size), Image.LANCZOS)


def main(only=None):
    os.makedirs(OUT, exist_ok=True)
    for sheet, (kind, names) in SHEETS.items():
        if only and sheet not in only:
            continue
        a = np.asarray(Image.open(os.path.join(SRC, sheet + '.png')).convert('RGBA'))
        found = items(a)
        if len(found) != len(names):
            print(sheet, 'found', len(found), 'expected', len(names))
            continue
        ncols = COLS.get(sheet, 4)
        grid = rows_of(found, ncols)
        if kind == 'icon':
            for (cy, cx, m), n in zip([t for r in grid for t in r], names):
                to_square(cut(a, m), 160).save(os.path.join(OUT, f'{sheet}_{n}.webp'), quality=90)
        else:
            per = {}
            for r in grid:
                boxes = []
                for cy, cx, m in r:
                    ys, xs = np.where(m & (a[..., 3] > 8))
                    boxes.append((xs.min(), ys.min(), xs.max(), ys.max()))
                half = max(max(b[2] - b[0], b[3] - b[1]) for b in boxes) // 2 + 6
                base = max(b[3] for b in boxes)
                for (cy, cx, m), b in zip(r, boxes):
                    x = (b[0] + b[2]) // 2
                    box = (x - half, base - 2 * half, x + half, base + 4)
                    per.setdefault(len(per) // 6, []).append(cut(a, m, box))
            frames = [f for k in sorted(per) for f in per[k]]
            for i in range(0, len(frames), 6):
                strip = Image.new('RGBA', (6 * 200, 200))
                for j, f in enumerate(frames[i:i + 6]):
                    strip.alpha_composite(f.resize((200, 200), Image.LANCZOS), (j * 200, 0))
                strip.save(os.path.join(OUT, f'{sheet}_{names[i].split("_")[0]}.webp'), quality=90)
        print(sheet, 'ok')


if __name__ == '__main__':
    main(sys.argv[1:])
