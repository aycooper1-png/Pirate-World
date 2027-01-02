import os,sys,ctypes as c
os.environ.setdefault("EGL_PLATFORM","surfaceless")
os.environ.setdefault("LIBGL_ALWAYS_SOFTWARE","1")
E=c.CDLL("libEGL.so.1")
def bind(lib,name,ret,*args):
 f=getattr(lib,name);f.restype=ret;f.argtypes=args;return f
p=c.c_void_p;i=c.c_int;u=c.c_uint;U=c.c_uint
d=bind(E,'eglGetDisplay',p,p)(None)
major=i();minor=i()
if not bind(E,'eglInitialize',u,p,c.POINTER(i),c.POINTER(i))(d,c.byref(major),c.byref(minor)):
 print('EGL unavailable',hex(bind(E,'eglGetError',i)()));raise SystemExit(2)
print('EGL',major.value,minor.value)
assert bind(E,'eglBindAPI',u,u)(0x30a0)
attrs=(i*13)(0x3033,1,0x3040,0x40,0x3024,8,0x3023,8,0x3022,8,0x3021,8,0x3038)
conf=p();num=i()
assert bind(E,'eglChooseConfig',u,p,c.POINTER(i),c.POINTER(p),i,c.POINTER(i))(d,attrs,c.byref(conf),1,c.byref(num)) and num.value
surf=bind(E,'eglCreatePbufferSurface',p,p,p,c.POINTER(i))(d,conf,(i*5)(0x3057,1,0x3056,1,0x3038))
ctx=bind(E,'eglCreateContext',p,p,p,p,c.POINTER(i))(d,conf,None,(i*3)(0x3098,3,0x3038))
assert ctx and surf
assert bind(E,'eglMakeCurrent',u,p,p,p,p)(d,surf,surf,ctx)
G=c.CDLL('libGLESv2.so.2')
print(bind(G,'glGetString',c.c_char_p,u)(0x1f02))
import glob
create=bind(G,'glCreateShader',u,u);source=bind(G,'glShaderSource',None,u,i,c.POINTER(c.c_char_p),c.POINTER(i));compile_=bind(G,'glCompileShader',None,u);get=bind(G,'glGetShaderiv',None,u,u,c.POINTER(i));log=bind(G,'glGetShaderInfoLog',None,u,i,c.POINTER(i),c.c_char_p)
out=[]
for name in sorted(glob.glob(os.path.join(sys.argv[1],'matter-*.frag'))):
 sh=create(0x8b30)
 code=open(name,'rb').read();arg=c.c_char_p(code);length=i(len(code));source(sh,1,c.byref(arg),c.byref(length));compile_(sh)
 ok=i();get(sh,0x8b81,c.byref(ok))
 if not ok.value:
  n=i();get(sh,0x8b84,c.byref(n));err=c.create_string_buffer(n.value+1);log(sh,n.value,None,err);print(name,err.value.decode())
 else:print(name,'PASS')
 out.append(ok.value)
assert all(out) and len(out)==(int(sys.argv[2]) if len(sys.argv)>2 else 16)

