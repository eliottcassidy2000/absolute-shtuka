"""Finite replay for Frobenius transport on measured-lattice charts.

Works in F_81 = F_3[x]/(x^4+x+2), no external dependencies.
It checks the finite-linear-algebra control, not the Lean proof archive.
"""
from itertools import product
from random import Random

P = 3
DEG = 4
MOD = (2, 1, 0, 0, 1)
SIZE = 81

def rem(poly, divisor):
    f = list(poly)
    for j in range(len(f)-1, len(divisor)-2, -1):
        c = f[j] % P
        for i, d in enumerate(divisor):
            f[j-len(divisor)+1+i] = (f[j-len(divisor)+1+i]-c*d) % P
    return f[:len(divisor)-1]

assert all(any(rem(MOD, (*c,1))) for n in (1,2)
           for c in product(range(P), repeat=n))

D = [tuple(x//(P**j)%P for j in range(DEG)) for x in range(SIZE)]
def enc(v):
    return sum(x*(P**i) for i,x in enumerate(v))
def mult(a,b):
    c=[0]*(2*DEG-1)
    for i,u in enumerate(D[a]):
        for j,v in enumerate(D[b]):
            c[i+j]=(c[i+j]+u*v)%P
    return enc(rem(c,MOD))

add=[[enc([(u+v)%P for u,v in zip(D[a],D[b])]) for b in range(SIZE)] for a in range(SIZE)]
mul=[[mult(a,b) for b in range(SIZE)] for a in range(SIZE)]
neg=[enc([(-j)%P for j in D[a]]) for a in range(SIZE)]
inv=[None]+[row.index(1) for row in mul[1:]]
sigma=[mul[mul[a][a]][a] for a in range(SIZE)]
assert len(set(sigma))==SIZE
assert all(sigma[sigma[sigma[sigma[a]]]]==a for a in range(SIZE))
f9=[a for a in range(SIZE) if sigma[sigma[a]]==a]
assert len(f9)==9 and sum(sigma[a]==a for a in f9)==3

def rref(rows,n):
    basis={}
    for row in rows:
        v=list(row)
        for j in range(n):
            if not v[j]:
                continue
            if j not in basis:
                basis[j]=[mul[inv[v[j]]][x] for x in v]
                break
            b=basis[j]
            c=neg[v[j]]
            v=[add[x][mul[c][y]] for x,y in zip(v,b)]
    for j in sorted(basis,reverse=True):
        for k in sorted(x for x in basis if x<j):
            c=neg[basis[k][j]]
            basis[k]=[add[x][mul[c][y]] for x,y in zip(basis[k],basis[j])]
    return tuple(tuple(basis[j]) for j in sorted(basis))

def image(t,rows):
    result=[]
    for row in rows:
        v=[]
        for z in t:
            a=0
            for x,y in zip(z,row):
                a=add[a][mul[x][y]]
            v.append(a)
        result.append(tuple(v))
    return tuple(result)

def twist(rows):
    return tuple(tuple(sigma[x] for x in row) for row in rows)

def d(a,b,n):
    return 2*len(rref(a+b,n))-len(rref(a,n))-len(rref(b,n))

rng=Random(317877)
n=5
for _ in range(256):
    charts=[]
    for _ in range(2):
        base=rref([tuple(rng.randrange(3) for _ in range(4)) for _ in range(3)],4)
        t=tuple(tuple(rng.randrange(SIZE) for _ in range(4)) for _ in range(n))
        C=rref(image(t,base),n)
        Cs=rref(image(twist(t),base),n)
        assert Cs==rref(twist(C),n)
        assert len(Cs)==len(C)
        E=rref(C+C,n)
        assert rref(twist(E),n)==Cs
        charts.append((C,Cs))
    (C,Cs),(D_,Ds)=charts
    assert d(C,D_,n)==d(Cs,Ds,n)

for a in range(SIZE):
    line=((1,a),)
    Fline=twist(line)
    assert d(line,Fline,2)==(0 if sigma[a]==a else 2)
    assert (twist(Fline)==line)==(a in f9)
print("512 generated charts; 256 pair distances; 81 marked lines")
