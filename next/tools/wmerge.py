# wmerge.py BASE THEIRS file… : word-level merge; what both sides put in at one place is kept twice, ours first.
import re,subprocess,sys
B,T=sys.argv[1:3]
def show(r,p):return subprocess.run(['git','show',r+':'+p],capture_output=True,text=True,cwd='/tmp/join').stdout
tok=lambda s:re.findall(r'\w+|\s+|[^\w\s]',s)
def hunks(a,b):
    for n,t in((1,a),(2,b)):open(f'/tmp/h{n}','w').write('\n'.join(x.replace('\n','\x01') for x in t)+'\n')
    d=subprocess.run(['diff','-d','/tmp/h1','/tmp/h2'],capture_output=True,text=True).stdout;out=[]
    for m in re.finditer(r'^(\d+)(?:,(\d+))?([acd])(\d+)(?:,(\d+))?$',d,re.M):
        i,j,k,x,y=int(m[1]),int(m[2] or m[1]),m[3],int(m[4]),int(m[5] or m[4])
        if k=='a':out.append((i,i,b[x-1:y]))
        elif k=='d':out.append((i-1,j,[]))
        else:out.append((i-1,j,b[x-1:y]))
    return out
for p in sys.argv[3:]:
    b=tok(show(B,p));res=[];pos=0
    H=sorted([(i,j,0,t) for i,j,t in hunks(b,tok(show('HEAD',p)))]+[(i,j,1,t) for i,j,t in hunks(b,tok(show(T,p)))],key=lambda h:(h[0],h[2]))
    for i,j,w,t in H:
        if i<pos:print('OVERLAP',p,''.join(b[max(0,i-8):j+8])[:120],'|',''.join(t)[:100])
        res+=b[pos:max(pos,i)]+t;pos=max(pos,j)
    open('/tmp/join/'+p,'w').write(''.join(res+b[pos:]))
