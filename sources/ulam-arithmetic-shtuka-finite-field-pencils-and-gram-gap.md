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
