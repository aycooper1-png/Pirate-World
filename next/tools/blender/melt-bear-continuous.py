# 095 · Melts a creature that is made of pushed-together pieces: every piece that moves becomes one smooth skin; eyes, teeth and thorns stay as they are.
# python melt.py /tmp/r-hound.json /tmp/k-b-hound.json ; then sculpt.py
import bpy,json,sys
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
d=json.load(open(sys.argv[1]));lin=lambda h:np.array([((v/255+.055)/1.055)**2.4 if v/255>.04045 else v/255/12.92 for v in (int(h[i:i+2],16) for i in (1,3,5))])
base=[np.ones(3)]+[lin(c if len(c)==7 else '#'+''.join(q*2 for q in c[1:])) for c in d['c'][:3]];FUR=d['made'];K={'bare':0,'fur':1,'feather':2,'hide':3,'bark':4,'cloth':5,'stone':6,'metal':7}[FUR]
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
allp=np.concatenate([np.array(q['P']) for q in d['parts']]).reshape(-1,3);tall=np.ptp(allp,0).max()
out={k:[] for k in 'P C B W I way made slot'.split()}
def give(P,C,slot,I,bone,way,made):
    o=len(out['P'])//3;C=np.array(C,float).copy();slot=np.array(slot).copy()
    # a colour that is only partly the creature's own (a pale belly, a pink thorn) keeps the colour it has
    for s in (1,2,3):
        w=slot==s
        if w.any():
            u=(C[w]/np.maximum(base[s],.02)).mean(1)[:,None]*base[s];slot[np.where(w)[0][np.abs(np.sqrt(np.clip(u,0,1))-np.sqrt(C[w])).max(1)>.11]]=0
    for s in (1,2,3):
        w=slot==s
        if w.any():C[w]=np.repeat(np.clip((C[w]/np.maximum(base[s],.02)).mean(1)*.78,0,1)[:,None],3,1)
    out['P']+=np.round(P,4).ravel().tolist();out['C']+=np.round(C,4).ravel().tolist();n=len(P);out['B']+=[bone,0,0,0]*n;out['W']+=[1,0,0,0]*n;out['I']+=(np.array(I)+o).ravel().tolist();out['way']+=np.round(np.tile(way,(n,1)) if np.ndim(way)==1 else way,3).ravel().tolist();out['made']+=[made]*n;out['slot']+=[int(v) for v in slot]
