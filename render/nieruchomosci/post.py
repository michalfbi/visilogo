# what a real lens and sensor add: soft glow round lamps, gentle fall-off to the corners, fine grain
import cv2,sys,numpy as np
i=cv2.imread(sys.argv[1],-1).astype(np.float32); i=i[...,:3]/(65535 if i.max()>255 else 255); h,w=i.shape[:2]; k=w/3200
l=i**2.2; hot=np.clip(l-.72,0,None)
for s,a in((6,.5),(28,.35),(110,.22)): l+=a*cv2.GaussianBlur(hot,(0,0),max(.8,s*k))
y,x=np.mgrid[0:h,0:w]; d=((x-w/2)**2+(y-h/2)**2)/((w/2)**2+(h/2)**2); l*=(1-.22*d)[...,None]
o=np.clip(l,0,1)**(1/2.2); o=o+.10*(o-.42)*(1-o)*o*4   # a little contrast
g=np.random.default_rng(int(sys.argv[3]) if len(sys.argv)>3 else 1); n=cv2.GaussianBlur(g.normal(0,1,(h,w,1)).astype(np.float32),(0,0),.7)[...,None]*1.6+g.normal(0,.35,(h,w,3)).astype(np.float32)
o+=n*.0065*(1.15-o); cv2.imwrite(sys.argv[2],np.clip(o*255+.5,0,255).astype(np.uint8),[1,95])
