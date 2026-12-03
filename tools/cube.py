"""Sticker-level 3x3x3 simulator (Kociemba facelet order U R F D L B)."""
import re
FACES = "URFDLB"
NORMAL = {'U':(0,1,0),'R':(1,0,0),'F':(0,0,1),'D':(0,-1,0),'L':(-1,0,0),'B':(0,0,-1)}
def facelet_pos(f, r, c):
    if f=='U': return (-1+c, 1, -1+r)
    if f=='R': return (1, 1-r, 1-c)
    if f=='F': return (-1+c, 1-r, 1)
    if f=='D': return (-1+c, -1, 1-r)
    if f=='L': return (-1, 1-r, -1+c)
    if f=='B': return (1-c, 1-r, -1)
SLOTS = []
for f in FACES:
    for r in range(3):
        for c in range(3):
            SLOTS.append((facelet_pos(f,r,c), NORMAL[f]))
INDEX = {s:i for i,s in enumerate(SLOTS)}
def rot(v, axis, q):  # q quarter turns, positive = counterclockwise seen from +axis
    x,y,z = v
    for _ in range(q % 4):
        if axis==0: y,z = -z,y
        elif axis==1: z,x = -x,z
        else: x,y = -y,x
    return (x,y,z)
# move: (axis, layers, q)  q in ccw quarter turns about +axis
BASE = {
 'R':(0,{1},-1),'L':(0,{-1},1),'M':(0,{0},1),
 'U':(1,{1},-1),'D':(1,{-1},1),'E':(1,{0},1),
 'F':(2,{1},-1),'B':(2,{-1},1),'S':(2,{0},-1),
 'x':(0,{-1,0,1},-1),'y':(1,{-1,0,1},-1),'z':(2,{-1,0,1},-1),
 'r':(0,{0,1},-1),'l':(0,{-1,0},1),'u':(1,{0,1},-1),'d':(1,{-1,0},1),'f':(2,{0,1},-1),'b':(2,{-1,0},1),
}
def move_perm(name, n):
    axis, layers, q = BASE[name]
    perm = [0]*54  # new[dst] = old[src]
    for i,(p,nv) in enumerate(SLOTS):
        if p[axis] in layers:
            dst = INDEX[(rot(p,axis,q*n), rot(nv,axis,q*n))]
        else:
            dst = i
        perm[dst] = i
    return perm
TOKEN = re.compile(r"([URFDLBMESxyzrlufdb])(w?)(2|')?")
def parse(alg):
    out = []
    for t in alg.replace("’","'").split():
        m = TOKEN.fullmatch(t)
        if not m: raise ValueError(t)
        f, w, s = m.groups()
        if w: f = f.lower()
        n = {None:1,'2':2,"'":3}[s]
        out.append((f,n))
    return out
def apply(state, alg):
    for f,n in parse(alg) if isinstance(alg,str) else alg:
        p = move_perm(f,n)
        state = [state[p[i]] for i in range(54)]
    return state
SOLVED = [f for f in FACES for _ in range(9)]
def net(st):
    s = ''.join(st)
    F = {f: s[9*i:9*i+9] for i,f in enumerate(FACES)}
    rows = lambda f: [F[f][3*r:3*r+3] for r in range(3)]
    out = []
    for r in rows('U'): out.append('    '+r)
    for i in range(3): out.append(' '.join(rows(f)[i] for f in 'LFRB'))
    for r in rows('D'): out.append('    '+r)
    return '\n'.join(out)
def invert(alg):
    inv = []
    for f,n in reversed(parse(alg)):
        inv.append(f + {1:"'",2:'2',3:''}[n])
    return ' '.join(inv)
