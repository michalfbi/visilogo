# the show flat cut open and seen from above its television wall: still for the page + the camera route in picture coordinates
import bpy,sys,os,math,json
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view as w2c
W,SPP,out=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]; EL,DIST,LENS=[float(x) for x in (sys.argv[4] if len(sys.argv)>4 else '50,20,55').split(',')]
bpy.ops.wm.open_mainfile(filepath='/tmp/flat.blend'); S=bpy.context.scene; D=bpy.data; H=1.55
route=[]
for f in range(0,300,10)[:]: S.frame_set(f); route.append(S.camera.location.copy())
S.frame_set(299); route.append(S.camera.location.copy()); S.frame_set(0)
bpy.context.view_layer.update()
def rm(o): D.objects.remove(o,do_unlink=True)
for k_,o in enumerate(list(S.objects)):
    eps=(k_*37%50)*.0004
    if o.type=='LIGHT' : rm(o); continue
    if o.type not in('MESH','CURVE'): continue
    n=o.name.split('.')[0]; bb=[o.matrix_world@Vector(c) for c in o.bound_box]; z0=min(v.z for v in bb); z1=max(v.z for v in bb); y0=min(v.y for v in bb); y1=max(v.y for v in bb); x0=min(v.x for v in bb); x1=max(v.x for v in bb)
    if n=='floor' or (x0>1.95 and .75<z0<1.3 and 2.9<y0 and y1<4.4): rm(o); continue
    if n in('tr','view') or z0>1.5 or y1<-.55 or (x1<-2.45 and (z1>1.2 or y0>9)) or x0>2.32 or y0>8.95: rm(o); continue
    if o.type!='MESH': continue
    lim=H if x0<1.9 else .72
    if z1>lim or y0<-.55 or x1>2.32 or y1>8.98:
        if o.data.users>1: o.data=o.data.copy()
        if n!='dr': o.modifiers.clear()
        M=o.matrix_world.copy(); I=M.inverted()
        for v in o.data.vertices:
            p=M@v.co; p.z=min(p.z,lim+eps); p.y=max(-.5-eps,min(p.y,8.98+eps)); p.x=min(p.x,2.3+eps); v.co=I@p
ob=S.objects
me=D.meshes.new('gr'); me.from_pydata([(-40,-40,-.32),(40,-40,-.32),(40,50,-.32),(-40,50,-.32)],[],[(0,1,2,3)]); g=D.objects.new('gr',me); S.collection.objects.link(g); g.is_shadow_catcher=True
me=D.meshes.new('slab'); v=[(x,y,z) for z in(-.3,-.022) for x,y in((-4.25,-.5),(2.3,-.5),(2.3,8.98),(-4.25,8.98))]; me.from_pydata(v,[],[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]); s=D.objects.new('slab',me); S.collection.objects.link(s); m=D.materials.new('sl'); m.use_nodes=True; m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.62,.62,.6,1); me.materials.append(m)
S.world.node_tree.nodes['Background'].inputs[0].default_value=(.95,.97,1,1); S.world.node_tree.nodes['Background'].inputs[1].default_value=.75
l=D.lights.new('sun','SUN'); l.energy=2.6; l.angle=math.radians(5); l.color=(1,.965,.92); o=D.objects.new('sun',l); o.rotation_euler=Vector((.62,.42,-1)).to_track_quat('-Z','Y').to_euler(); S.collection.objects.link(o)
c=D.cameras.new('cut'); co=D.objects.new('cut',c); S.collection.objects.link(co); S.camera=co; c.lens=LENS; c.sensor_width=36; e=math.radians(EL); t=Vector((-.72,4.28,.2)); co.location=t+Vector((math.cos(e)*.985,-math.cos(e)*.07,math.sin(e)))*DIST; co.rotation_euler=(t-co.location).to_track_quat('-Z','Y').to_euler()
S.render.film_transparent=True; S.render.resolution_x=W; S.render.resolution_y=W*9//16; S.cycles.samples=SPP; S.cycles.adaptive_threshold=.03; S.view_settings.exposure=0; S.render.image_settings.color_mode='RGBA'; S.render.image_settings.color_depth='8'; S.render.filepath=os.path.abspath(out)
bpy.context.view_layer.update(); q=lambda p:[round(w2c(S,co,Vector(p)).x*1600,1),round((1-w2c(S,co,Vector(p)).y)*900,1)]
json.dump({'route':[q((p.x,p.y,.02)) for p in route],'eye':[q(p) for p in route],'salon':q((-.9,3.6,.9)),'jadalnia':q((-.13,6.55,.8)),'kuchnia':q((.1,8.5,1.2)),'balkon':q((-3.1,3,.0))},open(out[:-4]+'.json','w'))
bpy.ops.render.render(write_still=True)
