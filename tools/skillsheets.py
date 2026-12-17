import json, os, sys
from collections import defaultdict
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CAP = os.path.join(ROOT, 'tools/out/skillcap')
OUT = os.path.join(ROOT, 'tools/out/skillsheets')
SW, GAP, HEAD, LAB = 2400, 10, 64, 26
CMAX, CMIN, WMAX = 300, 110, 620
PER = 4
PART = {'windup': 'windup on hero', 'swing': 'core swing', 'projectile': 'projectile (loops while flying)', 'cast': 'cast', 'hit': 'hit on enemy', 'crit': 'crit on enemy', 'summon': 'summon'}
ORDER = ['windup', 'swing', 'projectile', 'cast', 'summon', 'hit', 'crit']


def font(sz, bold=False):
    for f in (['DejaVuSans-Bold.ttf'] if bold else ['DejaVuSans.ttf']):
        for d in ('/usr/share/fonts/truetype/dejavu', '/usr/share/fonts/dejavu'):
            p = os.path.join(d, f)
            if os.path.exists(p):
                return ImageFont.truetype(p, sz)
    return ImageFont.load_default()


F1, F2, F3 = font(26, True), font(17), font(15)


def wrap(d, text, f, w):
    out, line = [], ''
    for word in text.split():
        t = (line + ' ' + word).strip()
        if d.textlength(t, font=f) > w and line:
            out.append(line)
            line = word
        else:
            line = t
    if line:
        out.append(line)
    return out


def fit(box):
    w, h = box
    k = min(1, CMAX / h, WMAX / w)
    k = max(k, min(CMIN / h, WMAX / w, 2))
    return k, max(40, round(w * k)), max(40, round(h * k))


def frames(sid, i, n):
    out = []
    for j in range(n):
        im = Image.open(os.path.join(CAP, sid, f'e{i}_{j}.png')).convert('RGBA')
        a = im.getchannel('A')
        top = a.getextrema()[1]
        if top < 10:
            continue
        im.putalpha(a.point(lambda v: min(255, round(v * 255 / top))))
        out.append(im)
    return out


