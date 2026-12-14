import sys,glob
from PIL import Image
pat,out=sys.argv[1],sys.argv[2]
fs=sorted(glob.glob(pat));cols=4
ims=[Image.open(f).resize((360,300)) for f in fs]
rows=(len(ims)+cols-1)//cols
M=Image.new('RGB',(360*cols,300*rows),'white')
for i,im in enumerate(ims):M.paste(im,((i%cols)*360,(i//cols)*300))
M.save(out)
