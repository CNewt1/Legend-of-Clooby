import json, os, re, sys
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'tools/out')
H = 120


def table(f, name):
    src = open(os.path.join(ROOT, f)).read()
    m = re.search(name + r'\s*=\s*(\{.*\})\s*;?\s*$', src.strip(), re.S)
    d = json.loads(re.sub(r'^\{ u: [\d.]+, s: (\{.*\}) \}$', r'\1', m.group(1)))
    return d


def main():
    F = json.load(open(os.path.join(ROOT, 'art/facing.json')))
    kinds = {'mons': (table('monsprites.js', 'MonSprites'), 'img/mons'),
             'heroes': (table('herosprites.js', 'HeroSprites'), 'img/heroes'),
             'pets': (table('petsprites.js', 'PetSprites'), 'img/pets'),
             'sums': (table('summonsprites.js', 'SumSprites'), 'img/summons')}
    want = set(sys.argv[1:])
    rows = []
    for kind, (spr, d) in kinds.items():
        for id_, m in spr.items():
            if want and id_ not in want and kind not in want:
                continue
            im = Image.open(os.path.join(ROOT, d, id_ + '.webp'))
            n = m.get('n', 6)
            w = im.width // n
            sc = H / im.height
            fw = max(1, int(w * sc))
            r = Image.new('RGB', (fw * n + 150, H + 22), (70, 80, 70))
            dr = ImageDraw.Draw(r)
            face = F['face'][kind]
            dr.text((6, 6), id_, fill='white')
            dr.text((6, 22), kind + ', must face ' + face, fill=(200, 200, 200))
            y = 60
            dr.line([(30, y), (110, y)], fill=(255, 220, 80), width=4)
            tip = 30 if face == 'left' else 110
            k = 14 if face == 'left' else -14
            dr.polygon([(tip, y), (tip + k, y - 9), (tip + k, y + 9)], fill=(255, 220, 80))
            fl = (F.get(kind, {}).get(id_) or {}).get('flip', [])
            for i in range(n):
                f = im.crop((i * w, 0, (i + 1) * w, im.height)).resize((fw, H))
                x = 150 + i * fw
                r.paste(f, (x, 20), f)
                dr.text((x + 3, 4), str(i) + (' mirrored' if i in fl else ''), fill=(255, 220, 80) if i in fl else 'yellow')
            rows.append(r)
    if not rows:
        print('nothing matched')
        return
    W = max(r.width for r in rows)
    sheet = Image.new('RGB', (W, sum(r.height for r in rows)), (40, 44, 40))
    y = 0
    for r in rows:
        sheet.paste(r, (0, y))
        y += r.height
    os.makedirs(OUT, exist_ok=True)
    p = os.path.join(OUT, 'facing.png')
    sheet.save(p)
    print(p, len(rows), 'sprites')


if __name__ == '__main__':
    main()
