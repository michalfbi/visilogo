# the show flat's living room rebuilt from its photograph: camera solved from the vanishing point, sizes read off the picture
import sys,os
_src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'real.py')).read().split('# ---- shell\n')[0]
exec(_src)
from bpy import data as D
f_,CX,CY,EYE=870,1018,519,1.36
def smp(name,tex,w,h,axes,rough=.45,bump=0,dist=.001,hmap=None,tint='#ffffff',gain=1,sat=1,sheen=0,mirror=True,ior=.5,off=(0,0)):
    # a flat photographed sample laid on in metres, mirrored at its edges like book-matched veneer
    m=D.materials.new(name); m.use_nodes=True; t=m.node_tree; N=t.nodes.new; L=t.links.new; b=t.nodes['Principled BSDF']
    g=N('ShaderNodeNewGeometry'); s=N('ShaderNodeSeparateXYZ'); L(g.outputs['Position'],s.inputs[0]); c=N('ShaderNodeCombineXYZ')
    for k,(a,z) in enumerate(zip(axes,(w,h))):
        q=N('ShaderNodeMath'); q.operation='MULTIPLY_ADD'; q.inputs[1].default_value=1/z; q.inputs[2].default_value=off[k]; L(s.outputs[a],q.inputs[0]); L(q.outputs[0],c.inputs[k])
    def T(p,col):
        n=N('ShaderNodeTexImage'); n.image=D.images.load(B+'/tex/'+p); n.image.colorspace_settings.name='sRGB' if col else 'Non-Color'; n.extension='MIRROR' if mirror else 'REPEAT'; L(c.outputs[0],n.inputs[0]); return n
    d=T(tex,True); hs=N('ShaderNodeHueSaturation'); hs.inputs['Value'].default_value=gain; hs.inputs['Saturation'].default_value=sat; L(d.outputs[0],hs.inputs['Color'])
    mx=N('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=1; L(hs.outputs[0],mx.inputs[6]); mx.inputs[7].default_value=lin(tint); L(mx.outputs[2],b.inputs['Base Color'])
    b.inputs['Roughness'].default_value=rough; b.inputs['Sheen Weight'].default_value=sheen; b.inputs['Specular IOR Level'].default_value=ior
    if bump:
        bp=N('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=dist; L(T(hmap or tex,False).outputs[0],bp.inputs['Height']); L(bp.outputs[0],b.inputs['Normal'])
    return m
wall=mat('wall','#d9d6d0',.85,noise_amt=.012,scale=40,bump=.05); wallR=mat('wallR','#cfccc6',.85,bump=.05,scale=40); ceilw=mat('ceilw','#e2dfd9',.9,bump=.03,scale=40)
wal=smp('wal','orzech_d.jpg',.67,1.58,(1,2),.42,.12,.0006,gain=1.25,sat=1.05,off=(.18,.58)); walT=smp('walT','orzech_d.jpg',.67,1.58,(0,1),.42,.12,.0006)
walF=smp('walF','orzech_d.jpg',.67,1.58,(0,2),.42,.12,.0006,off=(.3,.4)); walH=tmat('walH','walnut_veneer',1.2,sat=.95,gain=.62,bump=.15,dist=.0008,rot=(0,0,math.pi/2),shift=False); walD=tmat('walD','walnut_veneer',1.2,sat=.9,gain=.42,bump=.15,dist=.0008)
floorm=tmat('floorm','oak_wood_planks',2.05,'4k',sat=.72,gain=1.45,tint='#fff4e2',bump=.3,dist=.002,rot=(0,0,math.pi/2),shift=False,rmul=.75)
planks=[tmat('pl%d'%q,'oak_veneer_01',1.35,sat=.62,gain=g_*1.12,tint=tt,bump=.25,dist=.0008,rot=(0,r_,math.pi/2),rmul=.85,radd=.06,vary=.13) for q,(g_,tt,r_) in enumerate(((1.0,'#f2d3a6',0),(1.08,'#f6d8ae',0),(.9,'#eccb9c',math.pi)))]
rug=smp('rugm','dywan_d.jpg',1.15,.30,(0,1),.95,1,.006,'dywan_h.png',sheen=.2,ior=.1,gain=1.38,tint='#fff2e2')
sofam=tmat('sofam','splot',.46,sat=.85,gain=1.32,bump=1,dist=.0022,sheen=.2); knitw=tmat('knitw','waffle_pique_cotton',.30,sat=0,gain=1.35,tint='#c9b6a0',bump=1,dist=.005,sheen=.3,radd=.3)
bouc=tmat('bouc','curly_teddy_natural',.22,sat=.45,gain=1.0,tint='#f6ecdf',bump=1,dist=.003,sheen=.3)
trv=mat('trv','#d3c4ae',.5,noise_amt=.16,scale=2.2,bump=.05,stretch=(1.2,9,9)); kit=mat('kit','#b9b5a8',.42,bump=.01,scale=60); kitw=mat('kitw','#cfccc4',.4); top=tmat('top','terrazzo_tiles',.9,sat=.15,gain=2.3,tint='#eceae6',bump=.0)
anth=mat('anth','#1c1e21',.38,metal=.0); blk=mat('blk','#0c0c0d',.4); scr=mat('scr','#030304',.08); steel=mat('steel','#8b8c8d',.28,metal=1); white=mat('white','#e6e5e2',.3); conc2=tmat('conc2','concrete_layers_02',2.2,'4k','2k',sat=.2,gain=.8,bump=.1); conc=tmat('conc','concrete_layers_02',2.2,'4k','2k',sat=.25,gain=1.35,bump=.1,shift=False)
for m_ in(sofam,knitw,bouc): m_.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=.15; m_.node_tree.nodes['Principled BSDF'].inputs['Diffuse Roughness'].default_value=.8
wine=D.materials.new('sheer'); wine.use_nodes=True; t=wine.node_tree; t.nodes.clear(); o_=t.nodes.new('ShaderNodeOutputMaterial'); im_=t.nodes.new('ShaderNodeTexImage'); im_.image=im('rough_linen','d','2k',True); im_.projection='BOX'; tc=t.nodes.new('ShaderNodeTexCoord'); mp=t.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(2.6,)*3; hs=t.nodes.new('ShaderNodeHueSaturation'); hs.inputs['Saturation'].default_value=0; hs.inputs['Value'].default_value=1.4; tn=t.nodes.new('ShaderNodeMix'); tn.data_type='RGBA'; tn.blend_type='MULTIPLY'; tn.inputs[0].default_value=1; tn.inputs[7].default_value=lin('#e2d8ca'); t.links.new(hs.outputs[0],tn.inputs[6])
t.links.new(tc.outputs['Object'],mp.inputs[0]); t.links.new(mp.outputs[0],im_.inputs[0]); t.links.new(im_.outputs[0],hs.inputs['Color'])
a_=t.nodes.new('ShaderNodeBsdfDiffuse'); b_=t.nodes.new('ShaderNodeBsdfTranslucent'); mx=t.nodes.new('ShaderNodeMixShader'); mx.inputs[0].default_value=.36
for n in(a_,b_): t.links.new(tn.outputs[2],n.inputs[0])
t.links.new(a_.outputs[0],mx.inputs[1]); t.links.new(b_.outputs[0],mx.inputs[2]); t.links.new(mx.outputs[0],o_.inputs[0])
# ---- shell. x right, y into the picture, z up; the camera stands at 0,0
WX,WI,RX,CZ=-2.21,-2.0,2.115,2.85
obj('floor',[(-2.4,-1.5,-.004),(4.2,-1.5,-.004),(4.2,9.2,-.004),(-2.4,9.2,-.004)],[(0,1,2,3)],blk)
RF=random.Random(21); bw=.185
for i in range(36):
    x=-2.4+i*bw; y=-1.5-RF.uniform(0,1.8)
    while y<9.2:
        L_=RF.choice((1.4,1.8,2.2)); box(x+.0005,x+bw-.0005,y+.0005,y+L_-.0005,-.02,RF.uniform(-.0003,.0003),RF.choice(planks),.0011,1); y+=L_
box(2.13,4.2,-1.5,2.115,-.02,.004,conc)
box(-1.83,4.2,-1.5,9.3,CZ,CZ+.2,ceilw); box(-2.4,-1.83,-1.5,9.3,CZ+.11,CZ+.25,ceilw); box(-1.86,-1.83,-1.5,9.3,CZ-.0,CZ+.12,ceilw)
D1,D2=(2.18,3.94),(6.28,7.66)
for y0,y1 in((-1.5,.40),(D1[1],D2[0]),(D2[1],9.3)): box(-2.42,WI,y0,y1,0,CZ+.12,wall)
for y0,y1 in((.4,D1[1]),D2): box(-2.42,WI,y0,y1,2.54,CZ+.12,wall)
box(RX,4.2,2.115,5.18,0,CZ,wallR); box(RX+.01,4.2,2.10,2.116,0,.095,white,.003)
box(2.08,4.2,6.65,9.3,0,CZ,wall); box(2.066,4.2,6.636,6.649,0,.09,white,.003); box(2.066,2.079,6.65,8.3,0,.09,white,.003); box(-2.4,4.2,8.9,9.3,0,CZ,wall); box(4.1,4.2,-1.5,9,0,CZ,wall); box(-2.4,4.2,-1.6,-1.5,0,CZ,wall)
# windows
def leaf(y0,y1,handle=None):
    for a,b in((y0,y0+.075),(y1-.075,y1)): box(WX-.045,WX+.045,a,b,.0955,2.4495,anth,.003)
    box(WX-.045,WX+.045,y0,y1,.0,.095,anth,.004); box(WX-.045,WX+.045,y0,y1,2.45,2.54,anth,.004)
    obj('g',[(WX,y0+.07,.09),(WX,y1-.07,.09),(WX,y1-.07,2.46),(WX,y0+.07,2.46)],[(0,1,2,3)],glass)
    if handle: box(WX+.045,WX+.075,handle-.014,handle+.014,.98,1.12,blk,.004); box(WX+.07,WX+.085,handle-.011,handle+.011,.98,1.10,blk,.005)
ym=2.80; leaf(.41,1.29); leaf(1.29,D1[0]-.002); leaf(D1[0],ym); leaf(ym,D1[1],ym+.04); leaf(D2[0],6.95); leaf(6.95,D2[1],6.99)
# balcony
for i in range(3):
    for j in range(20): box(-2.45-(i+1)*.6+.004,-2.45-i*.6-.004,-1.5+j*.6+.004,-.9+j*.6-.004,-.09,-.03,conc2)
box(-4.3,-2.42,-1.6,10.6,2.72,2.95,ceilw); box(-4.25,-2.42,9.6,9.8,-.1,2.8,wall)
box(-3.74,-3.68,-1.5,9.6,1.10,1.145,anth,.004)
for y in(.6,2.1,3.35,4.46,5.47,6.7,7.9,9.1): box(-3.735,-3.695,y-.025,y+.025,-.1,1.1,anth,.003)
fros=mat('fros','#dfe6e2',.18,trans=1); obj('rg',[(-3.71,-1.5,.02),(-3.71,9.6,.02),(-3.71,9.6,1.09),(-3.71,-1.5,1.09)],[(0,1,2,3)],glass)
box(-3.0,-2.45,5.6,5.9,-.1,2.75,wall)
# the view, taken from the photograph of the same flat's balcony
vw=D.materials.new('view'); vw.use_nodes=True; t=vw.node_tree; t.nodes.clear(); o_=t.nodes.new('ShaderNodeOutputMaterial'); e_=t.nodes.new('ShaderNodeEmission'); im_=t.nodes.new('ShaderNodeTexImage'); im_.image=D.images.load(B+'/tex/widok.jpg'); im_.extension='MIRROR'; uv=t.nodes.new('ShaderNodeUVMap'); t.links.new(uv.outputs[0],im_.inputs[0]); t.links.new(im_.outputs[0],e_.inputs[0]); t.links.new(e_.outputs[0],o_.inputs[0]); e_.inputs[1].default_value=float(os.environ.get('VIEW','2.2'))
ct=Vector((-19.5,24.8,0)); rt=Vector((.786,.618,0)); Wv=21.; Hv=Wv*3511/3000; hb=Hv*(1-2029/3511); n_=3; v=[ct+rt*(s*Wv*n_/2)+Vector((0,0,1.36-hb+q*Hv)) for s,q in((-1,0),(1,0),(1,1),(-1,1))]
o=obj('view',v,[(0,1,2,3)],vw); ul=o.data.uv_layers.new(name='u'); 
for l_,c_ in zip(ul.data,((.477-n_/2,0),(.477+n_/2,0),(.477+n_/2,1),(.477-n_/2,1))): l_.uv=c_
o.visible_diffuse=False; o.visible_shadow=False
TS=grab('tree_small_02',['tree_small_02_LOD1']); 
for x,y,sc,r in((-10.5,9.5,1.5,.3),(-11.5,13.5,1.7,2),(-9.6,16.5,1.5,4),(-13,20,1.9,1),(-9,6,1.4,5),(-12,26,2,3)):
    for me in TS: o=D.objects.new('tr',me); h=max(v.co.z for v in me.vertices); o.scale=(sc,)*3; o.location=(x,y,RF.uniform(.2,.9)+EYE-.6-h*sc); o.rotation_euler[2]=r; C.objects.link(o)
# ---- curtains, full height, with a soft hem on the floor
def drapery(y0,y1,x,seed,pitch=.13,amp=.062):
    r=random.Random(seed); n=int((y1-y0)/.008); m=26; ph=[r.uniform(-.6,.6) for _ in range(80)]; v=[]; f=[]
    for j in range(m+1):
        z=CZ+.09-(CZ+.088)*j/m; k=j/m
        for i in range(n+1):
            y=y0+(y1-y0)*i/n; u=(y-y0)/pitch; p=ph[int(u)%80]*(1-(u%1))+ph[(int(u)+1)%80]*(u%1)
            a=amp*(.55+.55*k)*(1+.3*p); v.append((x+a*math.sin(2*math.pi*u+p*1.6*k)+.012*k*noise.noise(Vector((y*3,z*1.3,seed))),y+.02*k*math.sin(4*math.pi*u+p)+.03*k*(noise.noise(Vector((y*1.5,z*.7,seed+4)))),z+(.004*math.sin(u*5) if j==m else 0)))
    for j in range(m):
        for i in range(n): f.append((j*(n+1)+i,j*(n+1)+i+1,(j+1)*(n+1)+i+1,(j+1)*(n+1)+i))
    obj('dr',v,f,wine,True)
drapery(1.0,1.90,-1.93,1); drapery(3.86,5.55,-1.91,2); drapery(7.25,8.15,-1.91,3)
# ---- right wall: walnut panels, floating cabinet, television
for y0,y1 in((2.118,3.133),(3.137,5.18)): box(2.085,2.13,y0,y1,0,2.282,wal,.0012,1)
def part(b): return b
box(1.73,2.085,2.56,4.64,.202,.60,wal,.001,1); box(1.708,2.085,2.541,4.64,.6005,.62,walT,.001,1)
for i in range(3): y=[2.56,3.25,3.94,4.62]; box(1.708,1.728,y[i]+.0015,y[i+1]-.0015,.2,.597,wal,.0012,1)
box(1.708,2.085,2.54,2.558,.2,.60,walF,.001,1)
box(2.0,2.035,3.01,4.31,.81,1.61,blk,.004); obj('tv',[(1.9985,3.018,.822),(1.9985,4.302,.822),(1.9985,4.302,1.602),(1.9985,3.018,1.602)],[(0,3,2,1)],scr); box(2.03,2.09,3.4,3.9,1.0,1.4,blk)
for y in(2.29,2.365): box(2.072,2.086,y-.036,y+.036,.27,.345,white,.004); o=cyl(0,0,0,.004,.021,white,n=32); o.rotation_euler=(0,math.pi/2,0); o.location=(2.0725,y,.307); [setattr(cyl(0,0,0,.002,.0025,blk,n=12),'location',(2.0695,y+q,.307)) for q in(-.0095,.0095)]
box(2.255,2.337,2.104,2.116,1.29,1.372,white,.004); box(2.262,2.33,2.099,2.106,1.297,1.365,white,.004)
# ---- kitchen
K,KU=8.27,8.5
def front(x0,x1,z0,z1,y,m): box(x0+.0015,x1-.0015,y,y+.02,z0+.0015,z1-.0015,m,.0012,2)
box(-1.93,-1.226,K+.02,8.9,.1,2.7,kit); front(-1.93,-1.226,.1,.93,K,kit); front(-1.93,-1.226,.933,2.1,K,kit); front(-1.93,-1.226,2.103,2.7,K,kit)
box(-1.226,2.08,K+.02,8.9,.1,.88,kitw); box(-1.93,2.08,K+.05,8.9,0,.1,kitw); box(-1.226,2.08,K-.015,8.9,.885,.92,top,.003)
box(-1.22,2.08,KU+.02,8.9,1.555,2.7,kit); box(-1.93,2.08,KU-.0,8.9,2.703,CZ,ceilw); box(-1.93,-1.226,K,8.9,2.703,CZ,ceilw)
for i in range(5): front(-1.22+.66*i,-.56+.66*i,1.555,2.7,KU,kit)
for a,b in((-1.226,-.56),(-.56,.10),(.10,.77)): front(a,b,.1,.88,K,kitw)
front(1.43,2.08,.1,.50,K,kitw); front(1.43,2.08,.51,.88,K,kitw)
box(.785,1.42,K-.004,K+.02,.27,.87,blk,.003); box(.785,1.42,K-.008,K,.74,.87,steel,.003); box(.84,1.365,K-.05,K-.035,.69,.71,steel,.006); box(1.03,1.17,K-.0095,K-.008,.785,.825,scr); front(.77,1.43,.1,.26,K,kitw)
box(-1.22,2.08,8.885,8.9,.92,1.555,top)
cyl(-.19,8.72,.92,1.18,.012,steel); cyl(-.19,8.72,.92,.95,.024,steel); o=cyl(0,0,0,.2,.010,steel); o.rotation_euler=(math.pi/2,0,0); o.location=(-.19,8.63,1.18); box(-.55,.15,8.42,8.8,.917,.922,steel,.002)
WBd=box(-.95,-.70,8.80,8.82,.92,1.27,walH,.02); WBd.rotation_euler[0]=-.12
lathe(-1.03,8.66,.92,[(0,0),(.055,0),(.06,.02),(.06,.17),(.05,.19),(0,.195)],ceram); lathe(-.80,8.6,.92,[(0,0),(.06,0),(.07,.05),(.065,.09),(.055,.09),(.05,.02),(0,.02)],ceram); lathe(1.78,8.62,.92,[(0,0),(.075,0),(.08,.03),(.08,.11),(.072,.11),(.07,.02),(0,.02)],ceram)
for x in(1.60,1.68): box(x-.038,x+.038,8.872,8.886,1.04,1.115,white,.003)
# ---- dining
box(-1.02,.75,6.13,7.0,.715,.76,walD,.004); [box(x,x+.085,y,y+.085,0,.715,walD,.003) for x in(-1.0,.645) for y in(6.15,6.895)]; box(-.92,.65,6.19,6.21,.63,.715,walD); box(-.92,.65,6.92,6.94,.63,.715,walD)
def chair(x,y,r):
    T=Matrix.Translation((x,y,0))@Matrix.Rotation(r,4,'Z'); v=[]; f=[]; q=40
    def se(a,p): c,s=math.cos(a),math.sin(a); return math.copysign(abs(c)**(2/p),c),math.copysign(abs(s)**(2/p),s)
    # backrest: one padded roll bent round the sitter, its ends domed
    st=[.5-.5*math.cos(math.pi*i/90) for i in range(91)]
    for s_ in st:
        k=min(1,min(s_,1-s_)/.13); e=max(.004,(1-(1-k)**2.3)**(1/2.3)); a=math.radians(-168+156*s_)
        for j in range(q):
            c,s=se(2*math.pi*j/q,2.5); R_=.205+.043+c*.043*e**.8; z=.70+s*.121*e+.004*noise.noise(Vector((a*3,s*2,x*5+y))); v.append((R_*1.12*math.cos(a),R_*1.02*math.sin(a),z))
    n=90; f=[(i*q+j,i*q+(j+1)%q,(i+1)*q+(j+1)%q,(i+1)*q+j) for i in range(n) for j in range(q)]+[tuple(range(q)),tuple(range(n*q,n*q+q))[::-1]]
    o=obj('cb',v,f,bouc,True); o.matrix_world=T
    # seat: squircle pad with a soft edge and a slight crown
    pr=[(0,-.05),(.6,-.05)]+[(1-.12+.12*math.sin(t_),-.012-.038*math.cos(t_)) for t_ in [math.pi/2*u/6 for u in range(7)]]+[(1-.16+.16*math.cos(t_),.006+.044*math.sin(t_)) for t_ in [math.pi/2*u/8 for u in range(9)]]+[(.68,.0545),(.5,.059),(.3,.0625),(.12,.064),(0,.0645)]
    v=[]; q=96
    for d,z in pr:
        for j in range(q): c,s=se(2*math.pi*j/q,3.6); d_=max(d,1e-4); w1=.0035*noise.noise(Vector((c*d_*2.2+x*7,s*d_*2.2+y*3,1))) if z>.03 else 0; v.append((c*d_*.25,.02+s*d_*.24,.46+z+w1))
    o=obj('seat',v,[(i*q+j,i*q+(j+1)%q,(i+1)*q+(j+1)%q,(i+1)*q+j) for i in range(len(pr)-1) for j in range(q)],bouc,True); o.matrix_world=T
    for sx in(-1,1):
        for y0,y1,z1 in((.17,.22,.42),(-.17,-.23,.64)):
            c=D.curves.new('leg','CURVE'); c.dimensions='3D'; c.bevel_depth=.009; p=c.splines.new('POLY'); p.points.add(1); p.points[0].co=(sx*.19,y0,z1,1); p.points[1].co=(sx*.215,y1,0,1); c.materials.append(blk); o=D.objects.new('leg',c); o.matrix_world=T; C.objects.link(o)
chair(-.53,5.98,.06); chair(.29,5.98,-.05); chair(-.53,7.16,math.pi-.04); chair(.25,7.16,math.pi+.05)
lathe(-.12,6.55,.76,[(0,0),(.05,0),(.13,.035),(.17,.075),(.163,.075),(.12,.04),(0,.012)],bouc if 0 else trv)
box(-.74,.46,6.50,6.54,1.755,1.785,blk,.003); box(-.36,.08,6.47,6.57,2.81,CZ,blk,.004); [cyl(x,6.52,1.78,2.82,.0025,blk,n=8) for x in(-.30,.02)]
# ---- rug, coffee table
nx,ny=95,130; v=[(-.7+1.9*i/nx+.006*noise.noise(Vector((j*.1,i*.02,1))),2.25+2.6*j/ny+.006*noise.noise(Vector((i*.1,j*.02,5))),.014+.004*noise.noise(Vector((i*.05,j*.05,9)))+(-.012 if i in(0,nx) or j in(0,ny) else 0)) for j in range(ny+1) for i in range(nx+1)]
obj('rug',v,[(j*(nx+1)+i,j*(nx+1)+i+1,(j+1)*(nx+1)+i+1,(j+1)*(nx+1)+i) for j in range(ny) for i in range(nx)],rug,True)
for y in(2.252,4.848): o=cyl(0,0,0,1.9,.009,rug); o.rotation_euler=(0,math.pi/2,0); o.location=(.25,y,.012)
cyl(.27,3.02,.415,.45,.42,trv,n=128,bev=.006); box(.05,.49,3.0,3.045,.014,.415,trv,.004,2,rot=.0); box(.05,.49,3.0,3.045,.014,.415,trv,.004,2,rot=math.radians(68))
bk=mat('bk','#e3e0da',.5); pg=mat('pg','#cdc8bd',.8); box(-.03,.27,2.93,3.13,.452,.456,bk,.001,rot=-.22); box(-.026,.264,2.934,3.126,.456,.480,pg,.001,rot=-.22); box(-.03,.27,2.93,3.13,.480,.484,bk,.001,rot=-.22); box(.09,.20,2.96,3.10,.4842,.4846,mat('cv','#4a3a33',.4,noise_amt=.6,scale=14),rot=-.22)
lathe(.43,3.20,.45,[(0,0),(.035,0),(.04,.012),(.085,.055),(.095,.095),(.089,.095),(.078,.058),(.03,.02),(0,.018)],mat('bowl','#a49a83',.3,noise_amt=.35,scale=9),64)
# ---- sofa
SOFT={}
for P_ in 'fghi':
    with D.libraries.load(f'{B}/soft_{P_}.blend') as (a_,b_): b_.meshes=list(a_.meshes); nm_=list(a_.meshes)
    for k_,m_ in zip(nm_,b_.meshes): SOFT[k_[:-2]]=m_
exec(_src_soft:=open(B+'/real.py').read().split("def soft(k,")[1].join(["def soft(k,",""]).split("\nfor i,y in enumerate((-4.18")[0])
_soft=soft
def soft(k,*a,**q):
    o=_soft(k.replace('#',''),*a,**q)
    if k[0]!='#': return o
    for x in [x for x in C.objects if x.name.startswith('pipe') and x.matrix_world==o.matrix_world]: D.objects.remove(x)
    z=o.modifiers.new('r','SMOOTH'); z.factor=.6; z.iterations=5; o.modifiers.move(1,0); return o
soft('#farm',(-.95,2.64,.33),sofam); soft('#farm',(-.95,5.28,.33),sofam,rot=(0,0,math.pi)); soft('#fback',(-1.34,3.96,.36),sofam)
box(-1.44,-.45,2.55,5.2,.06,.27,sofam,.02,3); box(-1.2,.26,4.21,5.13,.06,.27,sofam,.02,3); [cyl(x,y,0,.07,.022,blk) for x,y in((-1.38,2.56),(-.52,2.56),(.18,4.28),(.18,5.05),(-1.38,5.3))]
soft('#fseat0',(-.83,3.13,.36),sofam,sc=(1,.985,.95)); soft('#fseat1',(-.83,3.83,.36),sofam,sc=(1,.985,.95)); soft('#fch',(-.49,4.66,.36),sofam,sc=(1,.98,.95))
for i,y in enumerate((3.18,3.93,4.68)): soft(f'#fb{i}',(-1.10,y,.665),sofam,rot=(math.radians(74),0,math.pi/2+(.02,-.015,.03)[i]),sc=(.98,.95,.72))
o=soft('fpil',(0,0,0),sofam); o.matrix_world=Matrix.Translation((-.72,4.93,.68))@Matrix.Rotation(-math.pi/2+.25,4,'Z')@Matrix.Rotation(-math.radians(64),4,'Y')@Matrix.Rotation(.06,4,'Z')
soft('waf',(-.88,2.635,.022),knitw,sc=(.86,1.16,1))
# ---- light: an overcast afternoon through the two balcony doors, the flat's own bounce, lamps off
w=D.worlds.new('w'); S.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']; bg.inputs[0].default_value=(.93,.97,1.06,1); bg.inputs[1].default_value=float(os.environ.get('SKY','7'))
for (y0,y1),p in(((.4,3.94),1),(D2,1)):
    l=D.lights.new('po','AREA'); l.shape='RECTANGLE'; l.size=y1-y0; l.size_y=2.4; l.cycles.is_portal=True; o=D.objects.new('po',l); o.location=(WX-.12,(y0+y1)/2,1.28); o.rotation_euler=Vector((1,0,0)).to_track_quat('-Z','Z').to_euler(); C.objects.link(o)
area(.6,.2,2.7,3,1.4,float(os.environ.get('FILL','9')),(1,.95,.88)); area(3.4,4.0,2.6,1,2,18,(1,.93,.85),(0,.5,0))
for x,y in((-1.13,3.0),(.93,3.0),(-1.13,4.6),(1.2,4.6),(-1.2,7.6),(.1,7.6),(1.4,7.6)): x*=.86; lathe(x,y,CZ,[(.036,.0),(.036,-.002),(.058,-.005),(.060,-.001)],white,40); cyl(x,y,CZ-.0015,CZ-.001,.036,mat('ld','#c9c6bf',.3))
cam=D.cameras.new('c'); co=D.objects.new('c',cam); C.objects.link(co); S.camera=co; cam.sensor_width=36; cam.lens=f_/2000*36; cam.shift_x=-(CX-1000)/2000; cam.shift_y=-(562.5-CY)/2000; co.location=(0,0,EYE); co.rotation_euler=(math.pi/2,0,0); cam.clip_start=.05
cam.dof.use_dof=True; cam.dof.focus_distance=3.6; cam.dof.aperture_fstop=8; cam.dof.aperture_blades=7
S.render.engine='CYCLES'; c=S.cycles; c.device='CPU'; c.samples=SPP; c.use_adaptive_sampling=True; c.adaptive_threshold=.02; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.denoising_prefilter='ACCURATE'
c.max_bounces=12; c.diffuse_bounces=7; c.glossy_bounces=4; c.transmission_bounces=8; c.transparent_max_bounces=24; c.sample_clamp_indirect=8; c.caustics_reflective=False; c.caustics_refractive=False
S.render.resolution_x=W; S.render.resolution_y=H; S.view_settings.view_transform='AgX'; S.view_settings.look='AgX - Medium High Contrast';  S.render.image_settings.file_format='PNG'; S.render.image_settings.color_depth='16'; 
# ---- the glide: constant speed along a curve past the coffee table to the dining side, the eye level never changes
N=int(argv[5]) if len(argv)>5 else 1
KEYS=[(0,0,90),(.42,1.3,90.5),(.98,2.75,93),(1.17,3.9,99),(1.14,4.8,110)]
def pch(T,Y,u):
    n=len(T); i=min(n-2,max(0,sum(t<=u for t in T)-1)); h=[T[j+1]-T[j] for j in range(n-1)]; m=[(Y[j+1]-Y[j])/h[j] for j in range(n-1)]; g=[m[0]]
    for j in range(1,n-1): g.append(0 if m[j-1]*m[j]<=0 else (3*(h[j]+h[j-1]))/((2*h[j]+h[j-1])/m[j-1]+(h[j]+2*h[j-1])/m[j]))
    g.append(m[-1]); q=(u-T[i])/h[i]; q2=q*q; q3=q2*q
    return Y[i]*(2*q3-3*q2+1)+h[i]*g[i]*(q3-2*q2+q)+Y[i+1]*(3*q2-2*q3)+h[i]*g[i+1]*(q3-q2)
import numpy as np
Ty=[k[1] for k in KEYS]; ys=np.linspace(0,Ty[-1],4000); xs=np.array([pch(Ty,[k[0] for k in KEYS],y) for y in ys]); an=np.array([pch(Ty,[k[2] for k in KEYS],y) for y in ys])
def sm(a,k): p=np.pad(a,(k,k),mode='reflect',reflect_type='odd'); c=np.exp(-np.linspace(-2.5,2.5,2*k+1)**2/2); return np.convolve(p,c/c.sum(),'valid')
xs=sm(xs,450); an=sm(an,600); d=np.concatenate(([0],np.cumsum(np.hypot(np.diff(xs),np.diff(ys))))); sp=np.linspace(0,1,N) if N>1 else np.zeros(1)
if N>1: # half a second of soft start and stop
    vq=np.minimum(1,np.minimum(np.arange(N)+4,np.arange(N)[::-1]+4)/19.); vq=vq*vq*(3-2*vq); sp=np.concatenate(([0],np.cumsum((vq[1:]+vq[:-1])/2))); sp/=sp[-1]
print('path length',round(float(d[-1]),2),'m')
for i,q in enumerate(sp):
    y=float(np.interp(q*d[-1],d,ys)); co.location=(float(np.interp(y,ys,xs)),y,EYE); co.rotation_euler=(math.pi/2,0,math.radians(float(np.interp(y,ys,an))-90))
    if N>1: co.keyframe_insert('location',frame=i); co.keyframe_insert('rotation_euler',frame=i)
S['expo']=[1.45+.38*(lambda k:k*k*(3-2*k))(min(1,max(0,(i/max(1,N-1)-.25)/.6))) for i in range(N)]; S.frame_start=0; S.frame_end=N-1
bpy.ops.wm.save_as_mainfile(filepath=os.environ['SAVE'],compress=False)
