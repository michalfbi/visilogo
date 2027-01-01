# a picture at any point of the glide from the two rendered neighbours: real geometry says where each pixel sits in both, so nothing is guessed
import cv2,json,OpenEXR,numpy as np
_g={}
def grid(h,w):
    if (h,w) not in _g: _g[h,w]=np.meshgrid(np.arange(w,dtype=np.float32)+.5,np.arange(h,dtype=np.float32)+.5)
    return _g[h,w]
def geo(d,p):
    q=f'{d}/z-{p:08.3f}'; C=OpenEXR.File(q+'.exr').channels(); z=(C['RGB'].pixels[...,0] if 'RGB' in C else C['R'].pixels); return z.astype(np.float32),json.load(open(q+'.json'))
def where(z,c,o):   # pixel of this view -> place and distance in the other view
    h,w=z.shape; u,v=grid(h,w); x=(u-w/2+c['sx'])/c['f']*z; y=-(v-h/2-c['sy'])/c['f']*z
    T=(np.linalg.inv(np.array(o['m']))@np.array(c['m'])).astype(np.float32); X=T[0,0]*x+T[0,1]*y-T[0,2]*z+T[0,3]; Y=T[1,0]*x+T[1,1]*y-T[1,2]*z+T[1,3]; Z=-(T[2,0]*x+T[2,1]*y-T[2,2]*z+T[2,3])
    Z=np.maximum(Z,1e-3); return o['f']*X/Z+w/2-o['sx'],h/2-o['f']*Y/Z+o['sy'],Z
def mid(a,b,t,g,ga,gb):
    z,c=g; h,w=z.shape; out=[]; ws=[]; K=np.ones((3,3),np.uint8)
    for im,(zo,co),k in((a,ga,1-t),(b,gb,t)):
        u,v,Z=where(z,c,co); mx,my=u-.5,v-.5
        near=cv2.remap(cv2.erode(zo,K),mx,my,cv2.INTER_NEAREST,borderMode=cv2.BORDER_REPLICATE); exact=cv2.remap(zo,mx,my,cv2.INTER_NEAREST,borderMode=cv2.BORDER_REPLICATE)
        far=cv2.remap(cv2.dilate(zo,K),mx,my,cv2.INTER_NEAREST,borderMode=cv2.BORDER_REPLICATE)
        edge=np.minimum(np.abs(near-Z),np.abs(exact-Z)); edge=np.minimum(edge,np.abs(far-Z))
        vis=np.where(near>Z*.985-.01,1.,np.where(edge<Z*.015+.01,.02,1e-4)).astype(np.float32)
        ins=((mx>=-.5)&(my>=-.5)&(mx<=w-.5)&(my<=h-.5)); vis=np.where(ins,vis,1e-6)
        out.append(cv2.remap(im,mx,my,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE).astype(np.float32)); ws.append(vis*k)
    s=ws[0]+ws[1]; A=ws[0]/s; A=cv2.GaussianBlur(A,(0,0),.6)[...,None]
    return np.clip(out[0]*A+out[1]*(1-A)+.5,0,255).astype(np.uint8)
