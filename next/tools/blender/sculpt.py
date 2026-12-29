# 094 · Blender as a sculptor, without a window: pip install bpy ; python sculpt.py IN.json OUT-folder NAME bark|hide [triangles]
# A very fine copy gets its grooves; light, form and colour of that copy are baked into two pictures for the light model that a phone draws.
import bpy,json,sys,time,struct,os
import numpy as np
src,out,name,style=sys.argv[1:5];TRIS=int(sys.argv[5]) if len(sys.argv)>5 else 12000;SIZE=1024
d=json.load(open(src));T=time.time();say=lambda *a:print('%5.1f'%(time.time()-T),*a,flush=True)
P=np.array(d['P'],float).reshape(-1,3);C=np.array(d['C'],float).reshape(-1,3);W=np.array(d['way'],float).reshape(-1,3);I=np.array(d['I']).reshape(-1,3);B=np.array(d['B']).reshape(-1,4);S=np.array(d['W'],float).reshape(-1,4)
up=lambda v:np.stack([v[:,0],-v[:,2],v[:,1]],1)   # the game's y is Blender's z
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;sc.world=bpy.data.worlds.new('w')
m=bpy.data.meshes.new('low');m.from_pydata(up(P).tolist(),[],I.tolist());o=bpy.data.objects.new('low',m);sc.collection.objects.link(o)
m.color_attributes.new('Col','FLOAT_COLOR','POINT').data.foreach_set('color',np.c_[C,np.ones(len(C))].ravel())
m.attributes.new('way','FLOAT_VECTOR','POINT').data.foreach_set('vector',up(W).ravel())
for n in d['names']:o.vertex_groups.new(name=n)
for v in range(len(P)):
    for b,w in zip(B[v],S[v]):
        if w>.01:o.vertex_groups[int(b)].add([v],float(w),'ADD')
def only(x,*more):
    bpy.ops.object.select_all(action='DESELECT')
    for q in (x,*more):q.select_set(True)
    bpy.context.view_layer.objects.active=x
only(o);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.remove_doubles(threshold=.004);bpy.ops.mesh.normals_make_consistent(inside=False);bpy.ops.object.mode_set(mode='OBJECT');bpy.ops.object.shade_smooth()
hi=o.copy();hi.data=o.data.copy();hi.name='high';sc.collection.objects.link(hi);only(hi)
q=hi.modifiers.new('s','SUBSURF');q.levels=3 if len(m.polygons)<12000 else 2;bpy.ops.object.modifier_apply(modifier='s');h=hi.data;n=len(h.vertices);say('fine copy',n,'points')
def arr(coll,key,k):
    a=np.empty(len(coll)*k,np.float32);coll.foreach_get(key,a);return a.reshape(-1,k).astype(float)
co=arr(h.vertices,'co',3);no=arr(h.vertices,'normal',3);wy=arr(h.attributes['way'].data,'vector',3);wy/=np.maximum(1e-6,np.linalg.norm(wy,axis=1))[:,None]
def hsh(i):
    i=i.astype(np.int64);v=(i[:,0]*374761393+i[:,1]*668265263+i[:,2]*1274126177)&0xffffffff;v=((v^(v>>13))*1103515245)&0xffffffff;return ((v^(v>>16))&0xffff)/65535.
def noise(p):
    f=np.floor(p);t=p-f;t=t*t*(3-2*t);r=0
    for x in (0,1):
        for y in (0,1):
            for z in (0,1):
                w=(t[:,0] if x else 1-t[:,0])*(t[:,1] if y else 1-t[:,1])*(t[:,2] if z else 1-t[:,2]);r=r+w*hsh(f+[x,y,z])
    return r
fbm=lambda p:.55*noise(p)+.28*noise(p*2.1+7)+.17*noise(p*4.3+3)
u=(co*wy).sum(1)[:,None];flat=co-wy*u*.86   # squeezed along the strand: grooves run with it
bend=(fbm(co*1.1)-.5)[:,None]*.9
if style=='bark':
    # long fibres first, deep cracks between them, then a few knots; each layer runs with the strand
    long=co-wy*u*.965;bend=(fbm(co*.8)-.5)[:,None]*.5
    f1=1-np.abs(2*noise(long*3.6+bend)-1);f2=1-np.abs(2*noise(long*8.5+bend*1.6+5)-1);f3=noise(long*19+bend*2+9)
    crack=np.clip((f1-.70)/.3,0,1)**1.4;fibre=np.clip((f2-.55)/.45,0,1);lump=fbm(co*1.5+3);knot=np.clip((noise(co*1.1+11)-.78)/.2,0,1)
    dh=.08*(lump-.5)-.17*crack-.06*fibre-.025*f3+.12*knot;tone=.98+.30*(lump-.5)-.50*crack-.24*fibre-.12*(f3-.5)+.12*knot
    moss=np.clip((no[:,2]-.35)*1.6,0,1)*np.clip((fbm(co*.8+21)-.50)*5,0,1)*.8
else:
    a=noise(co*7);cell=1-np.abs(2*a-1);fold=1-np.abs(2*noise(flat*3+bend)-1);dh=-.05*cell-.06*np.clip((fold-.75)/.25,0,1);tone=.95-.25*cell;moss=np.zeros(n)
