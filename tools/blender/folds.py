# 096 · What people wear, made once in Blender: python folds.py OUT.jpg [size]
# red: cloth that really hung in folds (a cloth simulation), green: leather, blue: combed hair. Each a height, and each repeats without a seam.
import bpy,sys,time
import numpy as np
from PIL import Image
out=sys.argv[1];N=int(sys.argv[2]) if len(sys.argv)>2 else 512;T=time.time()
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
# Cloth, wider than the rail that it hangs from: the rest has to go somewhere.
K=150;bpy.ops.mesh.primitive_grid_add(x_subdivisions=K,y_subdivisions=K,size=4);o=bpy.context.object;m=o.data
co=np.empty(len(m.vertices)*3,np.float32);m.vertices.foreach_get('co',co);co=co.reshape(-1,3);X,Y=co[:,0].copy(),co[:,1].copy();rng=np.random.default_rng(7)
wave=sum(a*np.sin(2*np.pi*f*X/4+p) for a,f,p in ((.05,3,.4),(.04,5,2.1),(.03,8,4),(.015,13,1)))
co[:,2]=Y;co[:,1]=wave*(.45+.55*np.sin(Y*1.9+X*1.1))+.05*np.sin(2.6*Y+1.7*X)+.03*np.sin(4.4*Y-3.1*X+1)+rng.normal(0,.006,len(X));m.vertices.foreach_set('co',co.ravel())
o.shape_key_add(name='Basis');k=o.shape_key_add(name='tight');q=co.copy();q[:,0]=q[:,0]*.80+.10*q[:,2];q[:,2]*=.86;k.data.foreach_set('co',q.ravel());k.value=0;k.keyframe_insert('value',frame=1);k.value=1;k.keyframe_insert('value',frame=40)
g=o.vertex_groups.new(name='rail');g.add([int(i) for i in np.where(Y>1.985)[0]],1,'ADD');g.add([int(i) for i in np.where(Y<-1.985)[0]],1,'ADD')
c=o.modifiers.new('c','CLOTH');s=c.settings;s.quality=6;s.mass=.35;s.tension_stiffness=18;s.compression_stiffness=14;s.shear_stiffness=6;s.bending_stiffness=.6;s.vertex_group_mass='rail';s.air_damping=2;c.collision_settings.use_self_collision=False
sc.frame_start=1;sc.frame_end=70;c.point_cache.frame_end=70
for f in range(1,71):sc.frame_set(f)
e=o.evaluated_get(bpy.context.evaluated_depsgraph_get()).data;p=np.empty(len(e.vertices)*3,np.float32);e.vertices.foreach_get('co',p);p=p.reshape(-1,3);print('cloth %.1fs'%(time.time()-T),np.ptp(p,0),flush=True)
order=np.lexsort((X,-Y));H=p[order,1].reshape(K+1,K+1)
if (Y[order].reshape(K+1,K+1)[:,0]!=Y[order].reshape(K+1,K+1)[:,-1]).any():raise SystemExit('grid')
def grow(a,n):
    im=Image.fromarray(a.astype(np.float32),'F').resize((n,n),Image.BICUBIC);return np.array(im)
def seamless(a):# the outer fifth on each side fades into the opposite side
    for ax in (0,1):
        n=a.shape[ax];w=n//5;a=np.moveaxis(a,ax,0);t=np.linspace(0,1,w).reshape(-1,*[1]*(a.ndim-1));t=t*t*(3-2*t);b=a[:n-w].copy();b[:w]=a[:w]*t+a[n-w:]*(1-t);a=np.moveaxis(b,0,ax)
    return a
norm=lambda a:np.clip(.5+(a-a.mean())/(a.std()*5.2),0,1)
def blur(a,sy,sx):
    f=np.fft.fft2(a);y=np.fft.fftfreq(a.shape[0])[:,None];x=np.fft.fftfreq(a.shape[1])[None];return np.real(np.fft.ifft2(f*np.exp(-2*np.pi**2*((y*sy)**2+(x*sx)**2))))
M=N*5//4;cloth=grow(seamless(grow(H[8:-8,4:-4],M)),N);cloth=norm(cloth)
fine=norm(blur(rng.normal(size=(N,N)),N/60,N/200));y,x=np.mgrid[0:N,0:N]/N;weave=np.sin(2*np.pi*x*96)*np.sin(2*np.pi*y*96)
cloth=norm(cloth+.10*(fine-.5)+.018*weave)
# Leather: cells that press against each other, and a few long creases.
pts=rng.random((900,2));best=np.full((2,N,N),9.)
for a,b in pts:
    dx=np.abs(x-a);dy=np.abs(y-b);d=np.hypot(np.minimum(dx,1-dx),np.minimum(dy,1-dy));n=d<best[0];best[1]=np.where(n,best[0],np.minimum(best[1],d));best[0]=np.where(n,d,best[0])
cell=np.clip((best[1]-best[0])*N/7,0,1);crease=norm(blur(rng.normal(size=(N,N)),N/110,N/16));leather=norm(cell*.5+.9*norm(blur(rng.normal(size=(N,N)),N/22,N/22))-1.1*np.clip(crease-.66,0,1))
# Hair: locks made of strands, both running down.
hair=norm(.55*norm(blur(rng.normal(size=(N,N)),N/5,N/70))+.35*norm(blur(rng.normal(size=(N,N)),N/7,N/220))+.2*norm(blur(rng.normal(size=(N,N)),N/12,N/500)))
Image.fromarray((np.stack([cloth,leather,hair],2)*255).astype(np.uint8)).save(out,quality=88,optimize=True,subsampling=0);print('%.1fs'%(time.time()-T))