# Merge the torso and four two-segment limbs as one surface. Paws, jaw
# and face stay intact with their distinct articulation.
groups=[2,3,4,6,7,9,10,12,13]
original=d['parts']
parts=[q if k not in groups else {x:[] for x in ('P','C','slot')} for k,q in enumerate(original)]
parts[2]={x:sum((original[k][x] for k in groups),[]) for x in ('P','C','slot')}
for bone,q in enumerate(parts):
    P=np.array(q['P']).reshape(-1,3);C=np.array(q['C']).reshape(-1,3);S=np.array(q['slot'])
    if not len(P) or bone in d.get('raw',[]):continue  # raw: this piece keeps its old body in the game
    key={};idx=[key.setdefault(tuple(np.round(v,3)),len(key)) for v in P];pts=np.array(list(key));T=np.array(idx).reshape(-1,3);par=list(range(len(pts)))
    def root(a):
        while par[a]!=a:par[a]=par[par[a]];a=par[a]
        return a
    for a,b,c in T:par[root(a)]=root(b);par[root(b)]=root(c)
    who=np.array([root(t[0]) for t in T]);big=[];small=[]
    span=np.ptp(P,0).max();cell=max(span/85,tall*.0075)
    for w in np.unique(who):
        t=np.where(who==w)[0];v=pts[np.unique(T[t])];v=v-v.mean(0);e=np.sort(np.ptp(v@np.linalg.svd(v,full_matrices=False)[2].T,0)) if len(v)>2 else np.zeros(3);A,Bq,Cq=(P[t*3+j]-P.mean(0) for j in range(3));X=np.cross(Bq-A,Cq-A);thick=2*abs((A*X).sum()/6)*4/max(1e-9,np.linalg.norm(X,axis=1).sum())  # of a long pipe, however it bends
        (small if e[2]<tall*.085 or .3*cell<thick<cell*3.2 or e[1]<max(tall*.03,cell*4) else big).append(t)
    axis=np.linalg.svd(P-P.mean(0),full_matrices=False)[2][0];axis=axis*(-1 if axis[1]*1.0+axis[2]*.6>0 else 1)
    if FUR=='cloth':axis=np.array([0,-1.,0])
    if big:
        t=np.concatenate(big);vs=pts.tolist();fs=T[t].tolist();src=BVHTree.FromPolygons([Vector(v) for v in vs],fs)
        objs=[]
        for c in big:
            m=bpy.data.meshes.new('c');u,inv=np.unique(T[c],return_inverse=True);m.from_pydata(pts[u].tolist(),[],inv.reshape(-1,3).tolist());m.validate();o=bpy.data.objects.new('c',m);sc.collection.objects.link(o);bpy.context.view_layer.objects.active=o
            import bmesh
            b=bmesh.new();b.from_mesh(m);open_=sum(1 for e in b.edges if len(e.link_faces)!=2)
            if open_:# close pipes at their ends, and give thin skins a thickness
                if open_<len(b.edges)*.35:bmesh.ops.holes_fill(b,edges=[e for e in b.edges if len(e.link_faces)==1],sides=40)
            bmesh.ops.recalc_face_normals(b,faces=b.faces);still=sum(1 for e in b.edges if len(e.link_faces)!=2);b.to_mesh(m);b.free()
            if still:z=o.modifiers.new('t','SOLIDIFY');z.thickness=tall*.02;z.offset=0
            objs.append(o)
        for o in objs:o.select_set(True)
        dg=bpy.context.evaluated_depsgraph_get();V=[];F=[]
        for o in objs:
            e=o.evaluated_get(dg).to_mesh();n=len(V);V+=[tuple(v.co) for v in e.vertices];F+=[[n+i for i in p.vertices] for p in e.polygons]
        for o in objs:bpy.data.objects.remove(o)
        m=bpy.data.meshes.new('all');m.from_pydata(V,[],F);o=bpy.data.objects.new('all',m);sc.collection.objects.link(o);bpy.context.view_layer.objects.active=o;o.select_set(True)
        r=o.modifiers.new('r','REMESH');r.mode='VOXEL';r.voxel_size=cell;s=o.modifiers.new('s','SMOOTH');s.factor=.5;s.iterations=3 if FUR in('stone','metal') else 6
        bpy.ops.object.modifier_apply(modifier='r');bpy.ops.object.modifier_apply(modifier='s');most=20000 if bone==2 else 9000 if bone==0 else 2500;z=o.modifiers.new('z','DECIMATE');z.ratio=min(1,most/max(1,2*len(m.polygons)));bpy.ops.object.modifier_apply(modifier='z');tr=o.modifiers.new('q','TRIANGULATE');bpy.ops.object.modifier_apply(modifier='q')
        n=len(m.vertices);co=np.empty(n*3,np.float32);m.vertices.foreach_get('co',co);co=co.reshape(-1,3);f=np.empty(len(m.polygons)*3,np.int32);m.polygons.foreach_get('vertices',f)
        near=[src.find_nearest(Vector(v))[2] for v in co];near=np.array([t[i] if i is not None else t[0] for i in near]);give(co,C[near*3],S[near*3],f.reshape(-1,3),bone,axis,K);bpy.data.objects.remove(o)
    if small:
        t=np.concatenate(small);v=(t[:,None]*3+np.arange(3)).ravel();give(P[v],C[v],S[v],np.arange(len(v)).reshape(-1,3),bone,axis,0)
# The melted surface spans all body/limb seams. Transfer smooth weights
# from the original moving pieces; only neighbouring bones can share a joint.
trees={}
for k in groups:
    ar=np.array(original[k]['P']).reshape(-1,3)
    trees[k]=BVHTree.FromPolygons([Vector(v) for v in ar],np.arange(len(ar)).reshape(-1,3).tolist())
adj={2:[3,6,9,12],3:[2,4],4:[3],6:[2,7],7:[6],9:[2,10],10:[9],12:[2,13],13:[12]}
P=np.array(out['P']).reshape(-1,3)
for i,v in enumerate(P):
    if out['B'][4*i]!=2:continue
    distances={k:trees[k].find_nearest(Vector(v))[3] for k in groups}
    k=min(distances,key=distances.get);d0=distances[k]
    nearest=sorted([k]+adj[k],key=lambda q:distances[q])[:4]
    # Smooth over roughly 0.5 model unit (=1 world unit).
    weights=np.array([max(0,1-(distances[q]-d0)/.52)**2 for q in nearest]);weights/=weights.sum()
    n=len(nearest);out['B'][i*4:i*4+4]=nearest+[0]*(4-n);out['W'][i*4:i*4+4]=weights.tolist()+[0]*(4-n)
json.dump({'kind':d['kind'],'names':['p%d'%i for i in range(len(d['parts']))],'worn':any(out['slot']),'rigid':False,**out},open(sys.argv[2],'w'))
print(d['kind'],len(out['P'])//3,'points',len(out['I'])//3,'triangles')
