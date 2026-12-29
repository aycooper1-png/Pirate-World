# 094 · Blender as a sculptor, without a window: pip install bpy ; python sculpt.py IN.json OUT-folder NAME [triangles]
# A very fine copy gets its grooves; light, form and colour of that copy are baked into two pictures for the light model that a phone draws.
import bpy,json,sys,time,struct,os
import numpy as np
src,out,name=sys.argv[1:4];TRIS=int(sys.argv[4]) if len(sys.argv)>4 else 12000;SIZE=int(sys.argv[5]) if len(sys.argv)>5 else 1024
d=json.load(open(src));T=time.time();say=lambda *a:print('%5.1f'%(time.time()-T),*a,flush=True)
P=np.array(d['P'],float).reshape(-1,3);C=np.array(d['C'],float).reshape(-1,3);W=np.array(d['way'],float).reshape(-1,3);I=np.array(d['I']).reshape(-1,3);B=np.array(d['B']).reshape(-1,4);S=np.array(d['W'],float).reshape(-1,4)
ends=np.concatenate([I[:,[0,1]],I[:,[1,2]],I[:,[2,0]]]);ends=np.concatenate([ends,ends[:,::-1]])
def spread(v,fixed,times,w=None):
    v=v.copy();w=np.ones(len(v)) if w is None else w.astype(float).copy()
    for _ in range(times):
        a=np.zeros_like(v);c=np.zeros(len(v));np.add.at(a,ends[:,0],v[ends[:,1]]*w[ends[:,1],None]);np.add.at(c,ends[:,0],w[ends[:,1]]);ok=c>0;new=np.where(ok[:,None],a/np.maximum(c,1e-9)[:,None],v);v=np.where(fixed[:,None],v,new);w=np.where(fixed,w,np.maximum(w,ok))
    return v
flip=np.where(W[:,1]*3+W[:,2]*.7+W[:,0]*.1>0,-1,1);W=spread(W*flip[:,None],np.zeros(len(W),bool),14)*1.0;W/=np.maximum(1e-6,np.linalg.norm(W,axis=1))[:,None]
# the rows of flakes that the code cut into a bird's breast are smoothed away; real feathers follow below
P=spread(P,np.array(d['made'])!=2,5)
worn=np.array(d['slot'])>0;SKIN=spread(C,~worn,8,~worn);WEAR=spread(C,worn,8,worn)
up=lambda v:np.stack([v[:,0],-v[:,2],v[:,1]],1)   # the game's y is Blender's z
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;sc.world=bpy.data.worlds.new('w')
m=bpy.data.meshes.new('low');m.from_pydata(up(P).tolist(),[],I.tolist());o=bpy.data.objects.new('low',m);sc.collection.objects.link(o)
for k,v in (('Col',SKIN),('Wear',WEAR)):m.color_attributes.new(k,'FLOAT_COLOR','POINT').data.foreach_set('color',np.c_[v,np.ones(len(v))].ravel())
m.attributes.new('way','FLOAT_VECTOR','POINT').data.foreach_set('vector',up(W).ravel())
M=np.array(d['made']);KINDS=['bare','fur','feather','hide','bark','cloth','stone','metal']
for i,k in enumerate(KINDS):m.attributes.new(k,'FLOAT','POINT').data.foreach_set('value',(M==i).astype(np.float32))
sl=np.array(d['slot']);one=np.zeros((len(sl),4));one[:,3]=1
for i,c in enumerate([(0,0,0),(1,0,0),(0,1,0),(0,0,1),(1,1,0)]):one[sl==i,:3]=c
if d['worn']:m.color_attributes.new('Slot','FLOAT_COLOR','POINT').data.foreach_set('color',one.ravel())
for n in d['names']:o.vertex_groups.new(name=n)
for v in range(len(P)):
    for b,w in zip(B[v],S[v]):
        if w>.01:o.vertex_groups[int(b)].add([v],float(w),'ADD')
def only(x,*more):
    bpy.ops.object.select_all(action='DESELECT')
    for q in (x,*more):q.select_set(True)
    bpy.context.view_layer.objects.active=x
# Pieces that move by themselves must never be welded to one another: while points are joined, each piece stands far from the next.
def apart(k):
    if d.get('rigid'):
        for v in m.vertices:v.co.x+=k*512*v.groups[0].group
