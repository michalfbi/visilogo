# soft goods sewn and settled with Blender's cloth solver, saved once to soft.blend
import bpy,bmesh,math,random,sys
from mathutils import Vector,Matrix,noise
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene; C=S.collection
def mk(name,v,f):
    me=bpy.data.meshes.new(name); me.from_pydata(v,[],f); me.update(); o=bpy.data.objects.new(name,me); C.objects.link(o); return o
def sim(o,frames,press=0,mass=.3,tens=15,bend=.5,shrink=0,grav=0,quality=8,coll=False,damp=5,pin=None,selfc=False,foam=0):
    m=o.modifiers.new('c','CLOTH'); s=m.settings; s.quality=quality; s.mass=mass; s.tension_stiffness=s.compression_stiffness=tens; s.shear_stiffness=tens*.5; s.bending_stiffness=bend
    s.tension_damping=s.compression_damping=s.shear_damping=damp; s.bending_damping=.5; s.air_damping=2
    if press: s.use_pressure=True; s.uniform_pressure_force=press
    s.shrink_min=shrink; s.effector_weights.gravity=grav
    if foam: s.use_internal_springs=True; s.internal_spring_max_length=0; s.internal_spring_max_diversion=.5; s.internal_tension_stiffness=s.internal_compression_stiffness=foam; s.internal_tension_stiffness_max=s.internal_compression_stiffness_max=foam
    m.collision_settings.use_collision=coll; m.collision_settings.distance_min=.006
    m.collision_settings.use_self_collision=selfc; m.collision_settings.self_distance_min=.005
    if pin: g=o.vertex_groups.new(name='p'); g.add(pin,1,'REPLACE'); s.vertex_group_mass='p'
    m.point_cache.frame_end=frames; S.frame_end=frames
    for f in range(1,frames+1): S.frame_set(f)
    dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); nm=o.name; bpy.data.objects.remove(o); me.name=nm+'_m'
    for p in me.polygons: p.use_smooth=True
    xs=[v.co for v in me.vertices]; print(nm,len(xs),[round(max(c[i] for c in xs)-min(c[i] for c in xs),3) for i in range(3)],flush=True); return me
def pillow(name,w,seed,n=70,press=4.5,shrink=.0):
    random.seed(seed); v=[];f=[];k=(n+1)**2
    for sd in(1,-1):
        for j in range(n+1):
            for i in range(n+1):
                a,b=2*i/n-1,2*j/n-1; e=(1-a*a)*(1-b*b); q=noise.noise(Vector((a*2,b*2,seed*3.1+sd)))
                v.append((a*w/2+.004*noise.noise(Vector((b*3,seed,1))),b*w/2+.004*noise.noise(Vector((a*3,seed,7))),sd*(.03*e*(1+.8*q))))
    for sd in range(2):
        for j in range(n):
            for i in range(n):
                q=(sd*k+j*(n+1)+i,sd*k+j*(n+1)+i+1,sd*k+(j+1)*(n+1)+i+1,sd*k+(j+1)*(n+1)+i); f.append(q if sd==0 else q[::-1])
    o=mk(name,v,f); bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=.0005); bm.to_mesh(o.data); bm.free()
    return sim(o,45,press=press,mass=.25,tens=22,bend=.12,shrink=shrink,quality=10)
def boxc(name,w,d,h,seed,st=.022,press=.17,bend=.6,foam=0,shr=-.02):
    # box cushion: the panels are cut a little larger than the seams, so they crease beside the piping
    nx,ny,nz=[max(2,round(q/st)) for q in(w,d,h)]; bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1)
    for v in bm.verts: v.co=Vector((v.co.x*w,v.co.y*d,v.co.z*h))
    for ax,n in((0,nx),(1,ny),(2,nz)):
        L=(w,d,h)[ax]
        for i in range(1,n):
            no=Vector((0,0,0)); no[ax]=1; p=Vector((0,0,0)); p[ax]=-L/2+L*i/n
            bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=p,plane_no=no)
    bm.verts.ensure_lookup_table(); bm.verts.index_update(); H=(w/2,d/2,h/2); E=[]
    for ax in range(3):
        o1,o2=[a for a in range(3) if a!=ax]
        for s1 in(-1,1):
            for s2 in(-1,1): E.append([v.index for v in sorted((v for v in bm.verts if abs(v.co[o1]-s1*H[o1])<1e-4 and abs(v.co[o2]-s2*H[o2])<1e-4),key=lambda v:v.co[ax])])
    for v in bm.verts: v.co+=v.co.normalized()*.006*noise.noise(v.co*4+Vector((seed*5,0,0)))
    me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o=bpy.data.objects.new(name,me); C.objects.link(o)
    r=sim(o,40,press=press,mass=.5,tens=30,bend=bend,shrink=shr,quality=8,foam=foam); q=[]; ed=[]
    for ch in E:
        k=len(q); q+=[r.vertices[i].co.copy() for i in ch]; ed+=[(k+i,k+i+1) for i in range(len(ch)-1)]
    pm=bpy.data.meshes.new(name+'P_m'); pm.from_pydata(q,ed,[]); PIPES.append(pm); return r
