import json,sys,os,urllib.request as u,concurrent.futures as c
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'ph','')
def j(p): return json.load(u.urlopen(u.Request('https://api.polyhaven.com/'+p,headers={'User-Agent':'scene-assets/1.0'}),timeout=30))
def dl(url,p):
    if os.path.exists(p): return
    os.makedirs(os.path.dirname(p),exist_ok=True)
    d=u.urlopen(u.Request(url,headers={'User-Agent':'scene-assets/1.0'}),timeout=300).read(); open(p,'wb').write(d)
if sys.argv[1]=='size':
    for n in sys.argv[2:]:
        f=j('files/'+n); out=[]
        for r,v in f.get('blend',{}).items():
            b=v['blend']; out.append(f"{r}:{(b['size']+sum(x['size'] for x in b.get('include',{}).values()))/1e6:.0f}MB")
        print(n,out,j('info/'+n).get('polycount'))
else:
    jobs=[]
    for a in sys.argv[2:]:
        n,r=a.split(':'); b=j('files/'+n)['blend'][r]['blend']
        jobs.append((b['url'],R+n+'/'+n+'.blend')); jobs+=[(x['url'],R+n+'/'+k) for k,x in b.get('include',{}).items()]
    with c.ThreadPoolExecutor(8) as e: list(e.map(lambda t:dl(*t),jobs))
    print(len(jobs))
