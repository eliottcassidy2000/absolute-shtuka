# One missed Gaussian branch: the exact false-pass probability

The [all-pass branch-cube law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4c602c8c384b82aa54e772e0a5a8ef047951d365/sources/gaussian-branch-hypercube-all-pass-and-fourth-moment.md) is an exact height calculation on one common rational frame per sign-word. What if one named frame is not checked? Fix d≥2 switchable split primes, and let a branch pass when its normalized height falls in the common angular interval of length λ, with 0<λ≤1/2. The normalized height function is the one from the [common two-anchor model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/117eb7f3c39afda9dbfbb8503cdf5446eb943bc0/sources/two-anchor-gaussian-two-place-branch-height-and-reserve.md). The formulas below apply when the height test gives a single such interval, in particular to the median.

In limiting density along each positive-step linear sequence of rungs,

    P(all pass)                    = 2^d λ^(d+1)/(d+1)!
    P(exactly one named fails)     = 2 λ^(d+1)/[(d−1)(d+1)!]
    P(exactly one anywhere fails) = 2/(d−1) · P(all pass).

The second probability means all other named branches pass. Thus the false-pass rate of checking all but one, *conditioned on getting all positive reports*, is exactly **2/[2^d(d−1)+2]**, independent of the cap within this interval range. For d=3 at the median, all eight pass on 1/48 of rungs, exactly seven pass on another 1/48, and the conditional false-pass rate of seven specified reads is 1/9. The full eight-angle law is not needed to compute this error rate.

## Proof, including the wrap check

The Gaussian valuations argument in the linked notes gives independent Haar variables X,Z_1,...,Z_d on the circle of length one. The vertex S reads X+Σ_(i∈S) Z_i. Reflect coordinates so that the unqueried vertex is the full set. Translate the accepted interval to [0,λ]. Each singleton and the empty vertex are observed, so each increment has a unique representative w_i in [−λ,λ], up to measure-zero ambiguity. Every edge in the surviving cube has this same real difference in its respective direction, and the proper subsets are connected from the empty vertex by monotone paths. Thus all observed positions lift to a single real affine function.

If signs are mixed, the two real extrema are already observed. A zero increment also keeps any missing extremum in the observed set. A unique missed vertex therefore requires all increments to have the same strict sign. For the positive orthant, write S=Σw_i and m=min w_i. The observed spread is S−m; the full spread is S. For a fixed increment vector, the extra admissible starting length is (λ−S+m)_+−(λ−S)_+. There is no circular rescue: the missing value lies at most λ+m above zero, and the observed spread guarantees (d−1)m≤λ, hence λ+m≤1. Reflection gives the other orthant.

To integrate the extra length, select the uniquely smallest coordinate (d choices) and set every other w_i=m+z_i. Then S−m=(d−1)m+Σz_i. Rescaling m gives the ordinary d-dimensional simplex integral multiplied by d/(d−1). Subtract the unpunctured simplex integral: the difference per orthant is λ^(d+1)/[(d−1)(d+1)!]. This also shows why a coherent sign restriction appears only for the missed-vertex event, not for all-pass.

## Finite replay

Over the odd cyclic alphabet Z/N, use the accepted interval 0,...,q−1 with 2(q−1)<N. Choose independently a,w_1,...,w_d mod N. The identical affine-lift proof applies. The exact counts (divide by N^(d+1) for probabilities) are

    A = Σ_w max(q − Σ|w_i|, 0)
    E = Σ_(w_i all strictly positive or all strictly negative)
                [max(q − Σ|w_i| + min|w_i|, 0) − max(q − Σ|w_i|, 0)],

where each w_i ranges over 1−q,...,q−1. For A the sum also equals Σ_j 2^j binom(d,j) binom(q,j+1): pick j nonzero increments, their signs, and count their positive magnitudes with the allowed starting positions. Direct enumeration of every tuple, comparing against these formulas, gives this replay for q=(N+1)/2:

| d | N=5 (A,E) | N=7 | N=9 | N=11 |
|--:|--:|--:|--:|--:|
| 2 | (19,8) | (44,20) | (85,40) | (146,70) |
| 3 | (33,2) | (96,8) | (225,22) | (456,48) |
| 4 | (51,0) | (180,2) | (501,10) | (1182,30) |

A separate [tournament affine-cube test](https://github.com/eliottcassidy2000/math/blob/4a9b9ce6252490b9aea2369e4dc850cbf20e4918/05-knowledge/results/radix_three_shields_20261116/CUBE.md) distinguishes single-arc controls from multi-arc settings. The transfer here is only the distinction between controls and measured corners: signed Gaussian increments are genuine affine coordinates after a no-wrap certificate; additive Hamilton-path increments for independent arc flips do not come for free. The theorem concerns the fixed two-anchor Gaussian model, not a universal geometric descent or an assertion about unmarked frames.
