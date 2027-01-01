# the glide for the page at 60 frames a second, from the 300 rendered frames and the geometry of the scene.
# usage: plynnie.py plan | frames N OF | encode DEST     folders: /tmp/fr rendered frames, /tmp/z geometry (geo.py), /tmp/p finished frames
# One file holds every move the page needs, each with its own soft start and stop: opening, 3 moves forward, 3 back. The page only plays them, never scrubs.
import sys,os,json,subprocess,numpy as np
FPS=60; STOPS=[34,121,207,299]; OPEN,MOVE,HOLD=216,144,12
def soft(n,r):   # n+1 places 0..1: speed rises and falls along a half cosine over the share r at each end
    x=np.linspace(0,1,2001); m=(x[1:]+x[:-1])/2; v=np.where(m<r,.5-.5*np.cos(np.pi*m/r),np.where(m>1-r,.5-.5*np.cos(np.pi*(1-m)/r),1)); s=np.r_[0,np.cumsum(v)]; return np.interp(np.linspace(0,1,n+1),x,s/s[-1])
def moves():
    L=[('open',0,STOPS[0],OPEN,.45)]+[(f'on{i}',STOPS[i],STOPS[i+1],MOVE,.4) for i in range(3)]; out=[(n,[round(a+(b-a)*k,3) for k in soft(c,r)]) for n,a,b,c,r in L]
    return out+[(f'back{i}',out[i+1][1][::-1]) for i in range(3)]
LINE=[i/2 for i in range(599)]; NEED=sorted({p for _,l in moves() for p in l}|set(LINE)|{float(i) for i in range(300)})
if __name__=='__main__':
    what=sys.argv[1]; os.makedirs('/tmp/p',exist_ok=True)
    if what=='plan':
        for k in(0,1): open(f'/tmp/need{k}','w').write(' '.join(map(str,NEED[k::2])))
        print(len(NEED),[(n,len(l)) for n,l in moves()],max(np.diff(moves()[1][1])))
    if what=='frames':
        import cv2; from between import mid,geo; cv2.setNumThreads(1); k,of=int(sys.argv[2]),int(sys.argv[3]); src=lambda i:cv2.imread(f'/tmp/fr/s-{i:04d}.jpg')
        m=np.load('/tmp/mean.npy') if os.path.exists('/tmp/mean.npy') else np.array([cv2.imread(f'/tmp/fr/s-{i:04d}.jpg',cv2.IMREAD_REDUCED_GRAYSCALE_8).mean()/255 for i in range(300)]); q=20; w=np.hanning(2*q+3)[1:-1]; sm=np.convolve(np.pad(m,q,mode='edge'),w/w.sum(),'valid'); G=np.log(sm+.75*np.clip(.47-sm,0,None))/np.log(sm)
        mem={}
        def both(i):
            for j in list(mem):
                if j<i-1: del mem[j]
            if i not in mem: mem[i]=(src(i),geo('/tmp/z',float(i)))
            return mem[i]
        n=len(NEED); part=NEED[n*k//of:n*(k+1)//of]; W,H=2880,1620; y,x=np.mgrid[0:H,0:W]; fall=(1-.22*((x-W/2)**2+(y-H/2)**2)/((W/2)**2+(H/2)**2)).astype(np.float32)[...,None]
        for p in part:
            to=f'/tmp/p/{p:08.3f}.jpg'
            if os.path.exists(to): continue
            i=min(298,int(p)); t=p-i; a=both(i)
            if t<.001: c=a[0].astype(np.float32)
            else:
                b=both(i+1); c=mid(a[0],b[0],t,geo('/tmp/z',p),a[1],b[1]).astype(np.float32); c+=.23*4*t*(1-t)*(c-cv2.GaussianBlur(c,(0,0),.8))   # resampling softens a little: give it back
            c=np.clip(c/255,0,1)**np.interp(p,range(300),G); l=c**2.2; hot=np.clip(l-.72,0,None); K=W/3200; small=cv2.resize(hot,(W//8,H//8),interpolation=cv2.INTER_AREA)   # from here as in post.py
            l+=.5*cv2.GaussianBlur(hot,(0,0),6*K)+cv2.resize(.35*cv2.GaussianBlur(small,(0,0),28*K/8)+.22*cv2.GaussianBlur(small,(0,0),110*K/8),(W,H),interpolation=cv2.INTER_LINEAR)
            o=np.clip(l*fall,0,1)**(1/2.2); o=o+.10*(o-.42)*(1-o)*o*4; g=np.random.default_rng(int(p*1000)); o+=(cv2.GaussianBlur(g.standard_normal((H,W),np.float32),(0,0),.7)[...,None]*1.6)*.0055*(1.15-o)
            cv2.imwrite(to,np.clip(o*255+.5,0,255).astype(np.uint8),[1,97,2,1,cv2.IMWRITE_JPEG_SAMPLING_FACTOR,cv2.IMWRITE_JPEG_SAMPLING_FACTOR_444])
    if what=='encode':
        D=sys.argv[2]; seq=[]; at={}
        for n,l in moves(): at[n]=[len(seq)/FPS,(len(seq)+len(l)-1)/FPS]; seq+=l+[l[-1]]*HOLD
        put=lambda f,l:open(f,'w').write(''.join(f"file '/tmp/p/{p:08.3f}.jpg'\nduration {1/FPS:.9f}\n" for p in l)); put('/tmp/moves.txt',seq); put('/tmp/line.txt',LINE); print(json.dumps(at),len(seq)/FPS)
        keys=','.join(f'{a:.4f}' for a,_ in at.values()); job=[]
        def enc(name,lst,vf,crf,pre): job.append((name,['ffmpeg','-v','error','-y','-r',str(FPS),'-f','concat','-safe','0','-i',lst,'-vf',vf+',format=yuv420p','-r',str(FPS),'-c:v','libx264','-preset',pre,'-crf',str(crf),'-g','30','-bf','2','-force_key_frames',keys if 'moves' in lst else '0','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-an','-movflags','+faststart',f'{D}/{name}.mp4']))
        sc=lambda w:f'scale={w}:-2:flags=lanczos:out_color_matrix=bt709:out_range=tv'
        for w,c in((1280,24),(1920,24),(2880,25)): enc(f'przejazd-{w}','/tmp/moves.txt',sc(w),c,'medium')
        enc('przejazd-telefon','/tmp/moves.txt',f'crop=ih*0.95:ih:(iw-ih*0.95)*0.42:0,scale=1026:1080:flags=lanczos:out_color_matrix=bt709:out_range=tv',25,'medium')
        for w in(1280,1920): enc(f'mieszkanie-{w}','/tmp/line.txt',sc(w),25,'medium')
        for n,c in job:
            if len(sys.argv)<4 or n in sys.argv[3:]: subprocess.run(c,check=True); print(n,os.path.getsize(f'{D}/{n}.mp4')//1024,'KB',flush=True)