apart(1);only(o);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.remove_doubles(threshold=.004);bpy.ops.mesh.normals_make_consistent(inside=False);bpy.ops.object.mode_set(mode='OBJECT');apart(-1);bpy.ops.object.shade_smooth()
hi=o.copy();hi.data=o.data.copy();hi.name='high';sc.collection.objects.link(hi);only(hi)
q=hi.modifiers.new('s','SUBSURF');q.levels=3 if len(m.polygons)<12000 else 2 if len(m.polygons)<34000 else 1;bpy.ops.object.modifier_apply(modifier='s');h=hi.data;n=len(h.vertices);say('fine copy',n,'points')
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
u=(co*wy).sum(1)[:,None]
# What each part is made of has grooves of its own; where two meet, both fade out.
tall=np.ptp(P[:,1]);Z=8.5/max(6.5,min(13,tall));long=co-wy*u*.965;bend=(fbm(co*.8)-.5)[:,None]*.5;rid=lambda p:1-np.abs(2*noise(p)-1);rise=lambda v,a,b:np.clip((v-a)/(b-a),0,1)
dh=np.zeros(n);tone=np.zeros(n);moss=np.zeros(n);total=np.zeros(n)
part=lambda k:arr(h.attributes[k].data,'value',1)[:,0]
def add(k,f):
    global dh,tone,total
    w=part(k);total=total+w
    if w.max()<.01:return
    a,b=f();dh=dh+w*a;tone=tone+w*b
def bark():
    global moss
    crack=rise(rid(long*3.6+bend),.70,1)**1.4;fibre=rise(rid(long*8.5+bend*1.6+5),.55,1);f3=noise(long*19+bend*2+9);lump=fbm(co*1.5+3);knot=rise(noise(co*1.1+11),.78,.98)
    moss=part('bark')*np.clip((no[:,2]-.35)*1.6,0,1)*np.clip((fbm(co*.8+21)-.50)*5,0,1)*.8
    return .08*(lump-.5)-.17*crack-.06*fibre-.025*f3+.12*knot,.98+.30*(lump-.5)-.50*crack-.24*fibre-.12*(f3-.5)+.12*knot
# Noise drawn out along a line through each point: it follows the body wherever the direction turns, without a seam.
def drawn(freq,length,way=None,k=9,shift=0):
    w=wy if way is None else way;r=sum(noise((co+w*(q*length))*freq+shift) for q in np.linspace(-1,1,k))/k;return np.clip(.5+(r-r.mean())/max(1e-6,r.std())*.21,0,1)
across=np.cross(no,wy);across/=np.maximum(1e-6,np.linalg.norm(across,axis=1))[:,None]
def fur():
    lock=drawn(4.6*Z,.42/Z);hair=drawn(12*Z,.26/Z,shift=3);thin=drawn(23*Z,.17/Z,shift=8);clump=fbm(co*1.2*Z+5);part_=rise(1-lock,.62,1)
    return (.10*(lock-.5)+.055*(hair-.5)+.02*(thin-.5))/Z,1.0+.34*(lock-.5)+.46*(hair-.5)+.30*(thin-.5)+.20*(clump-.5)-.22*part_
def feather():
    # one small cell for each feather, higher towards its tip, a fine line where the next begins
    q=co*2.5*Z;f=np.floor(q);d1=np.full(n,9.);d2=np.full(n,9.);v1=np.zeros((n,3))
    for x in (-1,0,1):
        for y in (-1,0,1):
            for z in (-1,0,1):
                c=f+[x,y,z];pt=c+.5+.38*(np.stack([hsh(c),hsh(c+[31,0,0]),hsh(c+[0,57,0])],1)*2-1);v=q-pt;a=(v*wy).sum(1);dd=np.sqrt((v*v).sum(1)-.84*a*a);near=dd<d1;d2=np.where(near,d1,np.minimum(d2,dd));v1=np.where(near[:,None],v,v1);d1=np.where(near,dd,d1)
    tip=-(v1*wy).sum(1)*np.sign(wy[:,2]+1e-3);rim=np.clip((d2-d1)/.16,0,1);barb=drawn(20*Z,.2/Z,shift=4)
    return (.011*rim+.024*np.clip(tip,-.6,.6)+.008*(barb-.5))/Z,.89+.08*rim+.17*np.clip(tip,-.6,.6)+.20*(barb-.5)
def hide():
    wr=rise(drawn(3.2*Z,.38/Z,across,shift=6),.66,1);fine=drawn(10*Z,.12/Z,across,shift=9);pore=rise(noise(co*15*Z),.68,.95);lump=fbm(co*1.8*Z+2);spot=fbm(co*3.6*Z+17)
    return (.08*(lump-.5)-.07*wr+.02*(fine-.5)-.018*pore)/Z,1.0+.30*(lump-.5)-.26*wr+.20*(fine-.5)-.13*pore+.55*(spot-.5)