def travel(fr, e):
    bbs = [im.getchannel('A').point(lambda v: 255 if v > 30 else 0).getbbox() for im in fr]
    if e['moving'] or e['loop'] or len(fr) < 3 or not all(bbs):
        return fr, e['moving'], e['box']
    cx = [(b[0] + b[2]) / 2 for b in bbs]
    cw = max(b[2] - b[0] for b in bbs)
    ch = max(b[3] - b[1] for b in bbs)
    if max(cx) - min(cx) < cw * .6:
        return fr, False, e['box']
    out = []
    for im, b in zip(fr, bbs):
        c = Image.new('RGBA', (cw, ch))
        c.paste(im.crop(b), ((cw - (b[2] - b[0])) // 2, (ch - (b[3] - b[1])) // 2))
        out.append(c)
    return out, True, [cw, ch]


def visible(fr):
    return max(im.getchannel('A').getextrema()[1] for im in fr) > 40 and max(max(im.convert('RGB').getextrema(), key=lambda e: e[1])[1] for im in fr) > 40


def block(title, sub, desc, icon, groups, layout, sheet, y0, sid=None, note=''):
    d0 = ImageDraw.Draw(Image.new('RGB', (1, 1)))
    lines = (wrap(d0, desc, F3, SW - 40) if desc else []) + ([note] if note else [])
    hh = HEAD + 20 * len(lines)
    rows, x, y, rh = [], GAP, hh + GAP, 0
    items = ([('icon', None, [icon], 1, (256, 256), 'icon (game adds the rarity frame)', {'skill': sid})] if icon else [])
    for g in groups:
        kind, idx, fr, k, sz, label, meta = g
        per = max(1, (SW - 2 * GAP + 4) // (sz[0] + 4))
        for c in range(0, len(fr), per):
            items.append((kind, idx, fr[c:c + per], k, sz, label if c == 0 else label + ' (continued)', {**meta, 'first': c}))
    placed = []
    for it in items:
        kind, idx, fr, k, sz, label, meta = it
        w = len(fr) * (sz[0] + 4) - 4
        if x + w > SW - GAP and x > GAP:
            x, y = GAP, y + rh + LAB + GAP * 2
            rh = 0
        placed.append((it, x, y))
        x += w + GAP * 3
        rh = max(rh, sz[1])
    H = y + rh + LAB + GAP * 2
    img = Image.new('RGB', (SW, H), (34, 30, 44))
    d = ImageDraw.Draw(img)
    d.rectangle([0, 0, SW, hh], fill=(52, 44, 70))
    d.text((16, 10), title, font=F1, fill=(255, 236, 170))
    d.text((24 + d.textlength(title, font=F1), 16), sub, font=F2, fill=(200, 190, 230))
    for i, l in enumerate(lines):
        d.text((16, 44 + 20 * i), l, font=F3, fill=(190, 190, 200))
    for (kind, idx, fr, k, sz, label, meta), x, y in placed:
        d.text((x, y), label, font=F3, fill=(255, 220, 120) if kind == 'icon' else (220, 220, 230))
        for j, im in enumerate(fr):
            X, Y = x + j * (sz[0] + 4), y + LAB
            cell = Image.new('RGB', sz, (0, 0, 0) if kind != 'icon' else (60, 52, 80))
            g = im.resize(sz, Image.LANCZOS) if im.size != sz else im
            cell.paste(g, (0, 0), g)
            img.paste(cell, (X, Y))
            d.text((X + 4, Y + 2), str(j + 1 + (meta or {}).get('first', 0)), font=F3, fill=(120, 120, 130))
            layout.append({'sheet': sheet, 'kind': kind, 'el': idx, 'frame': j + (meta or {}).get('first', 0), 'x': X, 'y': y0 + Y, 'w': sz[0], 'h': sz[1], 'scale': k, **(meta or {})})
    return img


def group(sid, i, e, tag=''):
    fr = frames(sid, i, e['n'])
    if not fr or not visible(fr):
        return None
    fr, mv, box = travel(fr, e)
    k, w, h = fit(box)
    lab = tag + f"{PART.get(e['part'], e['part'])}: {len(fr)} frames, {e['life']}s" + (', loop' if e['loop'] else '') + (', moves (game moves it)' if mv and e['part'] != 'projectile' else '')
    return ('fx', i, fr, k, (w, h), lab, {'skill': sid, 'part': e['part'], 'key': e['key'], 'life': e['life'], 'loop': e['loop'], 'moving': mv, 'origin': None if mv else e['origin'], 'box': box})


def main():
    M = json.load(open(os.path.join(CAP, 'manifest.json')))
    S = {s['id']: s for s in json.load(open(sys.argv[1]))}
    users = defaultdict(set)
    for sid, v in M.items():
        for e in v['el']:
            users[e['key']].add(sid)
    common = {k for k, u in users.items() if len(u) > 1}
    cid, uses = {}, defaultdict(list)
    os.makedirs(OUT, exist_ok=True)
    layout, blocks, cblocks, seen = [], [], [], set()
    for sid, v in M.items():
        if sid not in S:
            continue
        keep, keys = [], set()
        for i, e in sorted(enumerate(v['el']), key=lambda q: ORDER.index(q[1]['part']) if q[1]['part'] in ORDER else 9):
            if e['key'] in common:
                if e['key'] not in seen:
                    g = group(sid, i, e)
                    seen.add(e['key'])
                    if g:
                        cid[e['key']] = 'C%02d' % (len(cid) + 1)
                        cblocks.append((sid, i, e))
                if e['key'] in cid and cid[e['key']] not in uses[sid]:
                    uses[sid].append(cid[e['key']])
                continue
            if e['key'] in keys:
                continue
            keys.add(e['key'])
            g = group(sid, i, e)
            if g:
                keep.append(g)
        blocks.append((sid, keep))
    lines = defaultdict(list)
    for sid, keep in blocks:
        s = S[sid]
        lines[(s['cls'], s['adv'] or '', s['asc'] or '', s['rasc'] or '')].append((sid, keep))
    sheets = []
    for key, items in lines.items():
        for c in range(0, len(items), PER):
            sheets.append(items[c:c + PER])
    names = []
    for n, chunk in enumerate(sheets, 1):
        name = f'skills_{n:02d}.png'
        parts, y = [], 0
        for sid, keep in chunk:
            s = S[sid]
            sub = ' / '.join(x for x in [s['cls'].title(), s['line'], s['cat']] if x) + f'   [{sid}]'
            icon = os.path.join(CAP, sid, 'icon.png')
            note = ('Also uses shared effects ' + ', '.join(uses[sid]) + ' (on the common sheets).') if uses[sid] else ''
            b = block(s['n'], sub, s['d'], Image.open(icon).convert('RGBA') if os.path.exists(icon) else None, keep, layout, name, y, sid, note)
            parts.append(b)
            y += b.height + 8
        sheet = Image.new('RGB', (SW, y), (16, 14, 22))
        yy = 0
        for b in parts:
            sheet.paste(b, (0, yy))
            yy += b.height + 8
        sheet.save(os.path.join(OUT, name))
        names.append((name, [sid for sid, _ in chunk], sheet.size))
    for n in range(0, len(cblocks), 12):
        name = f'common_{n // 12 + 1:02d}.png'
        parts, y = [], 0
        for sid, i, e in cblocks[n:n + 12]:
            g = group(sid, i, e)
            g = (g[0], g[1], g[2], g[3], g[4], g[5], {**g[6], 'common': cid[e['key']]})
            u = sorted(users[e['key']])
            b = block(f"Shared effect {cid[e['key']]}", f"{PART.get(e['part'], e['part'])}, used by {len(u)} skills", ', '.join(S[x]['n'] for x in u if x in S), None, [g], layout, name, y)
            parts.append(b)
            y += b.height + 8
        if not parts:
            continue
        sheet = Image.new('RGB', (SW, y), (16, 14, 22))
        yy = 0
        for b in parts:
            sheet.paste(b, (0, yy))
            yy += b.height + 8
        sheet.save(os.path.join(OUT, name))
        names.append((name, ['common'], sheet.size))
    json.dump(layout, open(os.path.join(OUT, 'layout.json'), 'w'))
    for n, ids, sz in names:
        print(n, sz, ' '.join(ids))


if __name__ == '__main__':
    main()
