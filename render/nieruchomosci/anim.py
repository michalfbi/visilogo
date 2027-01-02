# anim.py scene.blend prefix width spp first last step "tweaks" : renders frames one after another, skips the ones already there. GPU=1 for Metal
import bpy,sys,os,time
a=sys.argv; a=a[a.index('--')+1:] if '--' in a else a[1:]
bpy.ops.wm.open_mainfile(filepath=os.path.abspath(a[0])); S=bpy.context.scene; D=bpy.data; c=S.cycles; V=S.view_settings
W=int(a[2]); S.render.resolution_x=W; S.render.resolution_y=W*9//16; c.samples=int(a[3]); c.seed=1; S.render.use_persistent_data=True
if os.environ.get('GPU'):
    pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='METAL'; pr.get_devices()
    for dv in pr.devices: dv.use=dv.type=='METAL'
    c.device='GPU'
if len(a)>7: exec(a[7])
for f in range(int(a[4]),int(a[5])+1,int(a[6])):
    p=os.path.abspath(f'{a[1]}{f:04d}.png')
    if os.path.exists(p): continue
    t=time.time(); S.frame_set(f); V.exposure=S['expo'][f]; S.render.filepath=p[:-4]+'.part.png'; bpy.ops.render.render(write_still=True); os.replace(S.render.filepath,p); print('FRAME',f,round(time.time()-t,1),'s',flush=True)
