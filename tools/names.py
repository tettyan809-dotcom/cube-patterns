from cube import *
from patterns import PATTERNS
import importlib.util,sys
src=open('analyze.py').read().split('import subprocess')[0]
exec(src)
def pname(slots):
    return ''.join(sorted({FACES[i//9] for i in slots}, key=lambda f:'UDFBRL'.index(f)))
for k,j,e,a in PATTERNS:
    lab=track(a)
    out=[]
    for pieces,mod in ((CORNERS,3),(EDGES,2)):
        w,o=perm_info(lab,pieces)
        seen=set()
        for s in range(len(pieces)):
            if s in seen: continue
            c=[s]; seen.add(s); n=w[s]
            while n!=s: c.append(n); seen.add(n); n=w[n]
            tw=sum(o[i] for i in c)%mod
            if len(c)>1 or tw: out.append('('+' '.join(pname(pieces[i]) for i in c)+')'+(f'^{tw}' if tw else ''))
    print(e, ' '.join(out))
