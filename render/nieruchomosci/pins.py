# positions for the page: camera route and field of view on the cut-open flat
import bpy,json,math
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view as w2c
bpy.ops.wm.open_mainfile(filepath='/tmp/flat.blend'); S=bpy.context.scene; S.render.resolution_x=2880; S.render.resolution_y=1620
F=list(range(0,300,10))+[299]; cam=[]
for f in F:
    S.frame_set(f); c=S.camera; d=c.matrix_world.to_quaternion()@Vector((0,0,-1)); cam.append((c.location.copy(),math.atan2(d.y,d.x)))
print('FOV',math.degrees(S.camera.data.angle))
c=bpy.data.cameras.new('cut'); co=bpy.data.objects.new('cut',c); S.collection.objects.link(co); c.lens=59; c.sensor_width=36; e=math.radians(48); t=Vector((-.72,4.28,.2)); co.location=t+Vector((math.cos(e)*.985,-math.cos(e)*.07,math.sin(e)))*20; co.rotation_euler=(t-co.location).to_track_quat('-Z','Y').to_euler(); bpy.context.view_layer.update()
q=lambda x,y,z=.02:[round(w2c(S,co,Vector((x,y,z))).x*1600),round((1-w2c(S,co,Vector((x,y,z))).y)*900)]
fan=lambda p,a:[q(p.x,p.y)]+[q(p.x+2.1*math.cos(a+k*.14),p.y+2.1*math.sin(a+k*.14)) for k in range(-4,5)]
json.dump({'route':[q(p.x,p.y) for p,a in cam],'fan':[sum(fan(p,a),[]) for p,a in cam]},open('out/pins.json','w'),separators=(',',':'))
