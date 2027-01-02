# below the horizon the balcony photo held a mirrored copy: replace it with tree crowns cut from the same photo
import cv2,numpy as np
rng=np.random.default_rng(5); v=cv2.imread('tex/widok0.jpg').astype(np.float32); H,W=v.shape[:2]; h0=2015
src=v[1340:2015,2040:2800].copy(); b,g,r=cv2.split(src); ex=(2*g-r-b)
lum=src.mean(2); m=np.clip((ex-4)/14,0,1)*np.clip((205-lum)/25,0,1); m=np.maximum(cv2.GaussianBlur(m,(0,0),1.0),cv2.morphologyEx((m>.5).astype(np.float32),cv2.MORPH_CLOSE,np.ones((7,7)))*.0)
m2=cv2.GaussianBlur(cv2.morphologyEx((m>.45).astype(np.float32),cv2.MORPH_CLOSE,np.ones((9,9))),(0,0),1.1)
fall=np.clip(np.arange(src.shape[0])[::-1]/60,0,1)[:,None]; side=np.clip(np.minimum(np.arange(src.shape[1]),np.arange(src.shape[1])[::-1])/60,0,1)[None]; m2=m2*side
lm=src.mean(2,keepdims=True); src=src*np.where(lm>135,(135+(lm-135)*.25)/np.maximum(lm,1),1)
den=src[380:660,190:600]
# base of dense leaves
out=v.copy(); base=np.zeros((H-h0+60,W,3),np.float32); ww=np.zeros(base.shape[:2],np.float32)
for _ in range(900):
    p=den[:, ::-1] if rng.random()<.5 else den; s=rng.uniform(.7,1.25); p=cv2.resize(p,None,fx=s,fy=s); h,w=p.shape[:2]; yy,xx=np.mgrid[-1:1:h*1j,-1:1:w*1j]; a=np.clip(1.15-(xx**2+yy**2),0,1)**2
    y=int(rng.integers(-h//2,base.shape[0]-h//2)); x=int(rng.integers(-w//2,W-w//2)); y0,y1,x0,x1=max(0,y),min(base.shape[0],y+h),max(0,x),min(W,x+w)
    A=np.clip(a[y0-y:y1-y,x0-x:x1-x]*3,0,1); base[y0:y1,x0:x1]=base[y0:y1,x0:x1]*(1-A[...,None])+p[y0-y:y1-y,x0-x:x1-x]*A[...,None]*rng.uniform(.85,1.05)
out[h0:]=base[60:]
cr=[(yy_,x) for yy_ in(1,) for x in range(-300,W,110)]; rng.shuffle(cr)
rows=[(rng.uniform(150,330),x+rng.uniform(-50,50)) for _,x in cr]+[(rng.uniform(-150,60),x) for x in range(-300,W,190)]+[(-500+rng.uniform(-80,80),x) for x in range(-300,W,190)]
for up,x in rows:
    s=rng.uniform(.75,1.05); f=rng.random()<.5; p=cv2.resize(src[:, ::-1] if f else src,None,fx=s,fy=s); a=cv2.resize((m2*fall)[:, ::-1] if f else m2*fall,None,fx=s,fy=s)*1.; h,w=p.shape[:2]
    y=int(h0-up); x=int(x); y1=min(H,y+h); x0,x1=max(0,x),min(W,x+w)
    if x1<=x0 or y1<=y: continue
    A=np.clip(a[:y1-y,x0-x:x1-x,None],0,1); q=p[:y1-y,x0-x:x1-x]*rng.uniform(.88,1.06)*np.array([rng.uniform(.96,1),1,rng.uniform(.92,.99)]); out[y:y1,x0:x1]=out[y:y1,x0:x1]*(1-A)+q*A
cv2.imwrite('tex/widok.jpg',np.clip(out,0,255).astype(np.uint8),[1,94]); cv2.imwrite('/tmp/c4.jpg',cv2.resize(out,None,fx=.35,fy=.35).astype(np.uint8))
