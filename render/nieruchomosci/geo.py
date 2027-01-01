# how far every pixel is, at any point of the glide, between rendered frames too. usage: geo.py out_dir width pos pos ... (pos = frame, may be 120.37)
import bpy,sys,os,json
from mathutils import Matrix
out,W=sys.argv[1],int(sys.argv[2]); pos=[float(x) for x in (open(sys.argv[3][1:]).read().split() if sys.argv[3][0]=='@' else sys.argv[3:])]; os.makedirs(out,exist_ok=True)
bpy.ops.wm.open_mainfile(filepath='/tmp/flat.blend'); S=bpy.context.scene; D=bpy.data; c=S.camera
M=[]
for f in range(300): S.frame_set(f); M.append(c.matrix_world.copy())
for o in list(S.objects):
    if o.type=='LIGHT' or o.name.split('.')[0] in('g','rg'): D.objects.remove(o,do_unlink=True)
m=D.materials.new('z'); m.use_nodes=True; t=m.node_tree; t.nodes.clear(); e=t.nodes.new('ShaderNodeEmission'); k=t.nodes.new('ShaderNodeCameraData'); u=t.nodes.new('ShaderNodeOutputMaterial'); t.links.new(k.outputs['View Z Depth'],e.inputs['Color']); t.links.new(e.outputs[0],u.inputs[0])
S.view_layers[0].material_override=m
n=S.world.node_tree.nodes['Background']; [S.world.node_tree.links.remove(l) for i in n.inputs for l in list(i.links)]; n.inputs[0].default_value=(1,1,1,1); n.inputs[1].default_value=400
c.data.dof.use_dof=False; C=S.cycles; C.samples=1; C.use_adaptive_sampling=False; C.use_denoising=False; C.max_bounces=0; C.pixel_filter_type='BOX'; C.filter_width=.01; C.sample_clamp_direct=0
S.render.use_persistent_data=True; S.render.use_compositing=False; S.render.resolution_x=W; S.render.resolution_y=W*9//16; S.render.resolution_percentage=100
S.render.image_settings.file_format='OPEN_EXR'; S.render.image_settings.color_mode='RGB'; S.render.image_settings.color_depth='32'; S.view_settings.view_transform='Raw'; S.view_settings.look='None'; S.view_settings.exposure=0; S.view_settings.gamma=1
c.animation_data_clear(); par={}
par={'w':W,'f':c.data.lens/c.data.sensor_width*W,'sx':c.data.shift_x*W,'sy':c.data.shift_y*W}
def at(p):
    i=min(298,int(p)); a=p-i; A,B=M[i],M[i+1]; r=A.to_quaternion().slerp(B.to_quaternion(),a).to_matrix().to_4x4(); r.translation=A.translation.lerp(B.translation,a); return r
for p in pos:
    q=f'{out}/z-{p:08.3f}'
    if os.path.exists(q+'.exr'): continue
    c.matrix_world=at(p); json.dump({**par,'m':[list(r) for r in c.matrix_world]},open(q+'.json','w')); S.render.filepath=os.path.abspath(q+'.exr'); bpy.ops.render.render(write_still=True)
