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


def main(sheets):
    L = json.load(open(LAYOUT))
    os.makedirs(OUT, exist_ok=True)
    data = load()
    for name in sheets:
        im = Image.open(os.path.join(SRC, name)).convert('RGBA')
        rows = [e for e in L if e['sheet'] == name]
        s = im.width / 2400
        a = np.array(im)
        els = {}
        for e in rows:
            if e['kind'] == 'icon':
                Image.fromarray(cell(a, e, s)).resize((ICON, ICON), Image.LANCZOS).save(os.path.join(OUT, e['skill'] + '_i.webp'), quality=90)
                if e['skill'] not in data['i']:
                    data['i'].append(e['skill'])
            else:
                els.setdefault((e['skill'], e['el']), []).append(e)
        for (sk, el), fr in els.items():
            fr.sort(key=lambda e: e['frame'])
            e = fr[0]
            gw, gh = e['w'] / e['scale'] / 2, e['h'] / e['scale'] / 2
            k = 3 if max(gw, gh) <= 60 else 2
            fw, fh = round(gw * k), round(gh * k)
            strip = Image.new('RGBA', (fw * len(fr), fh))
            for i, f in enumerate(fr):
                strip.paste(Image.fromarray(cell(a, f, s)).resize((fw, fh), Image.LANCZOS), (i * fw, 0))
            key = f'{sk}_{el}'
            strip.save(os.path.join(OUT, key + '.webp'), quality=90)
            o = {'n': len(fr), 'fw': fw, 'fh': fh, 'w': round(gw, 1), 'h': round(gh, 1), 'life': e['life']}
            if e['loop']:
                o['loop'] = 1
            if e['origin'] and not e['moving']:
                o['dx'] = round(e['origin'][0] + e['box'][0] / 4 - TX, 1)
                o['dy'] = round(e['origin'][1] + e['box'][1] / 4 - TY, 1)
            data['e'][key] = o
    data['i'].sort()
    data['e'] = dict(sorted(data['e'].items()))
    open(JS, 'w').write('const SkillSprites = ' + json.dumps(data, separators=(',', ':')) + ';\n')


main(sys.argv[1:])
