# finished pictures -> clips and stills for the page. usage: film.py <cam> <width> <n> <folder with r-*.png> <destination>
import cv2,sys,subprocess,os,numpy as np
cam,w,n,src,D=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4],sys.argv[5]
os.makedirs('/tmp/post',exist_ok=True); from concurrent.futures import ThreadPoolExecutor as T
P=[f'{src}/r-{cam}-{w}-{i:03d}.png' for i in range(n)]; miss=[p for p in P if not os.path.exists(p)]; assert not miss,miss[:5]
here=os.path.dirname(os.path.abspath(__file__))
with T(4) as e: r=list(e.map(lambda i:subprocess.run([sys.executable,f'{here}/post.py',P[i],f'/tmp/post/{cam}-{i:03d}.png',str(i)]).returncode,range(n)))
assert not any(r); Q=[f'/tmp/post/{cam}-{i:03d}.png' for i in range(n)]
if cam=='out': seq=list(range(n))+list(range(n-2,0,-1)); name='dom'; S={w:24,1920:24,1280:25}; fps=24; o=['-preset','slow']
else: seq=list(range(n)); name='salon'; S={1920:22,1280:23}; fps=18; o=['-preset','slow','-g','5','-bf','0']
open(f'/tmp/post/{cam}.txt','w').write(''.join(f"file '{Q[i]}'\nduration {1/fps:.6f}\n" for i in seq))
for s,q in S.items(): subprocess.run(['ffmpeg','-v','error','-y','-r',str(fps),'-f','concat','-safe','0','-i',f'/tmp/post/{cam}.txt','-vf',f'scale={s}:-2:flags=lanczos','-r',str(fps),'-c:v','libx264',*o,'-crf',str(q),'-pix_fmt','yuv420p','-an','-movflags','+faststart',f'{D}/{name}-{s}.mp4'],check=True)
def j(i,s,nm,q=86):
    m=cv2.imread(Q[i]); cv2.imwrite(f'{D}/{nm}.jpg',cv2.resize(m,(s,round(s*9/16)),interpolation=cv2.INTER_AREA) if m.shape[1]!=s else m,[1,q,2,1])
if cam=='out':
    for s in S: j(0,s,f'dom-{s}')
    cv2.imwrite(f'{D}/og.jpg',cv2.resize(cv2.imread(Q[0]),(1200,675),interpolation=cv2.INTER_AREA)[22:652],[1,86])
else: j(0,1920,'salon-1920'); j(n-1,1920,'okno-1920')
