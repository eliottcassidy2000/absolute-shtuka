# Almost every modular incidence is a nonzero integral carry

This strengthens [the ordinary-line obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/07b3b5d0efe826cb393ba77cd3e30fdd305bbfea/research/weil-projective-palette-height-ordinary-line.md) from one forced entry to an asymptotically full incidence count, in every fixed rank.

**Theorem.** Let M be an integral matrix of rank k≥3 over Q and F_p. Suppose its mod-p rank factorization has one representative of every projective direction on both shores. Among the entries divisible by p, the fraction that are literally zero is

    O_k(p^(-1/(3(k−2)))).

Consequently, for fixed k and growing p, at least (1−o(1))N D integral entries are nonzero multiples of p, where N=(p^k−1)/(p−1) and D=(p^(k−1)−1)/(p−1). In particular the Frobenius norm is at least (1−o(1))p·sqrt(ND), and the root-mean-square over the whole matrix is at least (1−o(1))sqrt(p). This is about the two shores of one prime chart. It neither asserts an idempotent completion nor constructs an all-prime object.

## A random three-dimensional flag

Fix a real rank factorization of M. Independence of any specified rows or columns modulo p implies real independence because an integer minor certifies it. This is all the reduction compatibility we need; there is no need to normalize the real factorization p-integrally.

Pick an ordered uniform independent tuple of k−3 modular hyperplane directions H₁,…,H_{k−3}. Their common modular kernel U has dimension three. Their real analogues have a common real kernel W of dimension three. Keep the projective points of U whose named lifted columns are in W; these are distinct real projective points. For each projective line L of U choose one uniform modular hyperplane J not containing U with U∩J=L. Intersect its real lift with W to get a real line. These lines are distinct: two different restrictions to U give k−1 independent modular rows together with the original k−3; hence the real restrictions cannot be parallel as covectors on W. A real zero at a surviving point and chosen line is a real point-line incidence in RP².

Writing Q=p²+p+1, choose a uniform modular incidence point u∈L in U. For every fixed earlier choice of rows and representatives, the fraction of these Q(p+1) incidences that survive all k−2 real reads is O(p^(-1/3)), by [Szemerédi–Trotter](https://trotter.math.gatech.edu/papers/38.pdf). Indeed the real arrangement has at most Q points and Q lines, giving O(Q^(4/3)+Q) real incidences; a generic projective chart puts the finite arrangement in the affine plane. This includes k=3, when there are no preliminary rows.

## Why the slice cannot systematically avoid the surviving incidences

Marginally the random experiment gives u uniform on modular points and (H₁,…,H_{k−3},J) uniform among the ordered independent k−2 directions in u's modular annihilator. This follows from GL_k(F_p) invariance and transitivity on such flags; the original real-lift status is tested only after the modular choices. Alternatively one can sample the point first and those directions second.

If ε_u of u's D incident directions survive as real zeros, independent draws with replacement would all survive with probability ε_u^(k−2). The probability that those draws are linearly dependent is O_k(p^(-2)): at each step the span of preceding rows has dimension at most k−3 inside an annihilator of dimension k−1. Discarding dependent draws therefore leaves probability at least ε_u^(k−2)−O_k(p^(-2)), even under the conditioning on independence. Averaging over u, Jensen's inequality gives a lower bound ε^(k−2)−O_k(p^(-2)), where ε is the global survival fraction. Compare with the upper bound from real planar incidence to conclude.

The plane is not assumed to lift intact. A point failing any preliminary zero is counted as lost, and the moment calculation prices that choice. In the marked-comparison language, this is a concrete example where looking at the entire incidence family forces a large defect even though each row direction and column direction separately persists.
