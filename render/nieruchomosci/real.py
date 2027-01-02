import bpy, bmesh, math, random, sys, os
from mathutils import Vector, Matrix, noise
random.seed(4)
argv=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else sys.argv[1:]
cam_name=argv[0]; f0=int(argv[1]); f1=int(argv[2]); W=int(argv[3]); SPP=int(argv[4]); N=int(argv[5]) if len(argv)>5 else 72
STEP=int(argv[6]) if len(argv)>6 else 1
H=W*9//16
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene; C=S.collection
def lin(h):
    h=h.lstrip('#'); r=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple(c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4 for c in r)+(1,)
def mat(name,col,rough=.5,metal=0,noise_amt=0,scale=6,bump=0,emit=0,trans=0,stretch=None,sheen=0,coat=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; t=m.node_tree; b=t.nodes['Principled BSDF']
    c=lin(col); b.inputs['Base Color'].default_value=c; b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    if emit: b.inputs['Emission Color'].default_value=c; b.inputs['Emission Strength'].default_value=emit
    if trans: b.inputs['Transmission Weight'].default_value=trans
    if sheen: b.inputs['Sheen Weight'].default_value=sheen
    if coat: b.inputs['Coat Weight'].default_value=coat
    if noise_amt or bump:
        tc=t.nodes.new('ShaderNodeTexCoord'); mp=t.nodes.new('ShaderNodeMapping'); n=t.nodes.new('ShaderNodeTexNoise')
        n.inputs['Scale'].default_value=scale; n.inputs['Detail'].default_value=13; n.inputs['Roughness'].default_value=.7
        if stretch: mp.inputs['Scale'].default_value=stretch
        t.links.new(tc.outputs['Object'],mp.inputs[0]); t.links.new(mp.outputs[0],n.inputs['Vector'])
        if noise_amt:
            r=t.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.3; r.color_ramp.elements[1].position=.7
            r.color_ramp.elements[0].color=tuple(x*(1-noise_amt) for x in c[:3])+(1,); r.color_ramp.elements[1].color=tuple(min(1,x*(1+noise_amt)) for x in c[:3])+(1,)
            t.links.new(n.outputs[0],r.inputs[0]); t.links.new(r.outputs[0],b.inputs['Base Color'])
        if bump:
            bp=t.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=.02
            t.links.new(n.outputs[0],bp.inputs['Height']); t.links.new(bp.outputs[0],b.inputs['Normal'])
    return m
def obj(name,verts,faces,m,smooth=False):
    me=bpy.data.meshes.new(name); me.from_pydata(verts,[],faces); me.update()
    if m: me.materials.append(m)
    if smooth:
        for p in me.polygons: p.use_smooth=True
    o=bpy.data.objects.new(name,me); C.objects.link(o); return o
def box(x0,x1,y0,y1,z0,z1,m,bev=0,seg=3,rot=0):
    cx,cy,cz=(x0+x1)/2,(y0+y1)/2,(z0+z1)/2; a,b,c=(x1-x0)/2,(y1-y0)/2,(z1-z0)/2
    v=[(sx*a,sy*b,sz*c) for sx in(-1,1) for sy in(-1,1) for sz in(-1,1)]
    f=[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]
    o=obj('b',v,f,m); o.location=(cx,cy,cz); o.rotation_euler[2]=rot
    if bev:
        d=o.modifiers.new('b','BEVEL'); d.width=bev; d.segments=seg
        for p in o.data.polygons: p.use_smooth=seg>1
    return o
def cushion(cx,cy,cz,w,d,h,m,rx=0,rz=0,puff=.35):
    bpy.ops.mesh.primitive_cube_add(size=2); o=bpy.context.object; o.scale=(1,1,1)
    n=14; me=o.data; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.subdivide(number_cuts=n); bpy.ops.object.mode_set(mode='OBJECT')
    s=Vector((cx*3,cy*3,cz))
    for v in me.vertices:
        x,y,z=v.co; ex=max(abs(x),abs(y)); k=1-puff*(abs(x)**3+abs(y)**3)*.5*(1 if abs(z)>.01 else 1)
        zz=z*max(.18,k); q=1-.05*(abs(z))
        w1=noise.noise(Vector((x*1.6,y*1.6,z))+s)*.05
        v.co=(x*w/2*q*(1-.04*abs(y)**2),y*d/2*q*(1-.04*abs(x)**2),(zz+w1)*h/2)
    me.materials.append(m)
    for p in me.polygons: p.use_smooth=True
    o.modifiers.new('s','SUBSURF').render_levels=1
    o.location=(cx,cy,cz); o.rotation_euler=(rx,0,rz); return o
def cyl(x,y,z0,z1,r,m,r2=None,n=64,bev=0):
    bpy.ops.mesh.primitive_cone_add(vertices=n,radius1=r,radius2=r if r2 is None else r2,depth=z1-z0,location=(x,y,(z0+z1)/2)); o=bpy.context.object
    o.data.materials.append(m)
    for p in o.data.polygons: p.use_smooth=len(p.vertices)==4
    if bev: d=o.modifiers.new('b','BEVEL'); d.width=bev; d.segments=4; d.limit_method='ANGLE'
    return o
def lathe(x,y,z,prof,m,n=48):
    v=[(r*math.cos(2*math.pi*i/n),r*math.sin(2*math.pi*i/n),h) for r,h in prof for i in range(n)]
    f=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(prof)-1) for i in range(n)]
    o=obj('l',v,f,m,True); o.location=(x,y,z); return o
