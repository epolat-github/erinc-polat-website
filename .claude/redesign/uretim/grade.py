from PIL import Image,ImageFilter
import numpy as np
S="/private/tmp/claude-501/s/833519749587/scratchpad/"
i=Image.open("/Users/erincpolat/Desktop/projects/erinc-polat-website/public/footer.webp").convert("RGB").resize((1600,1200),Image.LANCZOS)
a=np.asarray(i.convert("HSV")).astype(float)/255;H,s,v=a[...,0],a[...,1],a[...,2]
def out(h,s,v): return Image.fromarray((np.stack([h%1,np.clip(s,0,1),np.clip(v,0,1)],-1)*255).astype("uint8"),"HSV").convert("RGB")
# depth: pale washes become black, saturated strokes stay bright
depth=np.clip((s-.16)/.55,0,1)**1.15
V=v*(.06+.94*depth); SA=np.clip(s*1.35,0,1)
A=out(H,SA,V)
# hue pull: greens/yellows to blue-cyan, reds stay as an orange spark, magentas to violet
hd=H*360
x=[0,20,45,70,120,170,200,230,280,320,360];y=[372,386,400,560,565,566,568,596,616,622,732]
# piecewise: keep orange (15-40), send yellow-green to sky (205), teal to blue (212), purple/magenta to violet (255-262)
def m(h):
    return np.interp(h,[0,12,40,55,75,120,180,215,260,300,335,350,360],[14,18,32,36,200,205,208,222,252,258,266,370,374])
B=out(m(hd)/360,SA,V)
A.save(S+"gA.png");B.save(S+"gB.png")
W=Image.new("RGB",(1640,1240))
for k,g in enumerate((A,B)):
    c=g.crop((0,250,1600,1050));W.paste(c.resize((810,405)),(k*820,0));W.paste(c.filter(ImageFilter.GaussianBlur(34)).resize((810,405)),(k*820,415))
W.save(S+"sheet4.png")
def gb(q,r):
    k=np.exp(-.5*(np.arange(-3*r,3*r+1)/r)**2);k/=k.sum();R=3*r
    for ax in (0,1):
        p=np.pad(q,[(R,R) if x==ax else (0,0) for x in (0,1)],mode="edge");n=q.shape[ax]
        q=sum(w*np.take(p,np.arange(j,j+n),ax) for j,w in enumerate(k))
    return q
def m2(h,lo,mid):
    return np.interp(h,[0,14,26,36,46,58,75,100,180,215,260,300,335,350,360],[lo+6,lo,lo+8,mid,345,382,392,560,562,574,604,622,626,lo+366,lo+366])
def blurhue(h,r):  # smooth hue before mapping so there are no hard bands
    z=np.exp(2j*np.pi*h)*(s+.05)
    f=lambda q:gb(q,r)
    return (np.angle(f(z.real)+1j*f(z.imag))/(2*np.pi))%1*360
hs=blurhue(H,3)
def mix(fn):
    d=np.radians(fn(hs));f=lambda q:gb(q,3)
    return (np.arctan2(f(np.sin(d)),f(np.cos(d)))/(2*np.pi))%1
C=out(mix(lambda h:m2(h,252,292)),SA*.92,np.clip(V*1.1,0,1)); D=out(mix(lambda h:m2(h,222,262)),SA*.9,np.clip(V*1.1,0,1))
C.save(S+"gC.png");D.save(S+"gD.png")
W=Image.new("RGB",(1640,830))
for k,g in enumerate((C,D)):
    c=g.crop((0,250,1600,1050));W.paste(c.resize((810,405)),(k*820,0));W.paste(c.filter(ImageFilter.GaussianBlur(34)).resize((810,405)),(k*820,415))
W.save(S+"sheet4.png")
xx=np.linspace(0,1,1600)[None,:].repeat(1200,0);w=np.clip((xx-.3)/.5,0,1);w=w*w*(3-2*w)
def ang(fn): d=np.radians(fn(hs)); return np.cos(d)+1j*np.sin(d)
z=ang(lambda h:m2(h,254,292))*(1-w)+ang(lambda h:m2(h,218,262))*w
d=(np.arctan2(gb(z.imag,3),gb(z.real,3))/(2*np.pi))%1
E_=out(d,SA*.9,np.clip(V*1.12,0,1)).crop((0,150,1600,1050));E_.save(S+"img/kapanis.webp",quality=86)
