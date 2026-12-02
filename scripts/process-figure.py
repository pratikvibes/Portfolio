#!/usr/bin/env python3
"""Falling-figure pipeline. Input: raw-assets/fall-NN-*.png (3-10 poses) OR a 3x3 sheet raw-assets/fall-sheet.png.
Chroma-keys #00FF00 (YCbCr distance + feather + despill + 1px choke), trims to a shared box, max 1400px, WebP+alpha
-> public/img/fall-NN.webp + fall-manifest.json. Fails if >0.5% green is left."""
import glob,json,os,sys
import numpy as np
from PIL import Image,ImageFilter
RAW,OUT='raw-assets','public/img';T0,T1=30.,70.;os.makedirs(OUT,exist_ok=True)
def ycc(a):
    r,g,b=[a[...,i].astype(float) for i in range(3)]
    return 128-.168736*r-.331264*g+.5*b,128+.5*r-.418688*g-.081312*b
CB0,CR0=[float(x.ravel()[0]) for x in ycc(np.array([[[0,255,0]]]))]
def key(im):
    a=np.array(im.convert('RGBA'))
    if (a[...,3]<250).mean()>.01: return a                      # real transparency: keep
    cb,cr=ycc(a);al=np.clip((np.hypot(cb-CB0,cr-CR0)-T0)/(T1-T0),0,1)
    r,g,b=[a[...,i].astype(float) for i in range(3)]
    g=np.minimum(g,np.maximum(r,b)+8)  # despill (character has no green)
    A=Image.fromarray((al*255).astype('uint8')).filter(ImageFilter.MinFilter(3))  # choke 1px
    A=np.array(A);rgb=np.dstack([r,g,b]).astype('uint8');rgb[A==0]=0
    return np.dstack([rgb,A])
files=sorted(glob.glob(f'{RAW}/fall-[0-9][0-9]-*.png'));ims=[Image.open(f) for f in files]
if len(ims)<3 and os.path.exists(f'{RAW}/fall-sheet.png'):
    s=Image.open(f'{RAW}/fall-sheet.png').convert('RGB');w,h=s.width//3,s.height//3
    ims=[s.crop((c*w,r*h,(c+1)*w,(r+1)*h)) for r in range(3) for c in range(3)]
if len(ims)<3:
    print('[fall] FEWER THAN 3 POSES: add raw-assets/fall-01-*.png ... (3-10). Placeholders will be used.');json.dump([],open(f'{OUT}/fall-manifest.json','w'));sys.exit(0)
ims=ims[:10];K=[key(i) for i in ims];bad=[]
for n,a in enumerate(K,1):
    v=a[...,3]>128;r,g,b=[a[...,i].astype(int) for i in range(3)]
    gr=(g>110)&(g>r*1.25+20)&(g>b*1.25+20)&v
    if gr.sum()/max(1,v.sum())>.005: bad.append((n,100*gr.sum()/max(1,v.sum())))
if bad: sys.exit('[fall] KEY FAILED, leftover green >0.5%: '+', '.join(f'pose {n}: {p:.2f}%' for n,p in bad)+' -> tune T0/T1 in scripts/process-figure.py')
bx=[Image.fromarray(a).getchannel('A').point(lambda x:255 if x>8 else 0).getbbox() for a in K]
box=(max(0,min(b[0] for b in bx)-4),max(0,min(b[1] for b in bx)-4),max(b[2] for b in bx)+4,max(b[3] for b in bx)+4)  # shared trim keeps poses aligned
man=[]
for n,a in enumerate(K,1):
    im=Image.fromarray(a).crop(box);m=1400/max(im.size)
    if m<1: im=im.resize((round(im.width*m),round(im.height*m)),Image.LANCZOS)
    im.save(f'{OUT}/fall-{n:02d}.webp','WEBP',quality=90,method=6);man.append(f'/img/fall-{n:02d}.webp')
json.dump(man,open(f'{OUT}/fall-manifest.json','w'));print('[fall] ok',len(man),'poses',im.size)