def area(x,y,z,sx,sy,p,col,rot=(0,0,0)):
    l=bpy.data.lights.new('a','AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.energy=p; l.color=col[:3]; o=bpy.data.objects.new('a',l); o.location=(x,y,z); o.rotation_euler=rot; C.objects.link(o); o.visible_camera=False; o.visible_glossy=False; return o
WARM=(1,.70,.42)
B=os.path.dirname(os.path.abspath(__file__)); img={}
def im(n,m,r,col=False):
    p=f'{B}/tex/{n}_{m}_{r}.jpg'
    if p not in img:
        img[p]=bpy.data.images.load(p); img[p].colorspace_settings.name='sRGB' if col else 'Non-Color'
    return img[p]
def tmat(name,tex,size,res='2k',hres=None,tint='#ffffff',sat=1,gain=1,rmul=1,radd=0,bump=.4,dist=.004,rot=(0,0,0),shift=True,metal=0,sheen=0,vary=.0,coat=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; t=m.node_tree; N=t.nodes.new; L=t.links.new; b=t.nodes['Principled BSDF']
    tc=N('ShaderNodeTexCoord'); oi=N('ShaderNodeObjectInfo'); mp=N('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1/size,)*3; mp.inputs['Rotation'].default_value=rot
    if shift:
        ad=N('ShaderNodeVectorMath'); ad.operation='MULTIPLY_ADD'; cr=N('ShaderNodeCombineXYZ')
        for i,k in enumerate((37.3,91.7,53.9)):
            mu=N('ShaderNodeMath'); mu.operation='MULTIPLY'; mu.inputs[1].default_value=k; L(oi.outputs['Random'],mu.inputs[0]); L(mu.outputs[0],cr.inputs[i])
        ad.inputs[1].default_value=(1,1,1); L(tc.outputs['Object'],ad.inputs[0]); L(cr.outputs[0],ad.inputs[2]); L(ad.outputs[0],mp.inputs[0])
    else: L(tc.outputs['Object'],mp.inputs[0])
    def T(k,col=False,r=res):
        n=N('ShaderNodeTexImage'); n.image=im(tex,k,r,col); n.projection='BOX'; n.projection_blend=.15; L(mp.outputs[0],n.inputs[0]); return n
    d=T('d',True); hs=N('ShaderNodeHueSaturation'); hs.inputs['Saturation'].default_value=sat; hs.inputs['Value'].default_value=gain; L(d.outputs[0],hs.inputs['Color'])
    if vary:
        v=N('ShaderNodeMapRange'); v.inputs[3].default_value=gain*(1-vary); v.inputs[4].default_value=gain*(1+vary); L(oi.outputs['Random'],v.inputs[0]); L(v.outputs[0],hs.inputs['Value'])
    mx=N('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=1; L(hs.outputs[0],mx.inputs[6]); mx.inputs[7].default_value=lin(tint); L(mx.outputs[2],b.inputs['Base Color'])
    r=T('r'); q=N('ShaderNodeMath'); q.operation='MULTIPLY_ADD'; q.inputs[1].default_value=rmul; q.inputs[2].default_value=radd; q.use_clamp=True; L(r.outputs[0],q.inputs[0]); L(q.outputs[0],b.inputs['Roughness'])
    h=T('h',r=hres or res); bp=N('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=dist; L(h.outputs[0],bp.inputs['Height']); L(bp.outputs[0],b.inputs['Normal'])
    b.inputs['Metallic'].default_value=metal; b.inputs['Sheen Weight'].default_value=sheen; b.inputs['Coat Weight'].default_value=coat
    return m
def grab(f,names):
    with bpy.data.libraries.load(f'{B}/ph/{f}/{f}.blend') as (a,b): b.objects=[n for n in names if n in a.objects]
    out=[]
    for o in b.objects:
        if o.modifiers:
            C.objects.link(o); bpy.context.view_layer.update(); me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()),preserve_all_data_layers=True,depsgraph=bpy.context.evaluated_depsgraph_get()); C.objects.unlink(o)
        else: me=o.data
        out.append(me)
    assert len(out)==len(names),(f,names); return out
def merge(parts,name):
    # parts: [(mesh,matrix)] sharing materials -> one mesh, so thousands of blades stay one instance
    bm=bmesh.new(); mats=[]
    for me,mx in parts:
        n0=len(bm.verts); f0=len(bm.faces); bm.from_mesh(me); bm.verts.ensure_lookup_table(); bm.faces.ensure_lookup_table()
        idx=[]
        for m in me.materials:
            if m not in mats: mats.append(m)
            idx.append(mats.index(m))
        for v in bm.verts[n0:]: v.co=mx@v.co
        for f in bm.faces[f0:]: f.material_index=idx[f.material_index] if idx else 0
    me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    for m in mats: me.materials.append(m)
    return me
plaster=mat('plaster','#dcd3c6',.82,noise_amt=.025,scale=38,bump=.07)
stucco=tmat('stucco','plastered_wall_04',3,sat=.3,gain=1.5,tint='#f6ecdf',bump=.25,shift=False)
ceil=mat('ceil','#e6e2db',.9,noise_amt=.015,scale=30,bump=.05)
trav=tmat('trav','marble_01',2.6,'4k',sat=.62,gain=.92,bump=.5,dist=.006,shift=False)
stone=tmat('stone','concrete_layers_02',3.1,'4k','2k',sat=.8,gain=0.97,tint='#f3eee6',bump=.12,rmul=.75,radd=.0,vary=.09)
stone2=tmat('stone2','concrete_layers_02',3.1,'4k','2k',sat=.8,gain=1.03,tint='#f3eee6',bump=.12,rmul=.75,radd=.0,vary=.09)
stone3=tmat('stone3','concrete_layers_02',3.1,'4k','2k',sat=.8,gain=0.9199999999999999,tint='#f3eee6',bump=.12,rmul=.75,radd=.0,vary=.09)
oakF=[tmat('oak','oak_wood_planks',1.9,'4k',sat=.52,gain=.86,tint='#fff3e0',bump=.25,dist=.002,rot=(0,0,math.pi/2),shift=False,rmul=.8)]*4
walnut=tmat('walnut','walnut_veneer',1.1,sat=.95,gain=.55,bump=.2,dist=.001,rot=(0,math.pi/2,0),vary=.22)
boucle=tmat('boucle','curly_teddy_natural',.32,sat=.55,gain=.78,bump=.9,dist=.004,sheen=.3)
rust=tmat('rust','rough_linen',.35,sat=0,gain=1.15,tint='#8f4a2a',bump=.9,dist=.0013,sheen=.35,radd=.35)
pine=tmat('pine','rough_linen',.35,sat=0,gain=1.15,tint='#3c4a40',bump=.9,dist=.0013,sheen=.35,radd=.35)
sofaf=tmat('sofaf','curly_teddy_natural',.15,sat=.45,gain=.80,tint='#fbf1e2',bump=1,dist=.0022,sheen=.25,radd=.3)
ochre=tmat('ochre','rough_linen',.3,sat=0,gain=1.2,tint='#cdbfa6',bump=.8,dist=.0015,sheen=.4,radd=.35)
knit=tmat('knit','poly_wool_herringbone',.34,sat=.25,gain=1.25,tint='#8d8a6e',bump=1,dist=.002,sheen=.6,radd=.35)
rugm=tmat('rug','hessian_230',.45,sat=.5,gain=1.5,bump=1,dist=.006)
black=mat('black','#17181a',.35,metal=.6); brass=mat('brass','#b98a4e',.28,metal=1)
marble=mat('marble','#262b2a',.12,noise_amt=.5,scale=2.4,coat=.4)
ceram=mat('ceram','#d9d2c6',.55,bump=.1,scale=20)
grass=tmat('grass','brown_mud_leaves_01',2.4,sat=.75,gain=.5,bump=1,dist=.02,shift=False)
leafm=mat('leaf','#2c3f28',.6); olive=mat('olive','#5d6b4c',.6); bark=mat('bark','#4d3d2f',.9,noise_amt=.2,scale=12)
globe=mat('globe','#ffcf96',.5,emit=7); fire=mat('fire','#ff8a35',.5,emit=16); slot=mat('slot','#ffc588',.5,emit=9)
glass=bpy.data.materials.new('glass'); glass.use_nodes=True; t=glass.node_tree; t.nodes.clear()
o_=t.nodes.new('ShaderNodeOutputMaterial'); mx=t.nodes.new('ShaderNodeMixShader'); tr=t.nodes.new('ShaderNodeBsdfTransparent'); gl=t.nodes.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value=.0; fr=t.nodes.new('ShaderNodeFresnel'); fr.inputs[0].default_value=1.45
gb=t.nodes.new('ShaderNodeNewGeometry'); mr=t.nodes.new('ShaderNodeMapRange'); mr.inputs[3].default_value=1.45; mr.inputs[4].default_value=1/1.45; t.links.new(gb.outputs['Backfacing'],mr.inputs[0]); t.links.new(mr.outputs[0],fr.inputs[0])
_n=t.nodes.new('ShaderNodeTexNoise'); _n.inputs['Scale'].default_value=.9; _n.inputs['Detail'].default_value=1; _b=t.nodes.new('ShaderNodeBump'); _b.inputs['Strength'].default_value=1; _b.inputs['Distance'].default_value=.0022; _g=t.nodes.new('ShaderNodeNewGeometry'); t.links.new(_g.outputs['Position'],_n.inputs['Vector']); t.links.new(_n.outputs[0],_b.inputs['Height']); t.links.new(_b.outputs[0],gl.inputs['Normal'])
t.links.new(fr.outputs[0],mx.inputs[0]); t.links.new(tr.outputs[0],mx.inputs[1]); t.links.new(gl.outputs[0],mx.inputs[2]); t.links.new(mx.outputs[0],o_.inputs[0])
# linen (translucent) curtains
linen=bpy.data.materials.new('linen'); linen.use_nodes=True; t=linen.node_tree; t.nodes.clear()
o_=t.nodes.new('ShaderNodeOutputMaterial'); mx=t.nodes.new('ShaderNodeMixShader'); mx.inputs[0].default_value=.45; d=t.nodes.new('ShaderNodeBsdfDiffuse'); d.inputs[0].default_value=lin('#d8d0c4'); tl=t.nodes.new('ShaderNodeBsdfTranslucent'); tl.inputs[0].default_value=lin('#d8d0c4')
t.links.new(d.outputs[0],mx.inputs[1]); t.links.new(tl.outputs[0],mx.inputs[2]); t.links.new(mx.outputs[0],o_.inputs[0])
def world_mask(m,kind):
    t=m.node_tree; N=t.nodes.new; L=t.links.new; b=t.nodes['Principled BSDF']; g=N('ShaderNodeNewGeometry'); n=N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value={'wet':.55,'foot':3.2,'floor':1.1}[kind]; n.inputs['Detail'].default_value=6; n.inputs['Roughness'].default_value=.62; L(g.outputs['Position'],n.inputs['Vector'])
    r=N('ShaderNodeMapRange'); r.interpolation_type='SMOOTHSTEP'
    if kind=='foot':
        z=N('ShaderNodeSeparateXYZ'); L(g.outputs['Position'],z.inputs[0]); a=N('ShaderNodeMath'); a.operation='MULTIPLY_ADD'; a.inputs[1].default_value=-.6; L(n.outputs[0],a.inputs[0]); L(z.outputs[2],a.inputs[2]); L(a.outputs[0],r.inputs[0]); r.inputs[1].default_value=.18; r.inputs[2].default_value=-.32
    else: L(n.outputs[0],r.inputs[0]); r.inputs[1].default_value=.50; r.inputs[2].default_value=.62
    dark,shine={'wet':(.55,.30),'foot':(.62,1.0),'floor':(.94,.72)}[kind]
    for sk,k in(('Base Color',dark),('Roughness',shine)):
        q=b.inputs[sk]; src=q.links[0].from_socket; f=N('ShaderNodeMapRange'); f.inputs[3].default_value=1; f.inputs[4].default_value=k; L(r.outputs[0],f.inputs[0])
        if sk=='Roughness': u=N('ShaderNodeMath'); u.operation='MULTIPLY'; L(src,u.inputs[0]); L(f.outputs[0],u.inputs[1]); L(u.outputs[0],q)
        else: u=N('ShaderNodeVectorMath'); u.operation='SCALE'; L(src,u.inputs[0]); L(f.outputs[0],u.inputs[3]); L(u.outputs[0],q)
for m_ in(stone,stone2,stone3): world_mask(m_,'wet')
world_mask(oakF[0],'floor')
travo=tmat('travo','marble_01',2.6,'4k',sat=.62,gain=.92,bump=.5,dist=.006,shift=False); world_mask(travo,'foot')
for m_ in(sofaf,rust,pine,ochre,knit): m_.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=.18; m_.node_tree.nodes['Principled BSDF'].inputs['Diffuse Roughness'].default_value=.8
# ---- shell
box(-5.3,5.3,-7.3,-.06,-.3,-.02,black)
# long oak boards towards the garden
obj('fl',[(-5,-7.3,0),(5,-7.3,0),(5,-.06,0),(-5,-.06,0)],[(0,1,2,3)],oakF[0])
box(-9.4,9.4,-7.6,2.3,3.2,3.56,ceil,.01)               # roof slab
box(-9.45,9.45,2.3,2.34,3.17,3.6,black)
box(-5.3,-5.02,-7.3,0,0,3.2,black)
box(-5.03,-5.0,-7.3,-.06,0,3.2,trav)
box(5,5.3,-7.3,0,0,3.2,plaster)
box(-5.3,5.3,-7.6,-7.3,0,3.2,plaster)
# right wing outside
box(5.0,9.2,-.25,-.02,0,3.2,black)
box(5.0,9.2,-.03,.014,0,3.2,travo)
box(-9.2,-5.0,-.25,.0,0,3.2,plaster)
# walnut slat wall inside right
for i in range(64): box(4.9,4.96,-7.2+i*.075,-7.2+i*.075+.04,.0,3.2,walnut)
# ext vertical slats left wing
for i in range(52): box(-9.1+i*.078,-9.1+i*.078+.042,.0,.06,.05,3.15,walnut)
# glazing
for x in (-5,-2.5,0,2.5,5): box(x-.03,x+.03,-.06,.06,0,3.2,black)
box(-5,5,-.06,.06,0,.05,black); box(-5,5,-.06,.06,3.14,3.2,black)
for i,x in enumerate((-5,-2.5,0,2.5)):
    if i!=2: obj('g',[(x,0,.05),(x+2.5,0,.05),(x+2.5,0,3.15),(x,0,3.15)],[(0,1,2,3)],glass)
# curtains
def curtain(x0,x1,y):
    n=260; v=[];f=[]
    for i in range(n+1):
        s=i/n; x=x0+(x1-x0)*s; yy=y+.055*math.sin(s*(x1-x0)*52)+.018*math.sin(s*31)
        v+=[(x,yy,.02),(x+.01*math.sin(i*.4),yy*1.0,3.18)]
    for i in range(n): f.append((2*i,2*i+2,2*i+3,2*i+1))
    obj('cur',v,f,linen,True)
curtain(-4.95,-3.75,-.3); curtain(3.95,4.85,-.3)
# fireplace on left wall: long niche
box(-5.0,-4.72,-4.9,-1.5,0,.42,marble,.006)
box(-4.99,-4.9,-4.6,-1.8,.58,1.12,black)
fl=bpy.data.materials.new('flame'); fl.use_nodes=True; t=fl.node_tree; t.nodes.clear(); mkn=t.nodes.new; L=t.links.new
def mt(op,x,y=None,cl=False):
    n=mkn('ShaderNodeMath'); n.operation=op; n.use_clamp=cl
    for i,v in enumerate((x,y)):
        if v is None: continue
        if isinstance(v,(int,float)): n.inputs[i].default_value=v
        else: L(v,n.inputs[i])
    return n.outputs[0]
g_=mkn('ShaderNodeNewGeometry'); sx=mkn('ShaderNodeSeparateXYZ'); L(g_.outputs['Position'],sx.inputs[0])
FT_=mkn('ShaderNodeValue'); FT_.name='time'
cb=mkn('ShaderNodeCombineXYZ'); L(mt('MULTIPLY',sx.outputs[0],9.0),cb.inputs[0]); L(mt('MULTIPLY',sx.outputs[1],7.5),cb.inputs[1]); L(mt('SUBTRACT',mt('MULTIPLY',sx.outputs[2],2.6),FT_.outputs[0]),cb.inputs[2])
nf=mkn('ShaderNodeTexNoise'); nf.inputs['Scale'].default_value=1; nf.inputs['Detail'].default_value=2.5; nf.inputs['Roughness'].default_value=.45; nf.inputs['Distortion'].default_value=.6; L(cb.outputs[0],nf.inputs['Vector'])
hh=mt('DIVIDE',mt('SUBTRACT',sx.outputs[2],.61),.42)
v_=mt('SUBTRACT',nf.outputs[0],mt('MULTIPLY',hh,.62)); mv=mkn('ShaderNodeMapRange'); mv.interpolation_type='SMOOTHSTEP'; mv.inputs[1].default_value=.26; mv.inputs[2].default_value=.52; L(v_,mv.inputs[0])
cr=mkn('ShaderNodeValToRGB'); cr.color_ramp.elements[0].color=(1,.13,.015,1); cr.color_ramp.elements[1].color=(1,.52,.16,1); L(mv.outputs[0],cr.inputs[0])
em=mkn('ShaderNodeEmission'); L(cr.outputs[0],em.inputs[0]); L(mt('MULTIPLY',mt('POWER',mv.outputs[0],1.6),7),em.inputs[1])
tp=mkn('ShaderNodeBsdfTransparent'); ad=mkn('ShaderNodeAddShader'); L(em.outputs[0],ad.inputs[0]); L(tp.outputs[0],ad.inputs[1]); ou=mkn('ShaderNodeOutputMaterial'); L(ad.outputs[0],ou.inputs[0])
for x in(-4.93,-4.9,-4.87): 
    o=obj('fi',[(x,-4.5,.6),(x,-1.9,.6),(x,-1.9,1.06),(x,-4.5,1.06)],[(0,1,2,3)],fl); o.visible_shadow=False
for q in range(34): cushion(-4.9+random.uniform(-.03,.03),-4.5+q*.079,.605,.09,.09,.05,black,rz=q)
l=area(-4.7,-3.2,.8,2.6,.3,26,(1,.45,.16),(0,-math.pi/2,0))
# art on left wall above
box(-4.985,-4.95,-4.1,-2.3,1.55,2.75,black); 
box(-4.955,-4.94,-4.06,-2.34,1.59,2.71,ceram)
def disc(y,z,r,m,x):
    n=72; obj('d',[(x,y+r*math.cos(2*math.pi*i/n),z+r*math.sin(2*math.pi*i/n)) for i in range(n)],[tuple(range(n))],m)
disc(-3.45,2.2,.36,rust,-4.935); disc(-3.0,2.02,.26,pine,-4.932)
# rug
box(-3.7,1.0,-4.9,-1.2,.0,.022,rugm,.01)
# sofa facing left/fire: along x = 0.4 back, L with chaise
def seat(x0,x1,y0,y1): box(x0,x1,y0,y1,.1,.292,sofaf,.018,4); [cyl(u,v,0,.1,.02,black) for u in(x0+.1,x1-.1) for v in(y0+.1,y1-.1)]
seat(-.75,.55,-4.7,-1.5); seat(-2.4,-.7,-4.7,-3.7)
for y in(): cushion(-.2,y,.4,1.0,1.06,.24,boucle,puff=.12)

def lean(cx,cy,cz,s,m,ax,ang,rz): 
    o=cushion(cx,cy,cz,s,s,.2,m,puff=.75); o.rotation_mode='XYZ'; o.rotation_euler=(ang if ax=='x' else 0, ang if ax=='y' else 0, rz); return o
def pillow(m,x,y,z,yaw,tilt=68,roll=0,w=.5,t=.085,seed=0):
    n=44; v=[]; f=[]; S0=Vector((seed*7.3,seed*1.7,0))
    for sd in(1,-1):
        for j in range(n+1):
            for i in range(n+1):
                a,b=2*i/n-1,2*j/n-1; e=max(0,(1-abs(a)**2.6)*(1-abs(b)**2.6))
                px=a*(1-.075*(1-b*b)*abs(a)); py=b*(1-.075*(1-a*a)*abs(b))
                h=e**.5; q=noise.noise(Vector((a*2.1,b*2.1,sd))+S0)*.16+noise.noise(Vector((a*5,b*5,sd))+S0)*.05*(1.4-h)
                v.append((px*w/2,py*w/2,sd*(t*h*(1+q)+.004)))
    k=(n+1)**2
    for sd in range(2):
        for j in range(n):
            for i in range(n):
                q=(sd*k+j*(n+1)+i,sd*k+j*(n+1)+i+1,sd*k+(j+1)*(n+1)+i+1,sd*k+(j+1)*(n+1)+i); f.append(q if sd==0 else q[::-1])
    rim=[i for i in range(n+1)]+[j*(n+1)+n for j in range(1,n+1)]+[n*(n+1)+i for i in range(n-1,-1,-1)]+[j*(n+1) for j in range(n-1,0,-1)]
    for a,b in zip(rim,rim[1:]+rim[:1]): f.append((a,a+k,b+k,b))
    o=obj('pillow',v,f,m,True); o.matrix_world=Matrix.Translation((x,y,z))@Matrix.Rotation(yaw,4,'Z')@Matrix.Rotation(-math.radians(tilt),4,'Y')@Matrix.Rotation(roll,4,'Z')
    # piping along the seam
    c=bpy.data.curves.new('pip','CURVE'); c.dimensions='3D'; c.bevel_depth=.0045; sp=c.splines.new('POLY'); sp.points.add(len(rim)-1); sp.use_cyclic_u=True
    for p,r in zip(sp.points,rim): p.co=(v[r][0],v[r][1],0,1)
    c.materials.append(m); p=bpy.data.objects.new('pip',c); p.matrix_world=o.matrix_world; C.objects.link(p)
SOFT={}
for P_ in 'abcde':
    with bpy.data.libraries.load(f'{B}/soft_{P_}.blend') as (a_,b_): b_.meshes=list(a_.meshes); nm_=list(a_.meshes)
    for k_,m_ in zip(nm_,b_.meshes): SOFT[k_[:-2]]=m_
def soft(k,loc,mt_,rot=(0,0,0),sc=(1,1,1),pipe=0):
    me=SOFT[k].copy(); me.materials.clear(); me.materials.append(mt_); o=bpy.data.objects.new('soft',me); o.matrix_world=Matrix.Translation(loc)@Matrix.Rotation(rot[2],4,'Z')@Matrix.Rotation(rot[1],4,'Y')@Matrix.Rotation(rot[0],4,'X')@Matrix.Diagonal((*sc,1)); C.objects.link(o); o.modifiers.new('s','SUBSURF').render_levels=2; o.modifiers['s'].levels=0
    if k+'P' in SOFT:
        pm=SOFT[k+'P']; c=bpy.data.curves.new('pipe','CURVE'); c.dimensions='3D'; c.bevel_depth=.0042; c.bevel_resolution=2; nb={}
        for e in pm.edges: nb[e.vertices[0]]=e.vertices[1]
        for a0 in set(nb)-set(nb.values()):
            ch=[a0]
            while ch[-1] in nb: ch.append(nb[ch[-1]])
            sp=c.splines.new('POLY'); sp.points.add(len(ch)-1)
            for p_,i_ in zip(sp.points,ch): p_.co=(*pm.vertices[i_].co,1)
        c.materials.append(mt_); q=bpy.data.objects.new('pipe',c); q.matrix_world=o.matrix_world; C.objects.link(q)
    return o
for i,y in enumerate((-4.18,-3.1,-2.03)): soft(f'seat{i}',(-.22,y,.385),sofaf,rot=(0,0,math.pi*(i%2)),sc=(1,1.01,.92))
soft('chaise',(-1.57,-4.2,.385),sofaf,sc=(1,1,.92))
for i,y in enumerate((-3.62,-2.55)): soft(f'back{i}',(.19,y,.71),sofaf,rot=(math.radians(76),0,-math.pi/2+.02*(i*2-1)),sc=(1.02,1,.8))
soft('back2',(-.35,-4.52,.71),sofaf,rot=(math.radians(76),0,math.pi+.02),sc=(.92,1,.8)); soft('back3',(-1.75,-4.52,.71),sofaf,rot=(math.radians(76),0,math.pi-.03),sc=(1.05,1,.8))
def cush(k,x,y,z,yaw,m_,tilt=66,roll=0): o=soft(k,(x,y,z),m_); o.matrix_world=Matrix.Translation((x,y,z))@Matrix.Rotation(yaw,4,'Z')@Matrix.Rotation(-math.radians(tilt),4,'Y')@Matrix.Rotation(roll,4,'Z')
cush('pil0',-.10,-2.42,.70,.18,rust,62,.06); cush('pil1',-.02,-3.62,.72,-.12,pine,60,-.05); cush('pil2',-.98,-4.28,.70,-math.pi/2+.25,rust,60,.1); cush('pil4',-1.5,-4.31,.72,-math.pi/2-.1,ochre,62,-.04)
soft('armL',(.49,-3.22,.445),sofaf); soft('armS',(-1.03,-4.82,.445),sofaf)
soft('throw',(.02,-1.775,.012),knit,sc=(1,.66,1))
# coffee tables
cyl(-2.15,-2.55,.0,.3,.24,marble); cyl(-2.15,-2.55,.3,.35,.58,marble,bev=.012)
cyl(-1.45,-2.0,.0,.42,.03,black); cyl(-1.45,-2.0,.42,.445,.3,walnut,bev=.006)
box(-2.35,-2.0,-2.75,-2.5,.35,.385,pine,.003); box(-2.33,-2.03,-2.73,-2.52,.385,.412,ceram,.003,rot=.1)
lathe(-2.32,-2.3,.35,[(.0,0),(.07,.0),(.1,.06),(.09,.13),(.04,.18),(.045,.2)],ceram)
# lounge chair near glass: shell + cushion
LC=grab('mid_century_lounge_chair',['mid_century_lounge_chair'])[0]
o=bpy.data.objects.new('lc',LC); o.location=(-3.0,-.95,0); o.scale=(.92,)*3; o.rotation_euler[2]=-.5; C.objects.link(o)
# dining: table right near the glass, chairs, pendants
box(2.0,4.2,-3.0,-1.95,.72,.76,walnut,.012); box(2.5,2.62,-2.85,-2.1,0,.72,black,.01); box(3.58,3.7,-2.85,-2.1,0,.72,black,.01)
AC=grab('modern_arm_chair_01',['modern_arm_chair_01'])[0]
def putm(me,loc,sc,r): 
    o=bpy.data.objects.new('p',me); o.location=loc; o.scale=(sc,)*3; o.rotation_euler[2]=r; C.objects.link(o); return o
for x in(2.5,3.42): putm(AC,(x+.1,-1.55,0),.86,math.pi+.05*x); putm(AC,(x+.1,-3.45,0),.86,-.04*x)
for x in(2.55,3.1,3.65):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=40,ring_count=20,radius=.115,location=(x,-2.48,1.72)); o=bpy.context.object; o.data.materials.append(globe)
    for p in o.data.polygons:p.use_smooth=True
    cyl(x,-2.48,1.83,3.2,.004,black); cyl(x,-2.48,1.82,1.87,.03,brass)
    l=bpy.data.lights.new('p','POINT'); l.energy=16; l.color=WARM; l.shadow_soft_size=.12; o=bpy.data.objects.new('p',l); o.location=(x,-2.48,1.55); C.objects.link(o); o.visible_camera=False
lathe(3.1,-2.45,.76,[(0,0),(.09,0),(.13,.09),(.1,.2),(.05,.27),(.06,.3)],ceram)
# floor lamp by sofa
cyl(-3.0,-5.5,0,.03,.15,brass); cyl(-3.0,-5.5,0,1.5,.01,brass); lathe(-3.0,-5.5,1.42,[(.2,0),(.16,.3)],linen)
l=bpy.data.lights.new('p','POINT'); l.energy=22; l.color=WARM; l.shadow_soft_size=.06; o=bpy.data.objects.new('p',l); o.location=(-3.0,-5.5,1.56); C.objects.link(o)
# leaves / trees
def leaves(n,shape,size,m,name):
    v=[];f=[]
    for _ in range(n):
        while True:
            p=Vector([random.uniform(-1,1) for _ in range(3)])
            if .35<p.length<1 and noise.noise(p*2.3+Vector((name*3.1,0,0)))>-.12: break
        p=Vector((p.x*shape[0],p.y*shape[1],p.z*shape[2])); a=Vector([random.gauss(0,1) for _ in range(3)]).normalized(); b=a.orthogonal().normalized(); c=a.cross(b)
        s=size*random.uniform(.6,1.2); i=len(v); v+=[p-b*s,p+c*s*.3,p+b*s,p-c*s*.3]; f.append((i,i+1,i+2,i+3))
    me=bpy.data.meshes.new('lv'); me.from_pydata(v,[],f); me.materials.append(m); return me
def inst(me,loc,sc=1,r=0):
    o=bpy.data.objects.new('i',me); o.location=loc; o.scale=(sc,)*3 if not isinstance(sc,tuple) else sc; o.rotation_euler[2]=r; C.objects.link(o); return o
def put(ms,loc,sc=1,r=0,rx=0):
    for me in ms: o=inst(me,loc,sc,r); o.rotation_euler[0]=rx
PA=grab('pachira_aquatica_01',['pachira_aquatica_01_leaves_d','pachira_aquatica_01_bark_d'])
put(PA,(-4.15,-.95,.36),1.12,.6); lathe(-4.15,-.95,0,[(0,0),(.17,0),(.24,.22),(.25,.42),(.22,.42),(.2,.36),(0,.36)],ceram)
SH4=grab('shrub_04',['shrub_04_d_LOD0','shrub_04_c_LOD0','shrub_04_b_LOD0'])
for k in range(5): inst(SH4[k%3],(3.1+random.uniform(-.02,.02),-2.45+random.uniform(-.02,.02),.95),random.uniform(1.4,1.9),k*1.3).rotation_euler[0]=random.uniform(-.25,.25)
far=True
TS=grab('tree_small_02',['tree_small_02_LOD1'])
FT=[grab('fir_tree_01',[f'fir_tree_01_{k}']) for k in('a_LOD1','b_LOD1')]
JT=grab('jacaranda_tree',['jacaranda_tree_LOD1'])
SB=[grab('searsia_burchellii',[f'searsia_burchellii_{k}_LOD1']) for k in('large','medium')]
SL=[grab('searsia_lucida',[f'searsia_lucida_{k}_LOD0']) for k in 'cde']
def tone(m,sat,val):
    t=m.node_tree
    for n in [n for n in t.nodes if n.type=='TEX_IMAGE']:
        for l in list(n.outputs[0].links):
            if l.to_socket.name in('Base Color','Color','Diffuse','Diffuse Dead','input_cover'):
                q=l.to_socket; h=t.nodes.new('ShaderNodeHueSaturation'); h.inputs['Saturation'].default_value=sat; h.inputs['Value'].default_value=val; t.links.new(n.outputs[0],h.inputs['Color']); t.links.new(h.outputs[0],q)
trim_=mat('trim_','#e4e0d8',.35)
# ---- garden
def smooth(a,b,x): x=min(1,max(0,(x-a)/(b-a))); return x*x*(3-2*x)
def gz(x,y):
    # flat around the house, then rolling ground, then wooded hills in the distance
    d=math.hypot(max(0,abs(x)-26),max(0,y-30,-14-y)); r=math.hypot(x,y-6)
    n=noise.noise(Vector((x*.018,y*.018,3.1))); m=noise.noise(Vector((x*.0062,y*.0062,8.7)))
    return -.06+smooth(0,30,d)*(.9+1.6*n)+smooth(70,260,r)*(30+34*m)
def terrain(m):
    ax=[-420,-360,-310,-270,-235,-205,-180,-160,-142,-126,-112,-100,-90]+[-80+4*i for i in range(41)]+[90,100,112,126,142,160,180,205,235,270,310,360,420]
    AX=sorted(ax+[-9.45,9.45]); AY=sorted(ax+[-7.9,8.88]); v=[(x,y,gz(x,y)) for y in AY for x in AX]; n=len(AX)
    f=[(j*n+i,j*n+i+1,(j+1)*n+i+1,(j+1)*n+i) for j in range(len(AY)-1) for i in range(n-1)]
    # leave the pit of the house and the pool open
    f=[q for q in f if not(all(-9.5<=v[k][0]<=9.5 and -8.1<=v[k][1]<=8.9 for k in q))]
    return obj('terrain',v,f,m,True)
meadow=tmat('meadow','leafy_grass',3.1,sat=.9,gain=.4,tint='#c4d3a4',bump=1,dist=.03,shift=False)
meadow.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=0
terrain(meadow)
for i in range(16):
    for j in range(4): box(-9.4+i*1.175,-9.4+i*1.175+1.167,.0+j*1.05,.0+j*1.05+1.042,-.3,-.02,random.choice((stone,stone,stone2,stone3)),.003,1)
RC=random.Random(3)
box(-9.4,-6.56,4.2,8.9,-.4,-.05,stone2); box(6.56,9.4,4.2,8.9,-.4,-.05,stone2)
for i in range(11): box(-6.5+i*1.182,-6.5+i*1.182+1.176,8.47,8.9,-.09,-.02+RC.uniform(-.001,.001),RC.choice((stone,stone2,stone3)),.005,2)
for j in range(4):
    for x0,x1 in((-6.95,-6.47),(6.47,6.95),(-9.4,-9.2),(9.2,9.4)): box(x0,x1,4.2+j*1.175,4.2+j*1.175+1.169,-.09,-.02+RC.uniform(-.001,.001),RC.choice((stone,stone2,stone3)),.005,2)
pool=tmat('pool','long_white_tiles',1.5,sat=.15,gain=.7,tint='#a3a698',bump=.3,dist=.002,shift=False)
box(-6.5,6.5,4.2,8.5,-1.6,-1.5,pool); box(-6.6,6.6,4.15,4.21,-1.5,-.03,pool); box(-6.6,6.6,8.49,8.55,-1.5,-.03,pool); box(-6.56,-6.49,4.2,8.5,-1.5,-.03,pool); box(6.49,6.56,4.2,8.5,-1.5,-.03,pool)
water=bpy.data.materials.new('w'); water.use_nodes=True; t=water.node_tree; t.nodes.clear()
o_=t.nodes.new('ShaderNodeOutputMaterial'); mx=t.nodes.new('ShaderNodeMixShader'); tr=t.nodes.new('ShaderNodeBsdfTransparent'); tr.inputs[0].default_value=(.70,.88,.89,1); gl=t.nodes.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value=.02; fr=t.nodes.new('ShaderNodeFresnel'); fr.inputs[0].default_value=1.33
nz=t.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=1.6; nz.inputs['Detail'].default_value=2; nz.noise_dimensions='4D'; bp=t.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.12; bp.inputs['Distance'].default_value=.05; tc=t.nodes.new('ShaderNodeTexCoord')
t.links.new(tc.outputs['Object'],nz.inputs['Vector']); t.links.new(nz.outputs[0],bp.inputs['Height']); t.links.new(bp.outputs[0],gl.inputs['Normal']); t.links.new(bp.outputs[0],fr.inputs['Normal'])
t.links.new(fr.outputs[0],mx.inputs[0]); t.links.new(tr.outputs[0],mx.inputs[1]); t.links.new(gl.outputs[0],mx.inputs[2]); t.links.new(mx.outputs[0],o_.inputs[0])
obj('water',[(-6.5,4.2,-.12),(6.5,4.2,-.12),(6.5,8.5,-.12),(-6.5,8.5,-.12)],[(0,1,2,3)],water)
for y in(5.3,7.4): area(-6.46,y,-.75,.22,.22,7,(.72,.92,1),(0,-math.pi/2,0))
for x in(-5,-1.7,1.7,5): area(x,4.24,-.75,.22,.22,9,(.72,.92,1),(math.pi/2,0,0))
# loungers on terrace
for x in(-4.6,-3.4): box(x-.33,x+.33,2.5,4.0,.12,.2,walnut,.01); cushion(x,3.2,.27,.62,1.45,.14,boucle,puff=.08); [box(x+u-.02,x+u+.02,v-.02,v+.02,-.02,.13,black) for u in(-.28,.28) for v in(2.62,3.88)]
WOOD='wood'
def tree(ms,x,y,sc,sink=0,rx=0): put(ms,(x,y,gz(x,y)-sink*sc),sc,random.random()*6.28,rx)
# woodland edge: firs of mixed age, sunk so the green starts near the ground, shrubs and ferns below them
R_=random.Random(11); keep=lambda x,y: -24<x<22 and -12<y<31
def field(x0,x1,y0,y1,st,fn):
    y=y0
    while y<y1:
        x=x0
        while x<x1:
            u,v=x+R_.uniform(-.45,.45)*st,y+R_.uniform(-.45,.45)*st
            fn(u,v); x+=st
        y+=st
def dist(x,y): return math.hypot(max(0,x-22,-24-x),max(0,y-31,-12-y))
def edge(x,y):
    d=dist(x,y)
    if keep(x,y) or d>46: return
    if noise.noise(Vector((x*.06,y*.06,1.7)))>.33 and d>5: return     # glades
    q=R_.random(); big=smooth(0,16,d)
    sc=(.34+.34*big)*R_.uniform(.75,1.25)
    if q<.8: tree(FT[0],x,y,sc,5.6)
    elif q<.93: tree(FT[1],x,y,sc*1.25,3.4)
    else: tree(TS,x,y,R_.uniform(1.3,1.9),.4)
field(-74,72,-60,80,3.9,edge)
def under(x,y):
    d=dist(x,y)
    if keep(x,y) or d>7: return
    if R_.random()<.72: tree(SB[R_.randrange(2)],x,y,R_.uniform(.5,.85),.25)
    else: tree(SL[R_.randrange(3)],x,y,R_.uniform(1.2,2.0),.05)
field(-32,30,-20,39,2.3,under)
def hill(x,y):
    r=math.hypot(x,y-6)
    if dist(x,y)<46 or r>330: return
    if noise.noise(Vector((x*.012,y*.012,5.2)))>.30: return
    tree(FT[0] if R_.random()<.8 else FT[1],x,y,R_.uniform(.7,1.05),4.5)
field(-330,330,-330,330,8.5,hill)
# a few broad garden trees give the house a scale
for x,y,sc in((-15.5,-7.5,.52),(14.5,-9.5,.46),(-17,24,.5),(12.5,27.5,.55)): put(JT,(x,y,gz(x,y)-.05),sc,x)
for x,y,sc in((-13.2,-2.5,1.05),(13.6,2.0,1.0),(-14.5,12.5,1.1)): put(TS,(x,y,-.06),sc,y)
# planted beds beside the pool, soil and mixed planting
G1=grab('grass_medium_01',[f'grass_medium_01_{k}_{l}' for k,l in(('large_a','LOD2'),('large_b','LOD2'),('large_c','LOD2'),('mid_a','LOD2'),('mid_b','LOD1'),('mid_c','LOD1'),('small_a','LOD2'),('small_b','LOD2'),('tall_a','LOD0'),('tall_b','LOD0'),('tall_c','LOD0'))])
G2=grab('grass_medium_02',['grass_medium_02_e','grass_medium_02_d','grass_medium_02_c'])
soil=tmat('soil','brown_mud_leaves_01',1.6,sat=.6,gain=.3,bump=1,dist=.03)
for x0,x1 in((6.95,9.2),(-9.2,-6.95)):
    box(x0,x1,4.5,8.3,-.3,-.005,soil); xm=(x0+x1)/2
    for y,k in((5.2,0),(6.5,1),(7.6,2)): 
        for u in range(3): put(SL[(k+u)%3],(xm+(u-1)*.75+random.uniform(-.2,.2),y+random.uniform(-.4,.4),-.02),random.uniform(.55,.9),random.random()*6)
    for _ in range(420):
        x,y=random.uniform(x0+.08,x1-.08),random.uniform(4.6,8.2); inst(random.choice(G2+G1[8:]+G1[:3]),(x,y,-.02),random.uniform(1.0,1.9),random.random()*6)
if True:
    BG=grab('grass_bermuda_01',[f'grass_bermuda_01_{k}' for k in('medium_a','medium_b','medium_c','medium_d','medium_e','medium_f','seedling_a','seedling_b','seedling_c','single_a')])
    def patch(q):
        ps=[]
        for _ in range(q):
            me=random.choice(BG+G1[3:8]) if random.random()<.75 else random.choice(G1[:3]); big=me in G1; k=random.uniform(.75,1.15)*(1 if not big else .75)
            z=k*(.42 if big else .75); ps.append((me,Matrix.Translation((random.uniform(-.5,.5),random.uniform(-.5,.5),-.004))@Matrix.Rotation(random.random()*6.28,4,'Z')@Matrix.Diagonal((k,k,z,1))))
        return merge(ps,'lawn')
    LC_=B+'/lawn.blend'
    if os.path.exists(LC_):
        with bpy.data.libraries.load(LC_) as (a_,b_): b_.meshes=list(a_.meshes)
        LW=list(b_.meshes)
        for m in {m for me in LW for m in me.materials}: tone(m,.95,float(os.environ.get('LAWN','2.2')))
    else:
        LW=[patch(1300) for _ in range(2)]; bpy.data.libraries.write(LC_,set(LW),path_remap='ABSOLUTE')
    for i in range(-24,22):
        for j in range(22): inst(random.choice(LW),(i+.5,9.4+j,-.03),(1.03,1.03,random.uniform(.85,1.1)),random.randrange(4)*math.pi/2)
    for i in range(14):      # the lawn runs on beside the house
        for j in range(20):
            if 1: inst(random.choice(LW),(-9.95-i*1.02,8.4-j*1.02,-.03),(1.04,1.04,random.uniform(.85,1.1)),random.randrange(4)*math.pi/2)
    for i in range(12):
        for j in range(20): inst(random.choice(LW),(9.95+i*1.02,8.4-j*1.02,-.03),(1.04,1.04,random.uniform(.85,1.1)),random.randrange(4)*math.pi/2)
    for x,y in((-9.5,-4),(-14,-7),(3,-9),(10,-6)):
        l=bpy.data.lights.new('u','SPOT'); l.energy=150; l.color=(1,.74,.45); l.spot_size=1.3; l.spot_blend=.9; l.shadow_soft_size=.1; o=bpy.data.objects.new('u',l); o.location=(x,y,.2 if x<0 else 3.7); o.rotation_euler=(math.pi-.45,0,0); C.objects.link(o)
for x in(-7.8,7.9):
    l=bpy.data.lights.new('u','POINT'); l.energy=14; l.color=(1,.74,.45); l.shadow_soft_size=.05; o=bpy.data.objects.new('u',l); o.location=(x,6.2,.25); C.objects.link(o)
# downlights in the soffit, with a thin black ring
dl=mat('dl','#ffd9ae',.5,emit=14)
for x in(-8,-6.2,-4,-1.4,1.4,4,6.2,8):
    cyl(x,1.15,3.185,3.2,.06,black,n=40); cyl(x,1.15,3.183,3.186,.045,dl,n=40)
    l=bpy.data.lights.new('d','SPOT'); l.energy=26; l.color=WARM; l.spot_size=1.5; l.spot_blend=.8; l.shadow_soft_size=.04; o=bpy.data.objects.new('d',l); o.location=(x,1.15,3.17); C.objects.link(o)
# plinth and wall lights on the stone wing, shadow gap under the roof
box(5.03,9.23,.0,.03,-.02,.09,black); box(-9.23,-5.03,.0,.075,-.02,.05,black); box(5.03,9.2,.012,.02,3.16,3.2,black)
for x in(6.3,8.0):
    box(x-.045,x+.045,.014,.085,1.62,1.98,black,.004)
    for z,r in((1.99,math.pi),(1.61,0)):
        l=bpy.data.lights.new('s','SPOT'); l.energy=16; l.color=WARM; l.spot_size=1.35; l.spot_blend=.6; l.shadow_soft_size=.02; o=bpy.data.objects.new('s',l); o.location=(x,.07,z); o.rotation_euler=(r,0,0); C.objects.link(o)
box(-9.23,-9.105,-.26,.07,-.02,3.2,black,.003)      # corner trim closing the slatted wing
# roof edge: metal flashing, and a chimney
box(-9.46,9.46,-7.62,2.35,3.6,3.625,black,.004); box(-5.6,-4.7,-3.9,-2.5,3.6,4.5,trav,.01); box(-5.66,-4.64,-3.96,-2.44,4.5,4.56,black,.006)
jn=mat('jn','#050506',.9)
for i in range(1,8): x=-9.4+i*2.35; box(x-.002,x+.002,2.336,2.3412,3.17,3.6,jn); box(x-.002,x+.002,.06,2.3,3.1985,3.2005,jn)
lf=[mat('lf%d'%i,c,.75,noise_amt=.3,scale=30) for i,c in enumerate(('#7a5a2c','#6b4423','#8a7a3a'))]; RL=random.Random(8)
for _ in range(150):
    x,y=RL.uniform(-9,9),RL.choice((RL.uniform(.2,4.1),RL.uniform(8.5,8.9),RL.uniform(9,12.5))); z=-.012 if y<9 else .03; w_=RL.uniform(.012,.024); c_=RL.uniform(.2,.9)
    v=[(w_*math.sin(math.pi*i/6)*k*.55,(i/6-.5)*w_*2.6,w_*c_*(abs(k)*.5+((i/6-.5)*1.6)**2)) for i in range(7) for k in(-1,0,1)]
    o=obj('leaf',v,[(3*i+j,3*i+j+1,3*i+j+4,3*i+j+3) for i in range(6) for j in range(2)],RL.choice(lf),True); o.location=(x,y,z); o.rotation_euler=(RL.uniform(-.25,.25),RL.uniform(-.25,.25),RL.random()*6.28)
# the sliding leaf that stands open, parked behind its neighbour, with a handle
for x in(2.45,4.9): box(x-.035,x+.035,-.15,-.09,.04,3.16,black,.003)
box(2.45,4.9,-.15,-.09,.04,.11,black); box(2.45,4.9,-.15,-.09,3.09,3.16,black); obj('g',[(2.48,-.12,.1),(4.87,-.12,.1),(4.87,-.12,3.1),(2.48,-.12,3.1)],[(0,1,2,3)],glass)
box(2.425,2.445,-.08,-.055,.95,1.35,black,.004)
# terrace: planters, side table with a lantern
WL=grab('wooden_lantern_01',['wooden_lantern_01','wooden_lantern_01_handle'])
for x,y,sc in((-6.1,.75,1.0),(-6.75,1.25,.7)):
    lathe(x,y,-.02,[(0,0),(.2*sc,0),(.29*sc,.5*sc),(.27*sc,.5*sc),(.25*sc,.42*sc),(0,.42*sc)],black); put([SL[0][0]] if sc>.9 else [SL[1][0]],(x,y,.36*sc),.55*sc,x)
cyl(-4.0,3.0,-.02,.38,.02,black); cyl(-4.0,3.0,.38,.4,.2,marble,bev=.004)
put(WL,(-6.0,2.9,-.02),1.0,.4)
# ---- back wall of the living room: walnut shelf, lit from behind, with books and ceramics
X0,X1,Y0=-1.7,2.5,-7.29; D=.36
for i in range(5): xx=X0+(X1-X0)*i/4; box(xx-.014,xx+.014,Y0,Y0+D,.5,2.72,walnut,.002)
for z in(.5,1.05,1.6,2.15,2.72): box(X0-.014,X1+.014,Y0,Y0+D+.002,z-.014,z+.014,walnut,.002)
box(X0-.014,X1+.014,Y0,Y0+.012,.5,2.72,walnut)
for i in range(4): xx=X0+(X1-X0)*i/4; box(xx+.003,xx+(X1-X0)/4-.003,Y0,Y0+D+.02,.09,.484,walnut,.003)
box(X0,X1,Y0,Y0+D-.05,0,.09,black)
for z in(1.05,1.6,2.15,2.72): box(X0,X1,Y0+D-.012,Y0+D,z-.04,z-.012,walnut,.002); area((X0+X1)/2,Y0+D-.03,z-.03,X1-X0-.1,.02,8,WARM,(-.5,0,0))
BK=grab('decorative_book_set_01',['book_hardcover_01_cover%d'%k for k in(87,85,83,80,79,75,69,68,66,65,62,54,51,49)]+['catalogue_hardcover_01_cover%d'%k for k in(60,55,44)]+['book_softcover_01_cover%d'%k for k in(88,78,70,64,59,45)]); RB=random.Random(5)
for m in {m for me in BK for m in me.materials if m}: tone(m,.38,.85)
VS=[grab(f,n)[0] for f,n in(('ceramic_vase_01',['ceramic_vase_01']),('ceramic_vase_02',['ceramic_vase_02']),('ceramic_vase_03',['ceramic_vase_03']),('ceramic_vase_04',['ceramic_vase_04']),('brass_vase_03',['brass_vase_03']),('wooden_bowl_01',['wooden_bowl_01']))]
def row(x,z,n,flat=False):
    for _ in range(n):
        me=RB.choice(BK); w=max(v.co.x for v in me.vertices)*2+.002
        if flat: o=inst(me,(x+.12,Y0+.2,z+w/2)); o.rotation_euler=(math.pi/2,math.pi/2,0); o.rotation_euler=(0,math.pi/2,0); z+=w; continue
        o=inst(me,(x+w/2,Y0+.2,z)); o.rotation_euler=(0,0,math.pi); x+=w
        
cw=(X1-X0)/4; Z=[.514,1.064,1.614,2.164]
PLAN={(0,0):('b',9),(0,1):('v',0),(0,2):('b',13),(0,3):('v',1),(1,0):('v',2),(1,1):('b',15),(1,2):('v',3),(1,3):('b',8),(2,0):('b',14),(2,1):('v',4),(2,2):('b',7),(2,3):('v',5),(3,0):('v',1),(3,1):('b',10),(3,2):('v',0),(3,3):('b',12)}
for (i,j),(k,n) in PLAN.items():
    x=X0+cw*i+.05; z=Z[j]
    if k=='b':
        row(x+(.0 if (i+j)%2 else .3),z,n)
        if n<9: v=VS[(i+j)%len(VS)]; h=max(q.co.z for q in v.vertices); inst(v,(x+.78,Y0+.2,z),.2/h)
    else:
        v=VS[n%len(VS)]; h=max(q.co.z for q in v.vertices); w=max(q.co.x for q in v.vertices); inst(v,(x+cw*.42,Y0+.19,z),min(.36/h,.2/w))
# skirting
sk=mat('sk','#d6ccbd',.5); box(-5,X0-.02,-7.3,-7.285,0,.09,sk,.002); box(X1+.02,5,-7.3,-7.285,0,.09,sk,.002)
LIFE=[('tea_set_01',['tea_set_01_saucer_circular_04'],(-1.52,-2.06,.445),.4,1),('tea_set_01',['tea_set_01_cup_small_01'],(-1.52,-2.06,.451),2.3,.95),
 ('round_spectacles',['round_spectacles'],(-2.17,-2.62,.413),.7,.95),('wicker_basket_01',['wicker_basket_01'],(-4.35,-5.45,0),.25,1.5),('brass_candleholders',['brass_candleholder_02'],(-4.86,-1.72,.42),1.5,.9)]
for f_,n_,loc_,r_,s_ in LIFE:
    for me in grab(f_,n_): putm(me,loc_,s_,r_)
wire=bpy.data.curves.new('w','CURVE'); wire.dimensions='3D'; wire.bevel_depth=.003; sp=wire.splines.new('NURBS'); pts=[(-3.0,-5.62,.012),(-3.1,-6.0,.004),(-3.45,-6.3,.004),(-3.3,-6.8,.004),(-3.52,-7.2,.004),(-3.56,-7.285,.1),(-3.56,-7.29,.3)]; sp.points.add(len(pts)-1)
for p_,q_ in zip(sp.points,pts): p_.co=(*q_,1)
sp.use_endpoint_u=True; wire.materials.append(black); C.objects.link(bpy.data.objects.new('w',wire)); box(-3.6,-3.52,-7.3,-7.288,.26,.34,trim_,.002)
# lights inside
for x in(-3.2,0,3.2): area(x,-3.6,3.12,1.6,4.6,float(os.environ.get('FILL','9')),(1,.80,.6))
trim=mat('trim','#e9e6e0',.45); lens=mat('lens','#ffdcb4',.4,emit=22)
for x in(-3.4,-1.2,1.2,3.4):
    for y in(-1.3,-3.6,-6.72):
        lathe(x,y,3.2,[(.034,.0),(.034,-.001),(.05,-.004),(.052,-.001)],trim,32); cyl(x,y,3.196,3.1985,.033,lens,n=32)
        l=bpy.data.lights.new('dl','SPOT'); l.energy=float(os.environ.get('DL','55')); l.color=(1,.74,.48); l.spot_size=1.25; l.spot_blend=.85; l.shadow_soft_size=.03; o=bpy.data.objects.new('dl',l); o.location=(x,y,3.185); C.objects.link(o)
box(-4.86,-4.835,-7.3,-.1,3.05,3.2,ceil,.002); box(-4.98,-4.95,-7.2,-.1,3.17,3.18,slot); area(-4.91,-3.6,3.16,.05,7,34,WARM)
for x in(-7.4,7.2): area(x,1.0,3.1,2,.5,26,WARM)
# world: blue hour
if False:
    with bpy.data.libraries.load(B+'/lawn.blend') as (a_,b_): b_.meshes=list(a_.meshes)
    for i in range(-20,18):
        for j in range(12): inst(random.choice(b_.meshes),(i+.5,9.4+j,-.03),(1.03,1.03,random.uniform(.85,1.1)),random.randrange(4)*math.pi/2)
HZ=lin('#8f9db4')
def haze(m,D=260.):
    if not m or not m.use_nodes: return
    t=m.node_tree; b=next((n for n in t.nodes if n.type=='BSDF_PRINCIPLED'),None)
    if not b: print('no principled',m.name); return
    N=t.nodes.new; L=t.links.new; cd=N('ShaderNodeCameraData')
    def M(op,a,c):
        n=N('ShaderNodeMath'); n.operation=op
        for i,v in enumerate((a,c)):
            if isinstance(v,(int,float)): n.inputs[i].default_value=v
            else: L(v,n.inputs[i])
        return n.outputs[0]
    k=M('SUBTRACT',1.0,M('POWER',2.718,M('MULTIPLY',M('MAXIMUM',M('SUBTRACT',cd.outputs['View Distance'],25.),0.),-1/D)))
    bc=b.inputs['Base Color']; x=N('ShaderNodeMix'); x.data_type='RGBA'; L(k,x.inputs[0]); x.inputs[7].default_value=(0,0,0,1)
    if bc.is_linked: L(bc.links[0].from_socket,x.inputs[6])
    else: x.inputs[6].default_value=bc.default_value
    L(x.outputs[2],bc); b.inputs['Emission Color'].default_value=HZ; L(M('MULTIPLY',k,float(os.environ.get('HAZE','.32'))),b.inputs['Emission Strength'])
for m in {m for ms in(FT[0],FT[1],TS,JT) for me in ms for m in me.materials}|{meadow}: haze(m)
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; t=w.node_tree; bg=t.nodes['Background']; tc=t.nodes.new('ShaderNodeTexCoord'); mp=t.nodes.new('ShaderNodeMapping'); ev=t.nodes.new('ShaderNodeTexEnvironment')
ev.image=bpy.data.images.load(B+'/hdr/sky.hdr'); mp.inputs['Rotation'].default_value[2]=math.radians(float(os.environ.get('SKYROT','0')))
hs=t.nodes.new('ShaderNodeHueSaturation'); hs.inputs['Saturation'].default_value=.85
t.links.new(tc.outputs['Generated'],mp.inputs[0]); t.links.new(mp.outputs[0],ev.inputs[0]); t.links.new(ev.outputs[0],hs.inputs['Color']); t.links.new(hs.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=float(os.environ.get('SKY','.5'))
# cameras
def ease(t): return t*t*(3-2*t)*.35+t*.65
cam=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cam); C.objects.link(co); S.camera=co; cam.sensor_width=36
PATH={'in':((3.3,-6.75,1.42),(-.9,-1.0,1.05),(1.55,-4.35,1.36),(-1.5,.6,1.08),21),
      'out':((6.9,13.6,1.75),(-.3,0,1.25),(5.3,12.2,1.68),(-.5,0,1.3),27)}
a,at,b,bt,lens=PATH.get(cam_name,PATH['out']); cam.lens=lens; cam.dof.use_dof=True; cam.dof.focus_distance=12.5 if cam_name=='out' else 4.2; cam.dof.aperture_fstop=4 if cam_name=='out' else 5.6
# time, position, look-at angle in degrees (0 = +x, 90 = garden), lens, sensor shift
KEYS=((0,(6.9,13.6,1.75),-117.9,27,-.065),(.17,(5.6,10.4,1.68),-116,26,-.06),(.34,(3.6,6.2,1.6),-111,25,-.05),(.50,(1.75,2.0,1.52),-104,23.5,-.035),
      (.60,(1.28,-.3,1.47),-112,22,-.025),(.72,(1.28,-2.6,1.43),-143,21,-.015),(.84,(1.7,-4.9,1.41),-187,21,-.012),(1,(2.7,-6.3,1.41),-231,21,-.012))
def spline(u):
    # monotone cubic (PCHIP) through the keys: no overshoot, so the camera never drifts into furniture
    T=[k[0] for k in KEYS]; V=[list(k[1])+[k[2],k[3],k[4]] for k in KEYS]; n=len(T); i=min(n-2,max(0,sum(t<=u for t in T)-1)); out=[]
    for d in range(6):
        y=[v[d] for v in V]; h=[T[j+1]-T[j] for j in range(n-1)]; m=[(y[j+1]-y[j])/h[j] for j in range(n-1)]; g=[m[0]]
        for j in range(1,n-1):
            if m[j-1]*m[j]<=0: g.append(0)
            else: w1,w2=2*h[j]+h[j-1],h[j]+2*h[j-1]; g.append((w1+w2)/(w1/m[j-1]+w2/m[j]))
        g.append(m[-1]); q=(u-T[i])/h[i]; q2=q*q; q3=q2*q
        out.append(y[i]*(2*q3-3*q2+1)+h[i]*g[i]*(q3-2*q2+q)+y[i+1]*(3*q2-2*q3)+h[i]*g[i+1]*(q3-q2))
    return out
def setcam(f):
    if cam_name=='walk':
        x,y,z,an,ln,sh=spline(f/(N-1)); co.location=(x,y,z); an=math.radians(an); co.rotation_euler=Vector((math.cos(an),math.sin(an),0)).to_track_quat('-Z','Y').to_euler(); cam.lens=ln; cam.shift_y=sh
        k=min(1,max(0,(2.6-y)/4.6)); S.view_settings.exposure=.95-.6*k*k*(3-2*k)
        cam.dof.focus_distance=max(3.2,min(12.5,y+5)); cam.dof.aperture_fstop=5.6
        nz.inputs['W'].default_value=f*float(os.environ.get('WAVE','.02')); fl.node_tree.nodes['time'].outputs[0].default_value=f*float(os.environ.get('FIRE','.05')); return
    s=ease(f/(N-1)); p=Vector(a).lerp(Vector(b),s); q=Vector(at).lerp(Vector(bt),s); q.z=p.z+(q.z-p.z)*.0  # keep verticals straight
    co.location=p; co.rotation_euler=(q-p).to_track_quat('-Z','Y').to_euler(); cam.shift_y=-.012 if cam_name=='in' else -.065
    nz.inputs['W'].default_value=f*float(os.environ.get('WAVE','.02')); fl.node_tree.nodes['time'].outputs[0].default_value=f*float(os.environ.get('FIRE','.05'))
if os.environ.get('CAM'):
    q_=eval(os.environ['CAM']); N=2; KEYS=((0,)+q_,(1,)+q_)
print('UNIQUE TRIS',round(sum(sum(len(p.vertices)-2 for p in m.polygons) if len(m.polygons)<5000 else len(m.loops)-2*len(m.polygons) for m in {o.data for o in S.objects if o.type=='MESH'})/1e6,2),'M',flush=True)
S.render.engine='CYCLES'; c=S.cycles; c.device='CPU'
if os.environ.get('GPU'):
    pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='METAL'; pr.get_devices()
    for dv in pr.devices: dv.use=dv.type=='METAL'
    c.device='GPU'
c.seed=1; c.samples=SPP; c.use_adaptive_sampling=True; c.adaptive_threshold=.015; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.denoising_prefilter='ACCURATE'; c.adaptive_min_samples=32
c.max_bounces=10; c.diffuse_bounces=5; c.glossy_bounces=5; c.transmission_bounces=8; c.transparent_max_bounces=48; c.sample_clamp_indirect=8; c.caustics_reflective=False; c.caustics_refractive=False
S.render.use_persistent_data=os.environ.get('PERSIST','1')=='1'; S.render.resolution_x=W; S.render.resolution_y=H; S.view_settings.view_transform='AgX'; S.view_settings.look='AgX - Medium High Contrast' if os.environ.get('HC') else 'AgX - Base Contrast'; S.view_settings.exposure=.35 if cam_name=='in' else .95
cam.dof.aperture_blades=7; S.view_settings.use_white_balance=True; S.view_settings.white_balance_temperature=float(os.environ.get('WB','5300')); S.view_settings.white_balance_tint=2
S.render.image_settings.file_format='PNG'; S.render.image_settings.color_depth='16'
os.makedirs('out',exist_ok=True)
if os.environ.get('SAVE'):
    for f in range(N):
        setcam(f)
        co.keyframe_insert('location',frame=f); co.keyframe_insert('rotation_euler',frame=f)
        for p_ in('lens','shift_y'): cam.keyframe_insert(p_,frame=f)
        cam.dof.keyframe_insert('focus_distance',frame=f); S.view_settings.keyframe_insert('exposure',frame=f) if False else None
    S.frame_start=0; S.frame_end=N-1; S['expo']=[(.95-.6*(lambda k:k*k*(3-2*k))(min(1,max(0,(2.6-spline(f/(N-1))[1])/4.6)))) for f in range(N)]
    S.frame_set(f0); bpy.ops.wm.save_as_mainfile(filepath=os.environ['SAVE'],compress=False); sys.exit()
for f in range(f0,f1,STEP):
    p=f'out/{os.environ.get("TAG","n")}-{cam_name}-{W}-{f:03d}.png'
    if os.path.exists(p) and len(argv)>7: continue
    setcam(f); S.render.filepath=os.path.abspath(p); bpy.ops.render.render(write_still=True)
