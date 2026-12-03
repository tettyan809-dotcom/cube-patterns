"""Bidirectional search in slice-turn metric (face + slice moves), modulo whole-cube orientation."""
import json, itertools
from cube import *
from patterns import PATTERNS
AX={'R':(0,2),'M':(0,1),'L':(0,0),'U':(1,2),'E':(1,1),'D':(1,0),'F':(2,2),'S':(2,1),'B':(2,0)}
MOVES=[(f+s,move_perm(f,n),AX[f]) for f in "RMLUEDFSB" for s,n in (("",1),("2",2),("'",3))]
# 24 rotations
ROTS=[]
seen=set()
for seq in itertools.product(['','x','x2',"x'",'z',"z'"],['','y','y2',"y'"]):
    a=' '.join(t for t in seq if t)
    p=list(range(54)); p=apply(p,a) if a else p
    key=tuple(p[i*9+4] for i in range(6))
    if key not in seen: seen.add(key); ROTS.append(p)
assert len(ROTS)==24
CEN=[i*9+4 for i in range(6)]
def norm(st):
    for p in ROTS:
        t=[st[p[i]] for i in range(54)]
        if all(t[c]==FACES[k] for k,c in enumerate(CEN)): return ''.join(t)
def ok(prev,ax):
    if prev is None: return True
    return not (ax[0]==prev[0] and ax[1]<=prev[1])
def expand(st,depth):
    res={norm(st):(0,[])}
    frontier=[(st,[],None)]
    for d in range(1,depth+1):
        nf=[]
        for s,path,prev in frontier:
            for name,p,ax in MOVES:
                if not ok(prev,ax): continue
                t=[s[p[i]] for i in range(54)]
                k=norm(t)
                if k not in res:
                    res[k]=(d,path+[name]); nf.append((t,path+[name],ax))
        frontier=nf
    return res
ROTSTR=[]
_seen=set()
for seq in itertools.product(['','x','x2',"x'",'z',"z'"],['','y','y2',"y'"]):
    a=' '.join(t for t in seq if t)
    p=list(range(54)); p=apply(p,a) if a else p
    k=tuple(p[i*9+4] for i in range(6))
    if k not in _seen: _seen.add(k); ROTSTR.append(a)
LAB=list(range(54))
NAMES=[m[0] for m in MOVES]
def conj(rs,m):
    tgt=apply(apply(LAB,rs),m) if rs else apply(LAB,m)
    for c in NAMES:
        if (apply(apply(LAB,c),rs) if rs else apply(LAB,c))==tgt: return c
    raise Exception
D=4
if __name__!="__main__": D=0
A=expand(SOLVED,D)
print('table',len(A))
out={}
for key,ja,en,alg in PATTERNS:
    T=apply(SOLVED,alg)
    B=expand(T,D)
    best=None
    for k,(db,pb) in B.items():
        if k in A:
            da,pa=A[k]
            if best is None or da+db<best[0]: best=(da+db,pa,pb)
    if best:
        Y=invert(' '.join(best[2])).split() if best[2] else []
        seq=None
        for rs in ROTSTR:
            Yc=[conj(rs,m) for m in Y]
            cand=' '.join(best[1]+Yc)
            if norm(apply(SOLVED,cand))==norm(T): seq=cand; break
        # verify modulo rotation
        assert norm(apply(SOLVED,seq))==norm(T), en
        out[key]={'stm':best[0],'seq':seq}
    else:
        out[key]={'stm_lb':2*D+1}
    print(en,out[key],flush=True)
if __name__=="__main__": json.dump(out,open('stm.json','w'),ensure_ascii=False,indent=1)
