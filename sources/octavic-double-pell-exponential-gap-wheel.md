# A marked Pell wheel leaves no second positive fourth-lift address below 10^12800

Start with [the exact double Pell criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/810a19cb4e4019c5c8e0dbabe14e284825f84ad3/sources/octavic-positive-fourth-lift-exact-double-pell-criterion.md): beta=8k, 8k²−7a²=1 and 16k−9=7b² with k,a,b positive. Then beta=8 works, and any next solution must occur at Pell index at least 8,820 (in particular beta>10^12800). This is a finite but rigorous gap, not a classification of all solutions.

All positive solutions to 8k²−7a²=1 come from (1,1) by iterating (k,a)→(15k+14a,16k+15a). Its determinant is one and it preserves the equation. For k≥6, the inverse has both coordinates positive and decreases k: from a²/k²=(8−1/k²)/7 one gets a/k>16/15 and a/k<15/14, and a>k. No k=2,3,4,5 solves it (check (8k²−1)/7); descent proves the orbit is exhaustive.

For the b equation, at each listed prime keep the indices on the periodic orbit where 16k−9 is seven times a square, including zero. Intersect these index congruences exactly. The primes in order are 41,19,3,103,73,71,89,43,17; the combined modulus is 792540, with 256 residues, and first positive residue 8820. The orbit is periodic with no preperiod by determinant one. Also k_{i+1}≥29k_i since a_i≥k_i. Integer exponentiation then certifies k_8820≥29^8820>10^12800.

```python
from math import lcm
primes=(41,19,3,103,73,71,89,43,17)
M,A=1,{0}
for p in primes:
    square={7*i*i%p for i in range(p)}
    k=a=1
    j=0
    S=set()
    while True:
        if (16*k-9)%p in square: S.add(j)
        k,a=(15*k+14*a)%p,(16*k+15*a)%p
        j+=1
        if (k,a)==(1,1): break
    L=lcm(M,j)
    A={x+y for x in A for y in range(0,L,M) if (x+y)%j in S}
    M=L
assert (M,len(A),min(A-{0}))==(792540,256,8820)
assert 29**8820>10**12800
```

This preserves the same Pell orbit across all modular rows, not just independent solvability of the two equations. Modular wheels alone leave many admissible index classes.