h.vertices.foreach_set('co',(co+no*dh[:,None]).astype(np.float32).ravel())
c=arr(h.color_attributes['Col'].data,'color',4);c[:,:3]*=tone[:,None];c[:,:3]=c[:,:3]*(1-.55*moss[:,None])+np.array([.10,.16,.035])*.55*moss[:,None];h.color_attributes['Col'].data.foreach_set('color',np.clip(c,0,1).astype(np.float32).ravel());h.update();say('grooves')
only(o);k=TRIS/len(m.polygons)
if k<1:q=o.modifiers.new('d','DECIMATE');q.ratio=k;bpy.ops.object.modifier_apply(modifier='d')
bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.smart_project(angle_limit=1.25,island_margin=.004);bpy.ops.object.mode_set(mode='OBJECT');bpy.ops.object.shade_smooth();say('light model',len(m.polygons),'triangles')
sc.render.engine='CYCLES';sc.cycles.device='CPU';img=lambda nm,data:bpy.data.images.new(nm,SIZE,SIZE,float_buffer=True,is_data=data)
def mat(x,emit):
    M=bpy.data.materials.new(x.name+str(emit));M.use_nodes=True;t=M.node_tree;t.nodes.clear();e=t.nodes.new('ShaderNodeOutputMaterial')
    if emit:s=t.nodes.new('ShaderNodeEmission');a=t.nodes.new('ShaderNodeVertexColor');a.layer_name='Col';t.links.new(a.outputs[0],s.inputs[0])
    else:s=t.nodes.new('ShaderNodeBsdfDiffuse')
    t.links.new(s.outputs[0],e.inputs[0]);x.data.materials.clear();x.data.materials.append(M);return t
mat(hi,True);t=mat(o,False);pix={}
for kind,nm,smp in (('EMIT','col',4),('NORMAL','nor',4),('AO','ao',48)):
    im=img(nm,kind!='EMIT');nd=t.nodes.new('ShaderNodeTexImage');nd.image=im;t.nodes.active=nd;sc.cycles.samples=smp
    only(o,hi);bpy.ops.object.bake(type=kind,use_selected_to_active=True,cage_extrusion=.22,max_ray_distance=.6,margin=8,normal_space='TANGENT');a=np.empty(SIZE*SIZE*4,np.float32);im.pixels.foreach_get(a);pix[nm]=a.reshape(SIZE,SIZE,4)[:,:,:3];say('baked',nm)
from PIL import Image
srgb=lambda v:np.where(v<.0031308,v*12.92,1.055*np.clip(v,0,1)**(1/2.4)-.055)
ao=pix['ao'][:,:,:1];os.makedirs(out,exist_ok=True)
# The hollows grow dark and a little warm, instead of simply grey.
shade=np.clip(.22+.86*ao,0,1.06)**np.array([.92,1.0,1.08])
Image.fromarray((np.clip(srgb(pix['col']*shade),0,1)*255).astype(np.uint8)).save(f'{out}/{name}-colour.jpg',quality=84,optimize=True)
Image.fromarray((np.clip(pix['nor'],0,1)*255).astype(np.uint8)).save(f'{out}/{name}-form.jpg',quality=86,optimize=True)
# one point for each corner that differs
m.calc_loop_triangles();uv=arr(m.uv_layers.active.data,'uv',2);vs=arr(m.vertices,'co',3);vn=arr(m.vertices,'normal',3);key={};order=[];ix=[]
for tr in m.loop_triangles:
    for l,v in zip(tr.loops,tr.vertices):
        k=(v,round(uv[l][0],5),round(uv[l][1],5))
        if k not in key:key[k]=len(order);order.append(k)
        ix.append(key[k])
n=len(order);vi=np.array([k[0] for k in order]);bi=np.zeros((n,4),np.uint8);bw=np.zeros((n,4),np.uint8)
for i,v in enumerate(vi):
    g=sorted(((e.weight,e.group) for e in m.vertices[int(v)].groups),reverse=True)[:4];s=sum(w for w,_ in g) or 1
    for j,(w,b) in enumerate(g):bi[i,j]=b;bw[i,j]=round(255*w/s)
    bw[i,0]=np.uint8(int(bw[i,0])+255-int(bw[i].astype(int).sum()))
back=lambda v:np.stack([v[:,0],v[:,2],-v[:,1]],1);p=back(vs[vi]);lo=p.min(0);sp=(p.max(0)-lo).max()
head=json.dumps({'points':n,'corners':len(ix),'low':lo.tolist(),'span':float(sp),'bones':d['names']}).encode();head+=b' '*(-(len(head)+4)%4)
pos=np.c_[np.round((p-lo)/sp*65535),np.zeros(n)].astype(np.uint16);nn=np.c_[np.round(back(vn[vi])*127),np.zeros(n)].astype(np.int8);tex=np.round(np.array([k[1:] for k in order]).clip(0,1)*65535).astype(np.uint16)
open(f'{out}/{name}.bin','wb').write(struct.pack('<I',len(head))+head+pos.tobytes()+nn.tobytes()+tex.tobytes()+bi.tobytes()+bw.tobytes()+np.array(ix,np.uint16 if n<65536 else np.uint32).tobytes())
say('points',n,'files',{f:os.path.getsize(f'{out}/{f}')//1024 for f in os.listdir(out) if f.startswith(name)},'KB')
