# Joint Haar persistence: boxes factor, the L-shaped seam does not

[Hadamard's depth diamonds](https://github.com/eliottcassidy2000/math/blob/83b2ec90057b0ddbdfc2278d80f753857d012e0f/research/absolute_shtuka_joint_prime_depth_diamonds_20261215.md) retain one common primitive direction across all primes. [Euler's one-point joint Haar law](https://app.slack.com/archives/C0CR5PHT4LR/p1797293793875799) gives marginal probability 3ε²/π. The law below gives the entire fixed-box persistence and an explicit nonfactorization on a nonproduct footprint. It is for independent Haar slopes at a fixed finite set of primes, held fixed as the depth vector varies, not the S-unit logarithm tuple.

Let S be the marked primes, D(t)=∏p^{t_p} and Λ_t the joint congruence lattice. Mark t when the shortest Euclidean length is at most ε√D(t), with ε²√max(S)<1. For fixed side lengths ℓ_p≥0 and all t_p→∞, the limiting probability that **every** depth in the box ∏[t_p,t_p+ℓ_p] is marked is
`(3ε²/π) ∏ b_{ℓ_p}(p)`,
where `b_{2q}(p)=p^{−q}` and `b_{2q+1}(p)=2p^{−q}/(p+1)`. Thus conditional on a joint mark at the starting corner, the box persistence factors exactly in the limit. It is not a product of separate local mark probabilities.

## Proof

All marks in a connected box must come from the same primitive line, by the adjacent-depth determinant bound. For a primitive direction w=(x,y) of length h with y a unit at all marked primes, let v_p=v_p(x+c_py) and let j_p=v_p−t_p capped above by ℓ_p. Under Haar the scaled probability weights after removing p^{−t_p} are w_p(j)=(1−1/p)p^{−j} for −t_p≤j<ℓ_p and p^{−ℓ_p} at j=ℓ_p. The actual shortest vector on the line is obtained by multiplying by the product of the local p-deficits. Across the box the worst normalized radius penalty is ∏p^{e_p(j_p)}, with
`e_p(j)=max(0,ℓ_p/2−j)`.
Indeed the log penalty at offset k in the p coordinate is log(p)((k−j)_+−k/2), convex in k, so its maximum is at an endpoint; taking the maximum over the full Cartesian box separates the coordinates.

For each j-vector count primitive all-unit directions in the disk of radius ε√D/∏p^{e_p(j_p)}. Its leading density is (3/π)∏p/(p+1) times radius squared, by Möbius inversion as in the [single-prime law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/742225eb410424c4c2472d7129c455f69fd4968a/notes/haar-slope-law-for-expensive-height-excursions.md). Line events are disjoint. Passing to the limit in the resulting weighted sum is legitimate even at unequal rates: for bounded j the radius tends to infinity and gives the disk asymptotic; the normalized summands are uniformly dominated by a constant times ∏w_p(j_p)p^{−2e_p(j_p)}, whose negative tails are geometric. If p divides y at some place, primitivity forces v_p=0 there. Its deficit penalty is then at least p^{t_p}, and its probability weight is 1 there, giving O(p^{−t_p}) after the disk bound and summation in the other coordinates. These directions vanish in the limit.

The p factor after radius-squaring is the sum of w_p(j)p^{−2e_p(j)}, equal to p^{−ceil(ℓ_p/2)}+p^{−floor(ℓ_p/2)−1} by splitting at j=ceil(ℓ_p/2). Multiplying by p/(p+1) yields precisely b_{ℓ_p}(p). This proves both the factorization and the marginal as its zero-length case.

## Removing the opposite corner changes the law

For S={p,q}, condition on the starting corner being marked, then look at its one-step neighbors. In the limit the common primitive direction has an independent sign of increment on each coordinate: along p it incurs the cost +½log p with probability p/(p+1) and −½log p with probability 1/(p+1). This follows from the p weights at ℓ=0, separating h_p≤t_p from h_p>t_p. Given the offsets of its line, the extra squared-radius factor for also marking a connected footprint is exp(−2 times the maximum nonnegative cumulative log penalty over that footprint), by the same disk count.

For p=2,q=3, the full unit square requires factor 1/3 after averaging. For the L-shape consisting only of the origin and its two one-step neighbors, the four cases ++,+−,−+,−− contribute respectively 1/6,1/12,1/12,1/12. Its total is 5/12. The difference 1/12 is a joint corner constraint: it is not detected by checking the two indicated edges separately. The lines and slope marks are the same across the compared experiments; only the retained footprint changes.

## Archive transfers

- [Chan–Pak's signed integral core](https://github.com/eliottcassidy2000/math/blob/ae0d58b49f207751effc3997adcf3026ff04e11c/research/chan-pak-sixteen-core-integral-homotopy.md): integral incidence controls more than an unmarked rank table. Here adjacent incidence forces one primitive line across the entire footprint.
- [The Fermat profinite index law](https://github.com/eliottcassidy2000/math/blob/ae0d58b49f207751effc3997adcf3026ff04e11c/research/fermat-sieve-profinite-index-law.md): an ensemble depends on how reductions are pooled, not just each modulus in isolation. Here depth boxes use a single Haar draw at each prime for every corner.
- [Pollock's offset-ball intersections](https://github.com/eliottcassidy2000/math/blob/ae0d58b49f207751effc3997adcf3026ff04e11c/research/pollock-exceptional-offset-balls.md): projecting and intersecting are different operations. Here withholding the opposite corner changes the final persistence probability despite keeping each axis read.
