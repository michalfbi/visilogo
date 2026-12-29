import json,sys,os,urllib.request as u,concurrent.futures as c
H={'User-Agent':'scene-assets/1.0'}
def one(a):
    n,r,maps=a.split(':'); f=json.load(u.urlopen(u.Request('https://api.polyhaven.com/files/'+n,headers=H)))
    for m in maps.split(','):
        k={'d':['Diffuse','diff'],'r':['Rough','rough'],'n':['nor_gl'],'h':['Displacement']}[m]; q=[x for x in k if x in f]
        if not q: print('no',n,m,list(f)); continue
        p=f'tex/{n}_{m}_{r}.jpg'
        if os.path.exists(p): continue
        open(p,'wb').write(u.urlopen(u.Request(f[q[0]][r]['jpg']['url'],headers=H)).read())
with c.ThreadPoolExecutor(8) as e: list(e.map(one,sys.argv[1:]))
