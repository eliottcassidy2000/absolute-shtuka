# Quadratic corrections cannot attain the nearest radial repair over F32

The [additive repair census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a2c3b774f16c07dd60d2a15268652898d9dc4a76/research/euclid-project11-radial-translation-additive-repair-penalty.md) asks whether a quadratic correction on the binary quotient can recover the whole gap. **No:** for each of the 480 admissible degree-31 radial registers, every quadratic quotient correction misses at least one of that register's uniquely best square labels. This rules out 500 edits (the unrestricted optimum) even if the quadratic repair is not required to commute with Frobenius. The exact best quadratic cost is not determined.

An equivariant repair is fixed by its output on representatives of F_32²/F_2²; choose the representative with both constant bits zero. This identifies the quotient with F_2^8. A quadratic correction to any additive pinned retraction is exactly an output on this representative set whose two coordinate functions have algebraic degree at most two. Their 37 possible coefficients are indexed by constant, single coordinates and unordered coordinate pairs. Whenever a square has a unique maximum among its corrected labels, equality in the unrestricted repair bound forces the output at its representative to equal that maximum label. These are linear equations with two-bit right-hand sides. A single inconsistent equation in either bit suffices. Squares with tied maxima are not required for the test.

The exact census is 360 inconsistencies at unrestricted cost 500 and 120 at cost 510, with no consistent systems. The relevant object is the labeled quotient matrix: a histogram of majority sizes alone cannot detect this obstruction. The model is finite point transport, not absolute descent.

## Standalone Python replay

```python
from collections import Counter

def mul(a,b):
    z=0
    for j in range(5):
        if b>>j&1: z ^= a<<j
    for j in range(8,4,-1):
        if z>>j&1: z ^= 37<<(j-5)
    return z

def power(a,n):
    ans=1
    while n:
        if n&1: ans=mul(ans,a)
        a=mul(a,a); n>>=1
    return ans

orb={}
n_orb=0
for r in range(2,32):
    if r in orb: continue
    z=r
    while z not in orb:
        orb[z]=n_orb; z=mul(z,z)
    n_orb+=1

squares=[]
rows=[]
for i in range(256):
    x,y=(i>>4)<<1,(i&15)<<1
    s=[]
    for d in range(4):
        a,b=x^(d&1),y^(d>>1)
        if not a: s.append((-1,2 if b else 0,d)); continue
        r=mul(b,power(a,30))
        s.append((-1,1 if r==0 else 3,d) if r<2 else (orb[r],0,d))
    squares.append(s)
    mon=[1]+[(i>>j)&1 for j in range(8)]
    mon += [((i>>j)&1)*((i>>k)&1)
            for j in range(8) for k in range(j+1,8)]
    rows.append(sum(b<<j for j,b in enumerate(mon)))

hist=Counter()
for c in range(4**n_orb):
    colors=[(c>>(2*j))&3 for j in range(n_orb)]
    if any(colors.count(i)%2==0 for i in range(4)): continue
    total=0; piv={}; consistent=True
    for a, sq in zip(rows,squares):
        counts=[0]*4
        for o,pin,d in sq:
            counts[(pin if o<0 else colors[o])^d]+=1
        m=max(counts); total+=m
        if not consistent or counts.count(m)!=1: continue
        b=counts.index(m)
        while a:
            k=a.bit_length()-1
            if k not in piv:
                piv[k]=(a,b)
                break
            x,y=piv[k]; a^=x; b^=y
        else:
            if b: consistent=False
    hist[1024-total,consistent]+=1

assert hist=={(500,False):360,(510,False):120}
```
