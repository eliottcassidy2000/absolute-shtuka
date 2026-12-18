# An exact size–support tradeoff for the odd-prime deletion defect

The [finite-prime trace gluing](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4754da6af41c40270216d1afd5fb29718ad974fd/sources/witt-odd-trace-finite-prime-gluing-and-integral-sign-obstruction.md) introduces an extra bad prime because it fixes the single-deletion signs at the prescribed odd places. The same obstruction has a quantitative optimum when the only local specifications are those diagonal signs (one loss). It supplies a lower-bound filter with any additional off-diagonal or deeper-loss constraints.

Let P be an integral idempotent of positive rank r on n names. Suppose its single-deletion determinants
```
delta_i = 1−P_ii
```
are 1 modulo M, where M≥3 is a specified odd modulus (one can take the product of the marked odd primes). Then r=Mk for a positive integer k. Put c_i=(1−delta_i)/M, so sum_i c_i=k. A defective name is one with a nonunit single-deletion determinant; for M≥3 this is precisely c_i≠0. Every defective determinant has absolute value at least M−1 and only primes outside M can divide it.

## Exact support versus height

Assume n≥r+1, which is necessary since a full-rank idempotent would be the identity. Among all such projections with at most B defective names (B≥1), the least possible largest absolute single-deletion determinant is
```
M ceil(k/B) − 1 .
```
Equivalently under height cap H≥M−1, the exact minimum defective-name count is ceil(k / floor((H+1)/M)). If the cap is below M−1 there is no projection.

For the lower bound each positive c_i is at most floor((H+1)/M); the sum of the positive c_i is at least k. For sharpness, partition k into at most B nonnegative named parts, as evenly as possible. This yields integral delta_i=1−M c_i with sum n−r. Every such list can be realized with a simple projector. Use a core of r+1 sites, place all the nonzero c_i there, and put Q_core=1 times the row of core delta_i, in outer-product notation. That row sums to one, so Q_core is a rank-one idempotent. Take P_core=I−Q_core, pad by zero on the other sites, and factor P through an integer basis of its image to obtain the precommitted matrix pair. The construction matches the prescribed single-deletion residues exactly; it is not constrained to match the entire local cyclic matrices.

## Minimum total deletion index

As a separate objective, the least possible product of the absolute single-deletion determinants is
```
r−1                            for M≥5;
min(r−1,2^k)                    for M=3.
```
(For M=3 the only strict improvement on concentrating at one name is k=2. At k=3 both optima tie.) Units contribute one to this product.

Negative c_i only increase the product and force the positive c_i to sum to at least k. For M≥5, (Ma−1)(Mb−1)≥M(a+b)−1 for all positive integers a,b; subtracting the right side gives M²ab−2M(a+b)+2, whose minimum is at a=b=1. Thus concentrating the positive mass yields the lower bound. At M=3 the same merge inequality works unless both a,b are one. If any part is at least two, merge everything into that part. If all are one, the product is at least 2^k. Concentration and all-ones partitions both fit in the above rank-one complementary core, proving equality.

## How this helps and what it does not solve

In an actual finite-prime trace bank with full local orientations fixed the formulas are lower bounds, not promises of attainable height. For example an odd bank product M forces a single-deletion determinant of height at least M−1, even if ample space is available. Conversely, if a single-deletion defect may occur only at a few named sites, the necessary height grows by the exact quotient of the trace budget. This distinguishes the size of the unavoidable arithmetic defect from merely knowing that some bad prime exists. No integral rank-eight three-erasure bank, cross-prime Frobenius transport, or common frame for the Lean witness is constructed.
