import sys, os, json
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
R=os.path.join(ROOT,'img/heroes/')
OUT=os.path.join(ROOT,'tools/out/rigsheets')
B='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'; N='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
f1,f2,f3,f4=ImageFont.truetype(B,44),ImageFont.truetype(B,30),ImageFont.truetype(B,22),ImageFont.truetype(N,20)
INK=(27,20,48); SUB=(90,58,138); BG=(171,220,243); CELL=(205,235,250); PIV=(220,40,40); ATT=(30,110,220)
FACE_OPEN=[('Head: neutral','eyes open, calm'),('Head: blink','eyes shut'),('Head: battle yell','mouth open, fierce'),('Head: hurt','wince, eyes squeezed')]
FACE_VISOR=[('Helmet: neutral','visor, normal glow'),('Helmet: strike','visor glow flaring'),('Helmet: hurt','glow dimmed, tilted')]
T={
 'warrior':('Warrior','Tier 1',FACE_OPEN,[('Plume','red crest, upright',260,300,'b')],[],'Steel armour, blue shield, red plume'),
 'paladin':('Paladin','Advanced class',FACE_OPEN,[],[],'Gold armour, gold sun shield, no plume'),
 'dawnguard':('Dawnguard','Ascension',FACE_VISOR,[('Halo crest','spiked sun halo',360,320,'b'),('Helmet wing','one small wing, I mirror it',200,240,'bl')],[('Cape: upper','hangs from shoulders',300,260,'t'),('Cape: lower','flowing hem',340,300,'t')],'White and gold, visor helm, cape'),
 'sunseraph':('Sunseraph','Radiant ascension',FACE_VISOR,[('Halo crown','radiant spiked halo',380,340,'b')],[('Cape: upper','hangs from shoulders',300,260,'t'),('Cape: lower','flowing hem',340,300,'t'),('Wing: inner','near wing, base half',440,380,'l'),('Wing: outer','near wing, tip half',480,420,'l')],'Radiant gold, visor helm, wings, cape, glowing sword'),
}
k=sys.argv[1]; name,tier,faces,crest,extra,look=T[k]
BODY=[('Torso','chest armour, no arms',340,300,'b'),('Hips','belt and tabard or skirt',320,210,'t')]
SW=[('Sword arm: upper','shoulder pauldron down to elbow',180,230,'t'),('Sword arm: forearm','elbow to wrist',150,210,'t'),('Sword hand: grip','fist, hollow for the hilt',130,130,'c'),('Sword hand: open','open palm, for casting',140,140,'c')]
SH=[('Shield arm: upper','shoulder down to elbow',180,230,'t'),('Shield arm: forearm','elbow to wrist',150,210,'t'),('Shield hand','fist holding the strap',130,130,'c')]
LEG=[('Leg: thigh','hip to knee',160,210,'t'),('Leg: shin','knee to ankle, with boot top',150,220,'t'),('Leg: foot','boot, toe pointing right',200,120,'l')]
GEAR=[('Sword','blade straight up, hilt at bottom',170,640,'g'),('Shield','face-on, strap side hidden',380,460,'c')]
sections=[('Head and face (bottom edge = neck)',[(a,b,440,420,'b') for a,b in faces]+crest),('Body',BODY+[x for x in extra if x[0].startswith('Cape')]),('Sword arm (in front of the body)',SW),('Shield arm (behind the shield)',SH),('Leg (paint one leg; I reuse it darker for the far leg)',LEG),('Gear',GEAR)]
wings=[x for x in extra if x[0].startswith('Wing')]
if wings: sections.insert(2,('Wings (paint the near wing; I mirror and shade the far one)',wings))
W=2400; PAD=30; GAP=36
_d=ImageDraw.Draw(Image.new('RGB',(1,1)))
cw=lambda it:max(it[2],int(_d.textlength(it[0],font=f3)),int(_d.textlength(it[1],font=f4)))
def layout():
    rows=[]
    for title,items in sections:
        line=[];x=PAD
        for it in items:
            w=cw(it)
            if x+w>W-PAD and line: rows.append((title,line)); title=None; line=[]; x=PAD
            line.append(it); x+=w+GAP
        rows.append((title,line))
    return rows
rows=layout()
L=[]
im=Image.open(R+k+'.webp').convert('RGBA'); n=6; fw=im.width//n
ref=im.resize((im.width*300//im.height,300),Image.LANCZOS)
H=PAD+70+40+ref.height+60+sum((60 if t else 0)+max(i[3] for i in l)+100 for t,l in rows)+330
out=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(out)
d.text((PAD,PAD),f'{name} rig parts',font=f1,fill=INK); d.text((PAD+d.textlength(f"{name} rig parts",font=f1)+24,PAD+14),f'{tier} · {look} · transparent background',font=f2,fill=SUB)
y=PAD+80; d.text((PAD,y),'Current look, for reference (keep the same design, facing right):',font=f3,fill=INK); y+=36
out.paste(ref,(PAD,y),ref); y+=ref.height+40
for title,line in rows:
    if title: d.text((PAD,y),title,font=f2,fill=INK); y+=52
    x=PAD; rh=max(i[3] for i in line)
    for lab,hint,w,h,piv in line:
        d.text((x,y),lab,font=f3,fill=INK); d.text((x,y+28),hint,font=f4,fill=SUB)
        cy=y+60; d.rectangle((x,cy,x+w,cy+h),fill=CELL,outline=(120,170,200),width=2)
        mx=x+w//2
        P={'b':(mx,cy+h-14),'t':(mx,cy+14),'c':(mx,cy+h//2),'l':(x+14,cy+h//2),'bl':(x+18,cy+h-18),'g':(mx,cy+h-90)}[piv]
        d.ellipse((P[0]-9,P[1]-9,P[0]+9,P[1]+9),fill=PIV)
        L.append({'part':lab,'box':[x,cy,x+w,cy+h],'pivot':list(P)})
        x+=cw((lab,hint,w))+GAP
    y+=rh+100
notes=['How to paint the parts',
 '• Red dot = the joint the part rotates around (shoulder, elbow, hip, neck, sword grip). Keep that point inside the painting.',
 '• Paint a little extra, rounded, where parts overlap (top of the forearm, top of the shin, bottom of the head) so no gap opens when a joint bends.',
 '• Every part shown in a neutral, straight pose: arms and legs hanging straight down, sword vertical, character facing right.',
 '• Keep sizes roughly to the boxes; they are drawn for a character about 1000 px tall. Same outline weight and lighting as your current art.',
 '• Draw order front to back: sword arm, sword, head, torso, hips, near leg, shield, shield arm, far leg'+(', cape' if extra else '')+(', wings' if wings else '')+'.']
d.text((PAD,y),notes[0],font=f2,fill=INK); y+=48
for t in notes[1:]: d.text((PAD,y),t,font=f4,fill=INK); y+=36
out=out.crop((0,0,W,y+PAD))
os.makedirs(OUT,exist_ok=True)
out.save(os.path.join(OUT,f'rig_{k}.png'))
json.dump({'size':[W,y+PAD],'parts':L},open(os.path.join(OUT,f'rig_{k}.json'),'w'),indent=1)
print(k,out.size)