def cloth():
    fold=drawn(1.9*Z,.95/Z,shift=2);deep=rise(1-drawn(3.1*Z,.6/Z,shift=6),.68,1);crease=rise(drawn(2.6*Z,.34/Z,across,shift=4),.76,1);weave=noise(co*34*Z);worn=fbm(co*1.4*Z+13)
    return (.19*(fold-.5)-.11*deep-.045*crease-.005*weave)/Z,1.0+.32*(fold-.5)-.34*deep-.16*crease-.08*(weave-.5)+.24*(worn-.5)
def stone():
    # broken faces with deep joints, chips along the edges, grit
    q=co*1.25*Z;f=np.floor(q);d1=np.full(n,9.);d2=np.full(n,9.);who=np.zeros(n)
    for x in (-1,0,1):
        for y in (-1,0,1):
            for z in (-1,0,1):
                c=f+[x,y,z];pt=c+.5+.42*(np.stack([hsh(c),hsh(c+[31,0,0]),hsh(c+[0,57,0])],1)*2-1);dd=np.linalg.norm(q-pt+(fbm(co*3*Z)-.5)[:,None]*.35,axis=1);near=dd<d1;d2=np.where(near,d1,np.minimum(d2,dd));who=np.where(near,hsh(c+[9,9,9]),who);d1=np.where(near,dd,d1)
    joint=1-np.clip((d2-d1)/.10,0,1);grit=noise(co*16*Z);chip=fbm(co*4*Z+9)
    return (-.10*joint+.07*(who-.5)+.06*(chip-.5)+.012*grit)/Z,1.0-.42*joint+.24*(who-.5)+.30*(chip-.5)+.14*(grit-.5)
def metal():
    # beaten plates: soft dents, scratches, dark in the hollows
    dent=noise(co*2.6*Z);small=noise(co*6*Z+4);scratch=rise(drawn(17*Z,.35/Z,across,shift=5),.72,1);worn=fbm(co*1.6*Z+3)
    return (.06*(dent-.5)+.025*(small-.5)-.012*scratch)/Z,1.0+.24*(dent-.5)+.16*(small-.5)+.18*scratch+.34*(worn-.5)
def bare():
    s=noise(long*7*Z);return -.012*s/Z,1.03-.12*s
for k,f in (('bark',bark),('fur',fur),('feather',feather),('hide',hide),('cloth',cloth),('stone',stone),('metal',metal),('bare',bare)):add(k,f)
edge=np.maximum.reduce([part(k) for k in KINDS]);tone=tone/np.maximum(total,1e-3);dh=dh*np.clip(2*edge-1,0,1)
h.vertices.foreach_set('co',(co+no*dh[:,None]).astype(np.float32).ravel())
c=arr(h.color_attributes['Col'].data,'color',4)
if d['worn']:c=np.where((arr(h.color_attributes['Slot'].data,'color',4)[:,:3].max(1)>.5)[:,None],arr(h.color_attributes['Wear'].data,'color',4),c)
c[:,:3]*=tone[:,None];c[:,:3]=c[:,:3]*(1-.55*moss[:,None])+np.array([.10,.16,.035])*.55*moss[:,None];h.color_attributes['Col'].data.foreach_set('color',np.clip(c,0,1).astype(np.float32).ravel());h.update();say('grooves')
only(o);k=TRIS/len(m.polygons)
if k<1:q=o.modifiers.new('d','DECIMATE');q.ratio=k;bpy.ops.object.modifier_apply(modifier='d')
bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.smart_project(angle_limit=1.25,island_margin=.004);bpy.ops.object.mode_set(mode='OBJECT');bpy.ops.object.shade_smooth();say('light model',len(m.polygons),'triangles')
sc.render.engine='CYCLES';sc.cycles.device='CPU';img=lambda nm,data:bpy.data.images.new(nm,SIZE,SIZE,float_buffer=True,is_data=data)
def mat(x,emit,layer='Col'):
    M=bpy.data.materials.new(x.name+layer);M.use_nodes=True;t=M.node_tree;t.nodes.clear();e=t.nodes.new('ShaderNodeOutputMaterial')
    if emit:s=t.nodes.new('ShaderNodeEmission');a=t.nodes.new('ShaderNodeVertexColor');a.layer_name=layer;t.links.new(a.outputs[0],s.inputs[0])
    else:s=t.nodes.new('ShaderNodeBsdfDiffuse')
    t.links.new(s.outputs[0],e.inputs[0]);x.data.materials.clear();x.data.materials.append(M);return t
