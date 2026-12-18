# Sharp depth-uniform mixing threshold for Witt wedges

Take r independent uniform two-row planes on l>=2 named columns over O/pi^t, with common eigenvalue, and sum their wedges. Normalize the target probabilities by the uniform mass q^(-t D), D=binom(l,2). The maximum relative error is attained at the zero target. It is bounded uniformly in t **if and only if r>=l-1**. As r tends to infinity, at every t>=1 that worst-case error is
```
N_1(l) q^(-2r) + O_(l,q)(q^(-4r)),
```
uniformly in t, where N_1(l) is the number of rank-two alternating l-by-l matrices over k. At each fixed l and q this also gives a depth-uniform approach to uniformity as planes are added.

## Positive recursion on the dual side

By [the joint Fourier law](frobenius-repeated-eigenvalue-witt-pfaffian-image.md), all Fourier coefficients are nonnegative, and the triangle inequality in Fourier inversion is exact at the zero target. Write S(l,r,t) for the sum of all the coefficients, including the constant one; the maximum relative error is S−1. Put S(l,r,0)=1 and S(l,r,t)=1 when l<=1. For each s, let N_s(l) count rank-2s alternating residue matrices, with N_0=1. Set c_s=binom(l,2)−binom(l−2s,2)=s(2l−2s−1). Then
```
S(l,r,t) = S(l,r,t−1)
       + Σ_(s>=1) N_s(l) q^(-2rs) q^((t−1)(c_s−2rs))
                              S(l−2s,r,t−1).
```
To verify it, fix a residue matrix of rank 2s, put its unit block first by a unimodular congruence, and write an arbitrary lift in blocks. The lift of the unit block and the cross-block have q^((t−1)c_s) choices. A triangular congruence replaces the trailing block by its alternating Schur complement. It remains arbitrary divisible by pi; division gives precisely an alternating matrix at depth t−1. Each of the unit-block pairs contributes q^(-2rt) to the transform, and the other factors are those at depth t−1. For s=0 this is just division by pi. The count of free blocks also works with residue characteristic two.

Necessity follows from the rank-two term alone: if r<=l−2, then c_1−2r=2l−3−2r>0, and its contribution grows with depth. If r>=l−1, all c_s−2rs<0. Induct on l, sum the recursion over depth, and use the convergent geometric tails to bound S uniformly in t. For large r the first-level rank-two increment is N_1 q^(-2r). Higher ranks at depth one are O(q^(-4r)); rank-two terms at later levels carry the extra geometric factor q^(2l−3−2r), and their smaller S are uniformly bounded. All later higher-rank terms are O(q^(-4r)) as well. This proves the estimate with a constant depending only on l and q.

For four names, two planes fall below the threshold, so the relative zero-target excess can grow with depth. Three planes cross the threshold, so the density remains bounded at every precision; adding further planes drives it uniformly towards one. This distinguishes depth-uniform joint control from merely finding all target ranks or matching their marginal pair counts. It is a local finite calculation, not a global height estimate.
