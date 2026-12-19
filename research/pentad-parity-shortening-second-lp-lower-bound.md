# Shortened-code LP bound for universal pentad parity banks

A universal repair of r original binary coordinates needs at least **(2000/2263−o(1))r ≈ 0.88378r** additional parity rows. This improves the [four-disjoint-support Hamming collision bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4c782e5fe3fd69c868c9a4341d635ca393df1971/research/heraclitus-five-face-parity-systematic-disjoint-support.md). The model is unchanged: parity rows and five-face repairs, not arbitrary integral rows or an absolute shtuka.

Let t be the number of additional rows. By the systematic-code equivalence in that note, it suffices to force four nonzero codewords of disjoint supports in the binary linear code of length n=r+t and codimension t. Shorten the code to any prescribed remaining m positions, setting the other coordinates to zero. Its dimension is at least m−t, even after the deleted positions include parity coordinates. Find a short nonzero word in the shortened code, delete its whole support, and repeat three times. If more than t coordinates remain, they support a fourth nonzero word.

Use the [second McEliece–Rodemich–Rumsey–Welch bound](https://authors.library.caltech.edu/records/3mas1-6h321) as the short-word engine, rather than the elementary subset collision. For a binary code of positive asymptotic rate and relative distance at least δ∈(0,1/2), its asymptotic rate is at most
```
1 + G(v²) − G(v²+2δv+2δ),    0≤v≤1−2δ,
G(x) = H₂((1−√(1−x))/2).
```
If initially n≥2.1315t, use a subset of floor(2.1315t) coordinates. At each line use at most floor(u t) remaining positions, with length u t+O(1), and set δ=w/u:
```
 length u         weight budget w    LP v      rate floor       rate upper bound
 2.1315           0.3597             0.226     0.530846821      0.530746824
 1.7718           0.3754             0.309     0.435602212      0.435464116
 1.3964           0.3958             0.433     0.283872815      0.283546467
```
All differences are strict. If a stage had no word of weight at most w t+O(1) along infinitely many t, the shortened family of rate at least 1−1/u+o(1) would violate the asymptotic bound. Thus each budget holds for all sufficiently large t; rounding in the row lengths can cost only O(1) through all three stages. The final remaining length is at least 1.0006t−O(1), so a fourth word exists. Since n/t=r/t+1, universality forces t≥(2000/2263−o(1))r. The case of bounded t and unbounded r already gives disjoint words by grouping equal parity-check columns.

## Rational comparison certificate

This verifies the strict inequalities, without depending on numerical optimization. Use the first 24 terms of the atanh series for log, with a bounded tail; an exact integer square root brackets G's argument.
```python
from fractions import Fraction as F
from math import isqrt
D=10**12

def ln_near_one(x):
    z=(x-1)/(x+1)
    assert 0 <= z <= F(1,3)
    lo=2*sum((z**(2*j+1)/F(2*j+1) for j in range(24)),F(0))
    return lo, lo+2*z**49/(49*(1-z*z))

L2,U2=ln_near_one(F(2))
def log2_negative(x):
    assert 0 < x <= 1
    k=0
    while x < 1:
        x*=2; k+=1
    lo,hi=ln_near_one(x)
    return lo/U2-k,hi/L2-k

def entropy(x):
    if x==0 or x==1: return F(0),F(0)
    a,b=log2_negative(x); c,d=log2_negative(1-x)
    return -x*b-(1-x)*d,-x*a-(1-x)*c

def G(x):
    X=(1-x)*D**2
    j=isqrt(X.numerator//X.denominator)
    a=max(F(0),(1-F(j+1,D))/2)
    b=(1-F(j,D))/2
    return entropy(a)[0],entropy(b)[1]

for U,W,V in [(21315,3597,2260),(17718,3754,3090),(13964,3958,4330)]:
    u,w,v=F(U,10000),F(W,10000),F(V,10000)
    delta=w/u
    assert 0<=v<=1-2*delta
    assert 1+G(v*v)[1]-G(v*v+2*delta*v+2*delta)[0] < 1-1/u
assert 21315-3597-3754-3958>10000
```

The archive parallels are [dual-face fault certificates](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md), [charging only the paid pivots](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/adaptive-pivot-charging/README.md), and [sparse exception charging](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/sparse-exception-charging/README.md). Here the charged item is the **entire** codeword support, and the same redundancy budget survives all three shortenings.
