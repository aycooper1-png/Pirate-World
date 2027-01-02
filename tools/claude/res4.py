import re
p='next/index.html';s=open(p).read()
def h(m):
    A=m[1].split('\n')[:-1];B=m[2].split('\n')[:-1];rx=re.compile(r'(?:src|href)="([^?"]*)\?v=(\d+)[^"]*"')
    v={}
    for l in A+B:
        q=rx.search(l)
        if q:v.setdefault(q[1],[]).append(int(q[2]))
    out=[];seen=set()
    for l in A+B:
        q=rx.search(l)
        if q:
            if q[1] in seen:continue
            seen.add(q[1]);x=v[q[1]];out.append(l.replace('?v='+q[2],'?v=%d'%(max(x)+(1 if len(set(x))>1 else 0))))
        elif l not in out:out.append(l);print('LINE',l[:200])
    return '\n'.join(out)+'\n'
s=re.sub(r'<<<<<<< [^\n]*\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n',h,s,flags=re.S);open(p,'w').write(s)
