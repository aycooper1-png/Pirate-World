# every script or style that changed against origin/main gets a higher ?v=
import re,subprocess
g=lambda *a:subprocess.run(['git',*a],cwd='/tmp/join',capture_output=True,text=True).stdout
old=g('show','origin/main:next/index.html');p='/tmp/join/next/index.html';s=open(p).read()
ch=[l[5:] for l in g('diff','--name-only','origin/main').split('\n') if l.startswith('next/')]
for f in ch:
    m=re.search(re.escape('"'+f)+r'\?v=(\d+)',s);o=re.search(re.escape('"'+f)+r'\?v=(\d+)',old)
    if m and o and int(m[1])<=int(o[1]):
        s=s.replace('"%s?v=%s"'%(f,m[1]),'"%s?v=%d"'%(f,int(o[1])+1));print('raised',f)
open(p,'w').write(s)
