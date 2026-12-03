import json, sys, time
from cube import *
from patterns import PATTERNS
import kociemba
# cubie definitions: corner/edge positions as sets of slot indices
def cubies():
    groups = {}
    for i,(p,nv) in enumerate(SLOTS):
        groups.setdefault(p, []).append(i)
    corners = [tuple(v) for p,v in groups.items() if sum(map(abs,p))==3]
    edges = [tuple(v) for p,v in groups.items() if sum(map(abs,p))==2]
    centers = [tuple(v) for p,v in groups.items() if sum(map(abs,p))==1]
    return corners, edges, centers
CORNERS, EDGES, CENTERS = cubies()
def track(alg):
    """apply alg to a labelled cube (each slot labelled by its own index)"""
    return apply(list(range(54)), alg)   # st[dst] = src slot
def ud_ref(slots):  # reference sticker for orientation: U/D sticker for corners; U/D else F/B for edges
    for i in slots:
        if SLOTS[i][1][1]!=0: return i
    for i in slots:
        if SLOTS[i][1][2]!=0: return i
def perm_info(st, pieces):
    where = {}  # piece index at dest -> piece index source
    ori = []
    for di,d in enumerate(pieces):
        srcs = set(st[i] for i in d)
        si = next(k for k,p in enumerate(pieces) if set(p)==srcs)
        where[di]=si
        # orientation: position of source ref sticker relative to dest ref
        ref_src = ud_ref(pieces[si])
        dst_slot = next(i for i in d if st[i]==ref_src)
        if len(d)==3:
            # twist count: 0 if on ref slot; else 1/2 by cyclic order around corner
            ref_dst = ud_ref(d)
            if dst_slot==ref_dst: o=0
            else:
                # determine clockwise: use cross product ordering
                p = SLOTS[d[0]][0]
                def ang(i):
                    n=SLOTS[i][1]; return n
                a=SLOTS[ref_dst][1]; b=SLOTS[dst_slot][1]
                cx=(a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0])
                dot=sum(cx[k]*p[k] for k in range(3))
                o = 1 if dot<0 else 2
        else:
            o = 0 if dst_slot==ud_ref(d) else 1
        ori.append(o)
    return where, ori
def cycles(where, ori, mod):
    seen=set(); res=[]
    for s in range(len(where)):
        if s in seen: continue
        c=[s]; seen.add(s); n=where[s]
        while n!=s: c.append(n); seen.add(n); n=where[n]
        tw = sum(ori[i] for i in c)%mod
        res.append((len(c), tw))
    return res
def order(alg):
    st=list(range(54)); n=0
    p=apply(list(range(54)),alg)
    cur=list(range(54))
    while True:
        cur=[cur[p[i]] for i in range(54)]; n+=1
        if cur==list(range(54)): return n
def kstring(st):
    # centers are fixed for face-turn algs
    cmap={st[9*i+4]:f for i,f in enumerate(FACES)}
    return ''.join(cmap[c] for c in st)
def metrics(alg):
    mv=parse(alg)
    htm=len(mv); qtm=sum(2 if n==2 else 1 for f,n in mv)
    return htm,qtm
import subprocess
def ksolve(ks, d, timeout=25):
    try:
        r=subprocess.run([sys.executable,'-c',f"import kociemba;print(kociemba.solve('{ks}',max_depth={d}))"],capture_output=True,text=True,timeout=timeout)
    except subprocess.TimeoutExpired:
        return None
    return r.stdout.strip() or None
def short_solution(st):
    ks=kstring(st)
    best=ksolve(ks,24)
    while best:
        n=len(best.split())
        if n<=1: break
        nxt=ksolve(ks,n-1)
        if not nxt: break
        best=nxt
    return best
out=[]
for key,ja,en,alg in PATTERNS:
    st=apply(SOLVED,alg)
    lab=track(alg)
    cw,co=perm_info(lab,CORNERS); ew,eo=perm_info(lab,EDGES)
    cc=cycles(cw,co,3); ec=cycles(ew,eo,2)
    htm,qtm=metrics(alg)
    t=time.time(); sol=short_solution(st); dt=time.time()-t
    gen=invert(sol) if sol else None
    if gen: assert apply(SOLVED,gen)==st
    out.append(dict(key=key,ja=ja,en=en,alg=alg,htm=htm,qtm=qtm,state=''.join(st),
        order=order(alg),corner_cycles=cc,edge_cycles=ec,
        two_phase=gen, two_phase_htm=len(gen.split()) if gen else None))
    print(en, htm, '->', out[-1]['two_phase_htm'], 'order',out[-1]['order'], 'C',cc,'E',ec, f'{dt:.1f}s', flush=True)
json.dump(out, open('analysis.json','w'), ensure_ascii=False, indent=1)