# What no ray of the fine copy reaches (the tip of a thin fin) keeps the plain colour of the light model.
mat(o,True);im=img('plain',False);nd=o.data.materials[0].node_tree.nodes.new('ShaderNodeTexImage');nd.image=im;o.data.materials[0].node_tree.nodes.active=nd;sc.cycles.samples=1;only(o);bpy.ops.object.bake(type='EMIT',margin=8);a=np.empty(SIZE*SIZE*4,np.float32);im.pixels.foreach_get(a);PLAIN=a.reshape(SIZE,SIZE,4)[:,:,:3]
mat(hi,True);t=mat(o,False);pix={}
for kind,nm,smp in (('EMIT','col',4),('NORMAL','nor',4),('AO','ao',48)):
    im=img(nm,kind!='EMIT');nd=t.nodes.new('ShaderNodeTexImage');nd.image=im;t.nodes.active=nd;sc.cycles.samples=smp
    only(o,hi);bpy.ops.object.bake(type=kind,use_selected_to_active=True,cage_extrusion=.22,max_ray_distance=.6,margin=8,normal_space='TANGENT');a=np.empty(SIZE*SIZE*4,np.float32);im.pixels.foreach_get(a);pix[nm]=a.reshape(SIZE,SIZE,4)[:,:,:3];say('baked',nm)
from PIL import Image
if d['worn']:
    mat(hi,True,'Slot');im=img('slot',True);nd=t.nodes.new('ShaderNodeTexImage');nd.image=im;t.nodes.active=nd;sc.cycles.samples=1
    only(o,hi);bpy.ops.object.bake(type='EMIT',use_selected_to_active=True,cage_extrusion=.22,max_ray_distance=.6,margin=8);a=np.empty(SIZE*SIZE*4,np.float32);im.pixels.foreach_get(a);a=a.reshape(SIZE,SIZE,4)[:,:,:3]
    code=np.array([[0,0,0],[1,0,0],[0,1,0],[0,0,1],[1,1,0]]);near=((a[:,:,None,:]-code)**2).sum(3).argmin(2).astype(np.uint8);os.makedirs(out,exist_ok=True)
    pic=Image.fromarray(near*60,'L');pic.save(f'{out}/{name}-worn.png',optimize=True);say('clothes')
missed=pix['col'].max(2)<1e-5;pix['col'][missed]=PLAIN[missed];pix['nor'][missed]=(.5,.5,1);pix['ao'][missed]=1
srgb=lambda v:np.where(v<.0031308,v*12.92,1.055*np.clip(v,0,1)**(1/2.4)-.055)
ao=pix['ao'][:,:,:1];os.makedirs(out,exist_ok=True)
# The hollows grow dark and a little warm, instead of simply grey.
shade=np.clip(.22+.86*ao,0,1.06)**np.array([.92,1.0,1.08])
Image.fromarray((np.clip(srgb(pix['col']*shade),0,1)*255).astype(np.uint8)).save(f'{out}/{name}-colour.jpg',quality=80,optimize=True)
Image.fromarray((np.clip(pix['nor'],0,1)*255).astype(np.uint8)).save(f'{out}/{name}-form.jpg',quality=82,optimize=True)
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
if d.get('rigid'):t3=bi[np.array(ix).reshape(-1,3),0];assert (bw[:,0]==255).all() and (t3==t3[:,:1]).all(),'a triangle joins two pieces'
back=lambda v:np.stack([v[:,0],v[:,2],-v[:,1]],1);p=back(vs[vi]);lo=p.min(0);sp=(p.max(0)-lo).max()
head=json.dumps({'points':n,'corners':len(ix),'low':lo.tolist(),'span':float(sp),'bones':d['names'],'worn':d['worn']}).encode();head+=b' '*(-(len(head)+4)%4)
pos=np.c_[np.round((p-lo)/sp*65535),np.zeros(n)].astype(np.uint16);nn=np.c_[np.round(back(vn[vi])*127),np.zeros(n)].astype(np.int8);tex=np.round(np.array([k[1:] for k in order]).clip(0,1)*65535).astype(np.uint16)
open(f'{out}/{name}.bin','wb').write(struct.pack('<I',len(head))+head+pos.tobytes()+nn.tobytes()+tex.tobytes()+bi.tobytes()+bw.tobytes()+np.array(ix,np.uint16 if n<65536 else np.uint32).tobytes())
say('points',n,'files',{f:os.path.getsize(f'{out}/{f}')//1024 for f in os.listdir(out) if f.startswith(name)},'KB')
