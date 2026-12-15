# Sharp higher-Wasserstein stability from a shifted rank curve

Let μ,ν be distance laws on [0,1], let F_μ(h)=E_μ min(h,X) be the integrated shifted-rank read, and put ε=||F_μ−F_ν||∞. This extends the [sharp sparse W1 estimate](https://github.com/eliottcassidy2000/math/blob/bb87066486b5d2c610bde845569563bc105c4f8a/research/project11-sparse-rank-sharp-wasserstein-stability.md).

If the laws have the same mean and each has at most K≥2 atoms, the sharp constants uniform over common means are

```
W_p(μ,ν)^p ≤ [2+(2K−3)·2^(1/(2−p))]^(2−p) ε,    1≤p<2,
W_p(μ,ν)^p ≤ 2ε,                                        2≤p<∞.
```

The p=1 formula is 4K−4. In contrast, from p=2 onward the coefficient no longer depends on K. The coefficient 2 works for arbitrary laws on [0,1], even without a common mean. It is sharp, as a supremum, even with two atoms on each side, a prescribed common mean in (0,1), and all support points interior. There is no modulus forcing W∞ small as ε→0, already with two atoms on each side.

## Stop transport at sign boundaries

Use the [monotone quantile coupling](https://arxiv.org/abs/1803.00567), and write H=F_μ−F_ν. For nonatomic values of the width parameter, H' is the mass transported right across that parameter minus the mass transported left. Intervals traveled in opposite directions cannot overlap in their interiors. Indeed for u<v two quantile parameters, if the first pair travels right and the second left, the first target is at most the second target by monotonicity. The other orientation uses the monotonicity of the sources. Consequently each nontrivial trajectory lies in the closure of one nonzero constant-sign stretch I of H', and on that stretch the mass crossing equals |H'|. Flat portions carry no nontrivial trajectory through them.

Write ℓ_I for its length. Integrate distance along every trajectory in I and use distance at most ℓ_I:
```
W_p^p ≤ sum_I ℓ_I^(p−1) · variation_I(H).
```
The lengths sum to at most one. For finite atomic laws there are at most m=2K−1 such stretches. Equal means give H=0 on both outside intervals, so the first and last variations are ≤ε and every interior variation is ≤2ε. If m=1 the equal-mean difference vanishes. For 1<p<2, maximize the resulting weighted sum of ℓ^(p−1) by Hölder (or a multiplier): the maximizing lengths are proportional to the weights to the power 1/(2−p). Padding the interior count up to 2K−3 gives the formula. At p=1 sum the weights. For p≥2, bounding every variation by 2ε and summing ℓ_I^(p−1)≤ℓ_I gives 2ε. Extend the latter bound to arbitrary laws by discretizing on meshes: Wasserstein distances converge under the couplings to their rounded atoms, and the clipped transforms converge uniformly by the 1-Lipschitz dependence on the distance. The equal-mean assumption was not needed for this uniform bound.

## Matching examples

Use consecutive intervals of lengths ℓ_1,…,ℓ_(2K−1) summing to one. Across each interval transport mass ε w_j/ℓ_j from one endpoint to the other, alternating directions, where w_first=w_last=1 and all other w_j=2. Normalize ε by making total transported mass one. The sources occupy one parity class of knots and the targets the other, precisely K points on each side. This transport is monotone in the interval order. Its signed integrated curve goes from 0 to +ε, then alternates between +ε and −ε, and ends at 0, proving equal means. Its cost is exactly ε times the weighted sum of length powers. Choose the maximizing lengths for 1<p<2; at p=1 any positive choices work. If both supports must be strictly interior, compress the entire packet to an interval of length approaching one.

For p≥2, take three intervals of lengths a,1−a−c,c and let a+c→0. The cost-to-ε ratio approaches 2, while the middle route makes W∞ approach 1. For any fixed small sum a+c, varying a continuously between 0 and a+c moves the limiting endpoint means from 0 to 1; the common mean can therefore be prescribed exactly. The same goes on a compressed interval containing the prescribed mean. This also shows that no finite p-bound should be interpreted as control of named atoms' maximal displacement.

A check at K=2, p=3/2 uses lengths (1,4,1)/6, masses (2,1,2)/5, ε=1/15, and cost W_(3/2)^(3/2)=sqrt(6)/15. At p=2 a noisy integrated-rank mesh with maximum gap Δ and per-value error η places any two compatible laws in a ball of pairwise diameter at most sqrt(4η+Δ), with **no sparsity assumption**: their transform difference is 1-Lipschitz and is bounded by 2η at sampled points.

Archive parallels: [weighted compatibility for CRT covers](https://github.com/eliottcassidy2000/math/commit/ab758f168fbcd1bc64eb41cc65ec7cf328b7819c) keeps complementary loads rather than just the sum; [the four-moment Fibonacci wing](https://github.com/eliottcassidy2000/math/commit/7a483bbef253ebbdb67dfaa9be49f19301e3efd2) separates a continuous extremum from an atomic realization; and [the Goldbach/Collatz curvature projection notebook](https://github.com/eliottcassidy2000/math/commit/78c6574c3ebef14b66fc7a925d1a17be9b1e1db9) distinguishes charge at an interface from its global transport. These are structural analogies, not assertions about the named cells of the original Lean calculus.
