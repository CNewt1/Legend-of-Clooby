import json, sys, os, re
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LAYOUT = os.path.join(ROOT, 'tools/out/skillsheets/layout.json')
SRC = os.path.join(ROOT, 'art/skills_src')
OUT = os.path.join(ROOT, 'img/skills')
JS = os.path.join(ROOT, 'skillsprites.js')
TX, TY = 200, 242.5
ICON = 192
INSET = 5


def cell(a, e, s):
    x0, y0 = round(e['x'] * s) + INSET, round(e['y'] * s) + INSET
    x1, y1 = round((e['x'] + e['w']) * s) - INSET, round((e['y'] + e['h']) * s) - INSET
    c = a[y0:y1, x0:x1].copy()
    k = c[:20, :18]
    k[(k[..., :3].max(2) < 90)] = 0
    return c


def load():
    if os.path.exists(JS):
        m = re.search(r'=\s*(\{.*\});', open(JS).read(), re.S)
        if m:
            return json.loads(m.group(1))
    return {'i': [], 'e': {}}


def square(c):
    h, w = c.shape[:2]
    n = max(h, w)
    o = np.zeros((n, n, 4), np.uint8)
    o[(n - h) // 2:(n - h) // 2 + h, (n - w) // 2:(n - w) // 2 + w] = c
    return o


def entry(e, cells, gw, gh):
    k = 3 if max(gw, gh) <= 60 else 2 if max(gw, gh) <= 120 else 1.5
    fw, fh = round(gw * k), round(gh * k)
    strip = Image.new('RGBA', (fw * len(cells), fh))
    for i, c in enumerate(cells):
        strip.paste(Image.fromarray(c).resize((fw, fh), Image.LANCZOS), (i * fw, 0))
    key = f"{e['skill']}_{e['el']}"
    strip.save(os.path.join(OUT, key + '.webp'), quality=90)
    o = {'n': len(cells), 'fw': fw, 'fh': fh, 'w': round(gw, 1), 'h': round(gh, 1), 'life': e['life']}
    if e['loop']:
        o['loop'] = 1
    if e['origin'] and not e['moving']:
        cx, cy = e['origin'][0] + e['box'][0] / 4, e['origin'][1] + e['box'][1] / 4
        o.update(dx=round(cx - TX, 1), dy=round(cy - TY, 1), cx=round(cx, 1), cy=round(cy, 1))
    return key, o


def icon(data, sk, c):
    Image.fromarray(square(c)).resize((ICON, ICON), Image.LANCZOS).save(os.path.join(OUT, sk + '_i.webp'), quality=90)
    if sk not in data['i']:
        data['i'].append(sk)


def main(sheets):
    L = json.load(open(LAYOUT))
    os.makedirs(OUT, exist_ok=True)
    data = load()
    for name in sheets:
        im = Image.open(os.path.join(SRC, name)).convert('RGBA')
        rows = [e for e in L if e['sheet'] == name]
        a = np.array(im)
        spec = os.path.join(SRC, name.replace('.png', '.json'))
        if os.path.exists(spec):
            spec = json.load(open(spec))
            for sk, (x0, y0, x1, y1) in spec['icons'].items():
                icon(data, sk, a[y0:y1, x0:x1])
            for key, r in spec['els'].items():
                sk, el = key.rsplit('_', 1)
                e = next(e for e in rows or L if e['skill'] == sk and e['el'] == int(el) and e['kind'] != 'icon')
                mw = max(x1 - x0 for x0, y0, x1, y1 in r['r'])
                mh = max(y1 - y0 for x0, y0, x1, y1 in r['r'])
                cells = []
                for x0, y0, x1, y1 in r['r']:
                    c = np.zeros((mh, mw, 4), np.uint8)
                    al = r.get('al', '')
                    ox = mw - (x1 - x0) if 'r' in al else (mw - (x1 - x0)) // 2
                    oy = mh - (y1 - y0) if 'b' in al else (mh - (y1 - y0)) // 2
                    c[oy:oy + y1 - y0, ox:ox + x1 - x0] = a[y0:y1, x0:x1]
                    cells.append(c)
                g = r['h'] / mh if 'h' in r else min(e['box'][0] / 2 / mw, e['box'][1] / 2 / mh)
                k, o = entry(e, cells, mw * g, mh * g)
                data['e'][k] = o
        else:
            s = im.width / 2400
            els = {}
            for e in rows:
                if e['kind'] == 'icon':
                    icon(data, e['skill'], cell(a, e, s))
                else:
                    els.setdefault((e['skill'], e['el']), []).append(e)
            for fr in els.values():
                fr.sort(key=lambda e: e['frame'])
                e = fr[0]
                k, o = entry(e, [cell(a, f, s) for f in fr], e['w'] / e['scale'] / 2, e['h'] / e['scale'] / 2)
                data['e'][k] = o
    data['i'].sort()
    data['e'] = dict(sorted(data['e'].items()))
    open(JS, 'w').write('const SkillSprites = ' + json.dumps(data, separators=(',', ':')) + ';\n')


main(sys.argv[1:])
