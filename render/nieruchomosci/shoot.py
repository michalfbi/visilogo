import bpy,sys,os
# shoot.py scene.blend out.png width spp "python tweaks" [x0,x1,y0,y1]
a=sys.argv; bpy.ops.wm.open_mainfile(filepath=a[1]); S=bpy.context.scene; D=bpy.data
F=int(os.environ.get('F','0')); S.frame_set(F); S.view_settings.exposure=S['expo'][F]
V=S.view_settings
exec(a[5] if len(a)>5 else '')
W=int(a[3]); S.render.resolution_x=W; S.render.resolution_y=W*9//16; S.cycles.samples=int(a[4]); S.render.filepath=os.path.abspath(a[2])
if len(a)>6: S.render.use_border=True; S.render.use_crop_to_border=True; r=S.render; r.border_min_x,r.border_max_x,r.border_min_y,r.border_max_y=map(float,a[6].split(','))
bpy.ops.render.render(write_still=True)
