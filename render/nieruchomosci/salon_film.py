# finished frames of the show flat -> clips and stills for the page. usage: salon_film.py <folder with s-0000.jpg...> <destination> [n]
# needs: opencv-python-headless imageio-ffmpeg. The room's darker middle is lifted with a gentle curve, so the light stays even along the way.
import cv2,sys,os,subprocess,numpy as np,tempfile
from concurrent.futures import ThreadPoolExecutor as T
import imageio_ffmpeg
FF=imageio_ffmpeg.get_ffmpeg_exe(); src,D=sys.argv[1:3]; n=int(sys.argv[3]) if len(sys.argv)>3 else 300; here=os.path.dirname(os.path.abspath(__file__))
P=[f'{src}/s-{i:04d}.jpg' for i in range(n)]; assert all(map(os.path.exists,P)); os.makedirs(D,exist_ok=True)
tmp=tempfile.mkdtemp(prefix='salon-')
with T(4) as e: m=np.array(list(e.map(lambda p:cv2.imread(p,cv2.IMREAD_REDUCED_GRAYSCALE_8).mean()/255,P)))
k=min(20,max(1,n//8)); w=np.hanning(2*k+3)[1:-1]; sm=np.convolve(np.pad(m,k+0,mode='edge'),w/w.sum(),'valid')[:n]
goal=sm+.75*np.clip(.47-sm,0,None); G=np.log(goal)/np.log(sm); print('mean',m[::max(1,n//10)].round(3),'curve',G[::max(1,n//10)].round(2))
def one(i):
    x=cv2.imread(P[i]).astype(np.float32)/255; cv2.imwrite(f'{tmp}/a{i:04d}.png',(np.clip(x**G[i],0,1)*65535).astype(np.uint16))
    r=subprocess.run([sys.executable,f'{here}/post.py',f'{tmp}/a{i:04d}.png',f'{tmp}/p{i:04d}.png',str(i)]).returncode; os.remove(f'{tmp}/a{i:04d}.png'); return r
with T(6) as e: assert not any(e.map(one,range(n)))
for s,q in((1280,23),(1920,23),(2880,24)):
    subprocess.run([FF,'-v','error','-y','-framerate','30','-i',f'{tmp}/p%04d.png','-vf',f'scale={s}:-2:flags=lanczos','-c:v','libx264','-preset','slow','-g','5','-bf','0','-crf',str(q),'-pix_fmt','yuv420p','-an','-movflags','+faststart',f'{D}/mieszkanie-{s}.mp4'],check=True)
    f=cv2.imread(f'{tmp}/p0000.png'); cv2.imwrite(f'{D}/mieszkanie-{s}.jpg',cv2.resize(f,(s,s*9//16),interpolation=cv2.INTER_AREA) if f.shape[1]!=s else f,[1,86,2,1])
cv2.imwrite(f'{D}/og.jpg',cv2.resize(cv2.imread(f'{tmp}/p0000.png'),(1200,675),interpolation=cv2.INTER_AREA)[22:652],[1,86])
import shutil; shutil.rmtree(tmp); [print(f,os.path.getsize(f'{D}/{f}')//1024,'KB') for f in sorted(os.listdir(D)) if f.startswith('mieszkanie')]
