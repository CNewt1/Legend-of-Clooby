import sys, json, os
from PIL import Image, ImageDraw, ImageFont
d = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out', 'fx')
tag, meta, out = sys.argv[1], sys.argv[2], sys.argv[3]
m = json.load(open(os.path.join(d, meta)))
W, Hh, L = 240, 165, 110
try:
    font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 15)
except Exception:
    font = ImageFont.load_default()
ids = [i for i in m['ids'] if os.path.exists(os.path.join(d, f'{tag}_{i}_0.png'))]
S = Image.new('RGB', (L + W * m['n'], Hh * len(ids)), '#2b1d2f')
dr = ImageDraw.Draw(S)
for r, i in enumerate(ids):
    dr.text((8, r * Hh + Hh // 2 - 8), i, fill='white', font=font)
    for c in range(m['n']):
        f = os.path.join(d, f'{tag}_{i}_{c}.png')
        if os.path.exists(f):
            S.paste(Image.open(f).resize((W, Hh)), (L + c * W, r * Hh))
S.save(out)
