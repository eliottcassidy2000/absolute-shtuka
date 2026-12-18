# Critical primitive thresholds telescope along shared-depth rays

The [laminar threshold formula](https://github.com/eliottcassidy2000/math/blob/fe921455428ba78948fa72861e92f8c8d6765bda/research/frobenius-witt-arbitrary-cluster-tree-laminar-zonotope.md) gives an exact subtraction for primitive coefficients. At criticality that subtraction can be summed completely along the direction where every named threshold increases together. This removes the unbounded ray before estimating the remaining height loss.

Use the three-coordinate, one-plane-per-node model with g=3d/2 distinct integral nodes, d even. Write V_S for the sum of pairwise bracket valuations in S. Put
```
D(t)=max_(|S|<=d) [sum_(i in S)t_i−V_S],
D_d(t)=max_(|S|=d) [sum_(i in S)t_i−V_S],
E(t)=2 sum_i t_i−3D(t),   Einf(t)=2 sum_i t_i−3D_d(t).
```
Let rho=1−q^(-2), and write j(u) for the number of positive coordinates of u. Every nonnegative integral threshold lies on a unique ray u+n·1 with min u=0 and n>=0. Its complete contribution to the primitive integral, summed over n, is exactly
```
rho^g [q^Einf(u)−q^E(u)]
 + rho^j(u) q^E(u) [1−q^(-3[d + D((u−1)_+)−D(u)])].
```
Both terms are nonnegative. There is no finite cutoff approximation here.

## Proof

Expand each weight q^(2v) as 1+rho Σ_(1<=t<=v) q^(2t). The primitive probability at t is q^(-3D(t))−q^(-3d−3D((t−1)_+)). For n>=1 every coordinate is positive and (t−1)_+=u+(n−1)·1. Because 2g=3d, the contribution is exactly rho^g times the difference q^E(u+n·1)−q^E(u+(n−1)·1). The exponent E is nondecreasing along the ray: every subset slope in D is at most d. Eventually the size-d subsets dominate and E is identically Einf(u). The ray therefore telescopes. The n=0 term is the second term displayed separately. Nonnegative summation justifies grouping rays.

## Uniform upper bound by a projected zonotope

The complete ray contribution is at most q^Einf(u), since rho^g<=rho^j(u)<=1 and both terms are bounded by their respective plain masses. On the size-d hypersimplex, the convex envelope of V_S is the same clade-wise piecewise-linear sum as in the laminar proof: the common-phase interval sampler now selects exactly d names. At alpha_i=2/3 the maximizing set of Einf in real threshold space is consequently Z+R·1, with Z the clade slope zonotope. This follows by taking its subgradient in the affine hyperplane of the hypersimplex, where a normal component along 1 is unrestricted.

Normalize by subtracting the minimum coordinate, or equivalently project to the lattice quotient Z^g/Z·1. The usual finite-normal distance-to-face bound from the laminar proof now applies in that quotient, and rounding the integral clade generators still gives nearby lattice points. Thus the full critical primitive slope is at most a constant depending only on q,g times q^Emax times the lattice-point count in the projected zonotope. The ray formula remains exact if this upper bound is not sharp.

For a uniform cluster containing all the nodes the only possible free generator is the indicator of the whole set; its projection is zero. For the saturated two-triple bank the projected indicators are negatives of each other, so the relevant lattice interval has length c_1+c_2 rather than area c_1 c_2. These are exactly the missing depth powers seen in the direct local calculations. In fact a matching lower bound holds. Take any maximizing representative u with min u=0. Use the following dichotomy instead of bounding the n=0 term alone. If D(u)>D_d(u), the first ray term is at least rho^g(1−q^(-3))q^Einf(u) since the gap is integral. If D(u)=D_d(u), a size-d subset with positive thresholds might lose all d at n=0. However at a projected maximizer u the supporting relation at alpha has all coordinates strictly between 0 and 1: a convex combination of maximizing size-d subsets has expectation alpha. Hence some maximizing size-d subset contains the named zero coordinate. Clipping costs at most d−1 on this subset, proving the desired bound at projected maximizers, which is all that is required. Thus every projected maximizing lattice point contributes at least rho^g(1−q^(-3))q^Emax, and the upper bound is sharp up to constants depending only on q,g. This is a full critical primitive local slope estimate, not a global height estimate.
