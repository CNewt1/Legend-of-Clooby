import os, re
D = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(D))
ORDER = ['dawnguard', 'ravager', 'skyhunter', 'wildheart', 'emberlord', 'skybreaker', 'eclipsefang', 'eldergrove']
ids = [i for i in ORDER if os.path.exists(f'{D}/{i}.js')]
out = open(f'{D}/head.js').read()
for i in ids:
    out += '\n' + open(f'{D}/{i}.js').read().strip() + '\n'
out += f"""
const DEF = {{ {', '.join(ids)} }};
const rig = (id, cls, t) => HeroSkin.build('asc_' + id, DEF[id](), cls, t);
const anims = (id, cls) => HeroSkin.animsFor('asc_' + id + cls, DEF[id](), cls);
return {{ ids: Object.keys(DEF), has: id => !!DEF[id], rig, anims }};
}})();
"""
open(f'{ROOT}/asclooks.js', 'w').write(out)
print('built', ids)
