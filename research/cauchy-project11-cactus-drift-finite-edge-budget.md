# Exact cactus drift premium with a fixed number of edges per cycle

[Hadamard's sharp drift law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ed5f80d0b5a89f8d650942136135840a35d3571e/research/hadamard-project11-sharp-cactus-bounded-price-drift.md) can use a different edge per active level. What if the host is fixed, for example one triangle? The [common-potential formulation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a64fb8f7edb7322179809317408d8cedd516ccc/research/cauchy-project11-mixed-depth-gain-graph-potentials.md) reduces the question to a finite edge-price problem on each cycle. All indices below are active, starting at the first level where the cycle gain fails.

## Exact finite-edge formula

Let d be the number of active levels, m the number of edges, and 0<l_i≤u_i the allowed ratio bounds between successive prices. Form 2^(d−1) normalized profiles r by taking each adjacent ratio to be l_i or u_i, starting with entry 1 and dividing the resulting vector by its sum. Let R be this list, allowing duplicates. For a subset S of active levels put
```
c(S) = min_(r in R) Σ_(j in S) r_j.
```
The sharp common/separate cost ratio on the cycle is
```
1 / min_{partitions S_1 ⊔ ... ⊔ S_k=[d], k≤m} Σ_i c(S_i).
```
In particular the worst prices can be chosen with bang-bang adjacent ratios on every edge. The formula handles unequal drift directions and all finite m; for a cactus the overall sharp ratio is the maximum over its cycles and allowed first failing levels.

**Proof.** The common optimum is the cheapest total active price on a single cycle edge, while the separate optimum takes the cheapest edge at each level. Normalize the common optimum to 1. Every edge has total at least 1, and dividing each edge's prices by its own total can only decrease the separate cost, so an extremizer may have all totals 1. On the compact polytope of normalized profiles obeying the drift constraints, the vertices are precisely the profiles in R: an inactive adjacent constraint lets the two segments be rescaled oppositely by a small amount, preserving their combined sum; conversely, specifying every ratio fixes a unique normalized profile. Fixed-ratio constraints are already active and do not affect that argument. The separate cost is the minimum over assignments of levels to named edges of a sum of assigned prices. Interchange the two minima (over assignments and over prices). For each assignment the independent edge optimizations are linear objectives on the polytope, giving c(S_i). Extra unassigned edges can duplicate a chosen profile; no depth constraints prior to the first failure are needed beyond extending a profile backwards by allowed ratios. Combining cycles at articulation vertices adds both optima.

## A triangle already has exponential premium

For constant reciprocal drift bounds 1/c,c with c>1, take d=2r active levels. Use price profiles (1,c,…,c^(2r−1)) and its reversal, and duplicate one on the third edge of a triangle. Put a unit gain around the cycle so that failure starts at the first level. The common cost is Σ_(j=0)^(2r−1)c^j and the separate cost is 2Σ_(j=0)^(r−1)c^j. Thus the ratio is **(c^r+1)/2**, with a fixed graph independent of depth. This is a lower bound on the sharp triangle premium, not an assertion that these two profiles always optimize it. The formula above gives the sharp triangle ratios for c=2 at depths 4, 6, 8 as **45/17, 63/13, 765/83**.

Exact replay for the three displayed ratios:
```python
from fractions import Fraction as F
from itertools import product

def sharp(d,m):
    N=1<<d
    costs=[F(1)]*N
    for signs in product((-1,1),repeat=d-1):
        r=[F(1)]
        for s in signs:
            r.append(r[-1]*(2 if s==1 else F(1,2)))
        z=sum(r)
        mass=[F(0)]*N
        for mask in range(1,N):
            b=mask&-mask
            mass[mask]=mass[mask^b]+r[b.bit_length()-1]
        costs=[min(x,y/z) for x,y in zip(costs,mass)]
    dp=costs[:]
    for _ in range(1,m):
        ndp=dp[:]
        for mask in range(1,N):
            b=mask&-mask
            sub=mask
            while sub:
                if sub&b:
                    ndp[mask]=min(ndp[mask],costs[sub]+dp[mask^sub])
                sub=(sub-1)&mask
        dp=ndp
    return 1/dp[-1]
assert [sharp(d,3) for d in (4,6,8)] == [F(45,17),F(63,13),F(765,83)]
```

The inverse field transport in the Lean source is not an assertion of integral descent. This result measures a finite graph selector model under an explicit price schedule.
