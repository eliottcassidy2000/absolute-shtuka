# The last tangent length is unstable under slower window corrections

In the [rounded critical law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b03404233fe9691d38064488b422c386057d3053/sources/project03-tangent-critical-rounded-limsup-law.md) the error in h(n)=τ/n+O(n^−2) is small enough to see integer rounding. There is a different regime under a slower correction. Use favorable (decreasing) convergent steps q, put e=||qα||, c=qe→0, T=q/√c and L=floor(2√(τ/c)). Fix 0<θ<1. Suppose
```
h(n) = [τ+κ n^(−θ)+o(n^(−θ))]/n,   κ≠0,
T^(−θ) / √c → ∞
```
along the selected steps. Equivalently, c=o(q^(−2θ/(1−θ))). Then the sign of κ is decisive.

* If κ<0, eventually **no offset** sustains the rounded length L.
* If κ>0, the successful offsets at each large q have measure comparable to q T^(−1−θ), not c. They contain q disjoint intervals of radius comparable to T^(−1−θ) within O(e) of a translated q-grid, and are covered by q intervals of comparable radius. The limsup is residual but null. Its dimension is 1/[(1+θ)(1+γ/2)], where γ=liminf log(1/c)/log q, with value zero for γ=∞.

All runs are in a fixed sufficiently late tail. This is a perturbation theorem; the known O(n^−2) window is outside the dominant regime.

## Obstruction and upper cover

Write the times t_j=n+jq and the signed errors as x_j=y+(L−1−j)e, y=x_(L−1)>0. Take i=floor((L−1)/2), A=(L−1−i)e. Then i q is comparable to T, A is comparable to 1/T and (i q)A=τ+O(√c). If κ<0, for all large q the decreasing envelope g(t)=(τ−|κ|t^(−θ)/2)/t bounds h(t) for t≥i q. But g(t_i)≤g(i q)<A, so the run fails at i regardless of offset.

If κ>0, use (i q+n)(A+y)<τ+O(T^(−θ)). Subtract (i q)A, using the dominance hypothesis. The two nonnegative contributions n A and (i q)y give n=O(T^(1−θ)) and y=O(T^(−1−θ)). Group n=r+bq with 0≤r<q. Relative to the base (r+(L−1)q)α mod 1, the offset moves by at most b e+y=O(T^(−1−θ)), since e/q=1/T². This gives the claimed q-arc cover.

## Inner intervals

Use q≤n<2q and permit y between k T^(−1−θ) and 2k T^(−1−θ), for a sufficiently small fixed k>0. Uniformly across all j,
```
t_j (L−1−j)e ≤ c(j+2)(L−1−j) ≤ τ+O(√c)
t_j y ≤ C k T^(−θ).
```
The positive correction is at least a fixed positive multiple of T^(−θ), since t_j≤CT and all t_j≥q→∞. Thus all the intervals work (the principal phases tend uniformly to zero). Their centers are within O(e) of regular q-grid centers after a common translation: the variation of nα from nP/q over one q-block is at most e. By dominance e=o(T^(−1−θ)). The intervals are disjoint, and the union of every sufficiently late tail is dense. The measures are summable even without sparsifying, since q T^(−1−θ)=q^−θ c^((1+θ)/2) and convergent denominators grow at least geometrically over pairs.

## Dimension

For t above the stated dimension, q T^(-(1+θ)t) is summable by the definition of liminf and geometric growth. For t below it, infinitely many levels have inflated radius T^(-(1+θ)t) much larger than 1/q, hence their regular-grid inner intervals after inflation cover the circle. Apply the [Beresnevich–Velani mass transference principle](https://annals.math.princeton.edu/2006/164-3/p06). This gives the reverse bound without an independence assumption.
