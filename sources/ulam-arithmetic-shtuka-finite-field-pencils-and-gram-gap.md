# Finite-field pencils extend the arithmetic-shtuka tripod

Start with the Gaussian filtration axioms (G1)–(G4) and midpoint inequality in Ulam.AI's arithmetic-shtuka proposal, Sections 2–3. Its binary tripod generalizes to every prime-power pencil, and the difference between a building witness and a classical joint covariance is quantitative. This is a consequence **conditional on the Gaussian axioms**, not a construction of the arithmetic object the proposal leaves open.

Choose two disjoint coordinate factors of size q, a prime power, and identify their product with F_q². For each of the q+1 directions take the partition into parallel affine lines. Give within-block distances 1 and cross-block distances e. Write Y_i for the resulting filtrations and M for half the filtration with all nonzero distances e on the product. Each partition has q equally sized blocks; every two distinct partitions cross in singletons. Any two labeled crossing partitions can therefore be transported by a permutation of the q² points to the two coordinate partitions. Product additivity and permutation equivariance show that M is the common midpoint of every distinct pair.

The entropy-chain calculation gives
```
||Y_i||² = log q,     ||M||² = (log q)/2,     <Y_i,M> = (log q)/2.
```
The midpoint bounds then force d(Y_i,Y_j)²=2 log q for i≠j, so their covariance is zero. Since the pairs are Gaussian by (G3), any two pencil filtrations have product joint law. The entire normalized Gram matrix is I on the orthogonal complement of the sum of the q+1 pencil coordinates. On the sum and midpoint it is
```
[ 1             sqrt(q+1)/2 ]
[ sqrt(q+1)/2   1/2         ].
```
The smaller eigenvalue is (3−sqrt(4q+5))/4. Thus every positive semidefinite joint covariance differs from the required pairings in operator norm by at least
```
(log q)(sqrt(4q+5)−3)/4.
```
The bound is sharp as an unrestricted covariance approximation (clip the one negative eigenvalue to zero); sharpness with fixed marginals is not asserted. In particular the obstruction grows with q, rather than merely repeating the original binary failure.

## Cost of an exact finite linear pencil

Independently of the analytic filtrations, suppose a marked q+1-direction pencil is represented over F_p by r-dimensional subspaces in dimension 2r, with any two complementary. Counting nonzero vectors gives (q+1)(p^r−1)≤p^(2r)−1, or q≤p^r. Conversely view F_(p^r)² as a 2r-dimensional F_p-space: its p^r+1 extension-field lines are pairwise complementary as base subspaces. Hence the exact minimum r is ceil(log_p q). This is a resource bound on that finite incidence model, not a claim that every measurable finite-fiber realization must preserve the incidence pointwise or that a Gaussian construction follows from these pencils. It isolates the common midpoint geometry behind the nonclassical pair laws.

## Higher rank and the exact entrywise covariance gap

Take d≥2 disjoint q-ary coordinates and identify their product with F_q^d. Use all n=(q^d−1)/(q−1) directions of nonzero linear forms, each partitioning into q fibers. Write Y_i for the resulting filtrations, Z for the full discrete-metric filtration, and M=Z/d. Any two distinct directions are independent linear forms, so an ambient permutation carries the two partitions to the first two coordinate partitions. The two-coordinate argument, stabilized to the ambient product, gives covariance zero between any two Y_i. More generally for any direct sum of complementary spaces of linear forms, the induced coset partitions transport to disjoint coordinate blocks, so their filtration product is exactly the full one on the span. No conclusion for intersecting incomparable spaces is needed here.

The entropy pairing on the chain of a single partition and the full discrete metric gives <Y_i,M>=(log q)/d, and Var(M)=(log q)/d. In log-q units, the normalized Gram is identity on the complement of the pencil sum, with remaining block
```
[ 1              sqrt(n)/d ]
[ sqrt(n)/d      1/d       ].
```
Thus the operator-norm loss is at least log(q) times the negative-eigenvalue magnitude of this block. There is also a sharp, stronger-than-dimension-counting interpretation if errors are measured entrywise rather than spectrally. Allow changes to the variances, and ask for the least maximum absolute entry change to obtain any positive semidefinite matrix. In log-q units the exact answer is
```
ε* = (n−d)/(d(d+3n)).
```
To prove necessity, average any proposed PSD matrix over permutations of the n directions. The mean remains PSD and stays within the same error ε, so restrict to the two-dimensional span of the sum and M. Its first diagonal is at most 1+nε, its second at most 1/d+ε, and the absolute off-diagonal is at least sqrt(n)(1/d−ε) when ε≤1/d. Nonnegative determinant implies (1+nε)(1/d+ε)≥n(1/d−ε)²; the quadratic terms cancel and give the bound. Sufficiency sets all the indicated entries to those extremal values: increase every entry in the pencil block and the variance of M by ε*, and decrease every pencil–M covariance by ε*. On the orthogonal complement the eigenvalue remains 1; the two-dimensional block has determinant zero and positive trace. This is a sharp matrix-level approximation result, not a feasibility assertion for any further arithmetic, filtration, or marginal constraints.