def throw(name):
    # blanket dropped over the long back rest and down onto the seat
    def col(x0,x1,y0,y1,z0,z1):
        bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1)
        for v in bm.verts: v.co=Vector(((x0+x1)/2+v.co.x*(x1-x0),(y0+y1)/2+v.co.y*(y1-y0),(z0+z1)/2+v.co.z*(z1-z0)))
        bmesh.ops.bevel(bm,geom=bm.edges[:],offset=.06,segments=4,affect='EDGES'); me=bpy.data.meshes.new('k'); bm.to_mesh(me); bm.free(); o=bpy.data.objects.new('k',me); C.objects.link(o); o.modifiers.new('c','COLLISION'); o.collision.thickness_outer=.008; o.collision.cloth_friction=60; return o
    ks=[col(.32,.62,-2,2,.1,.80),col(-1.2,.36,-2,2,.05,.50)]
    nx,ny=110,56; W,D=1.55,.78; v=[];f=[]
    for j in range(ny+1):
        for i in range(nx+1):
            a,b=i/nx,j/ny; x=.98-W*a; v.append((x+.10*(b-.5),(b-.5)*D*(.86+.14*math.cos(a*3))+.03*math.sin(a*5),.90+.018*math.sin(b*D*42+3*noise.noise(Vector((a*2,b*2,0))))+.02*noise.noise(Vector((a*5,b*5,3)))))
    for j in range(ny):
        for i in range(nx): f.append((j*(nx+1)+i,j*(nx+1)+i+1,(j+1)*(nx+1)+i+1,(j+1)*(nx+1)+i))
    o=mk(name,v,f); me=sim(o,75,mass=.35,tens=12,bend=.25,grav=1,coll=True,quality=9,damp=8,selfc=True)
    for k in ks: bpy.data.objects.remove(k)
    return me
PIPES=[]; P=sys.argv[1]
def drape(name):
    bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1)
    for v in bm.verts: v.co=Vector((v.co.x*1.3,v.co.y*.28,.30+v.co.z*.6))
    bmesh.ops.bevel(bm,geom=bm.edges[:],offset=.05,segments=4,affect='EDGES'); me=bpy.data.meshes.new('k'); bm.to_mesh(me); bm.free(); o=bpy.data.objects.new('k',me); C.objects.link(o); o.modifiers.new('c','COLLISION'); o.collision.thickness_outer=.006; o.collision.cloth_friction=60
    fl=mk('fl',[(-2,-2,-.2),(2,-2,-.2),(2,2,-.2),(-2,2,-.2)],[(0,1,2,3)])
    nx,ny=56,92; W,L=.52,1.02; v=[];f=[]
    for j in range(ny+1):
        for i in range(nx+1):
            a,b=i/nx-.5,j/ny; y=-.62+L*b; v.append((a*W*(1-.10*math.cos(b*4))+.03*(b-.5)+.012*math.sin(b*7),y,.64+.022*math.sin(a*W*38+2*noise.noise(Vector((a*3,b*2,0))))+.012*noise.noise(Vector((a*6,b*6,3)))))
    for j in range(ny):
        for i in range(nx): f.append((j*(nx+1)+i,j*(nx+1)+i+1,(j+1)*(nx+1)+i+1,(j+1)*(nx+1)+i))
    return sim(mk(name,v,f),70,mass=.4,tens=14,bend=.35,grav=1,coll=True,quality=9,damp=8,selfc=True)
if P=='f': out=[boxc('farm',1.02,.28,.54,41,st=.03,press=.10,bend=.7,shr=-.006),boxc('fback',.24,2.3,.60,42,st=.03,press=.08,bend=.8,shr=-.004)]
if P=='g': out=[boxc('fseat0',.82,.70,.19,51,press=.24,bend=.4),boxc('fseat1',.82,.70,.19,52,press=.26,bend=.4),boxc('fch',1.5,.96,.19,53,press=.2,bend=.4)]
if P=='h': out=[boxc(f'fb{i}',.76,.50,.19,61+i,press=1.1,bend=.25,shr=-.03) for i in range(3)]+[pillow('fpil',.52,7,press=2.8)]
if P=='i': out=[drape('waf')]
bpy.data.libraries.write(f'soft_{P}.blend',set(out+PIPES))
