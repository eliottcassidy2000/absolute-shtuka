# A fixed triangle already has an exponential drift premium

[Hadamard's sharp cactus drift bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ed5f80d0b5a89f8d650942136135840a35d3571e/research/hadamard-project11-sharp-cactus-bounded-price-drift.md) allows a distinct edge per level. For uniform adjacent drift c>1, its exact extremal rate is order c^(d/2) in d active levels. The same exponential rate is already attained on a fixed triangle, although a triangle cannot attain the unrestricted sharp bound at d>3.

Orient a triangle with unit cycle gain so all d levels are active. Number levels j=0,…,d−1. Set the first two edge-price schedules to c^j and c^(d−1−j), and the third to the constant c^(d−1). These obey the same multiplicative drift constraints. Common cost is Σ c^j; separate cost is Σ min(c^j,c^(d−1−j)). Consequently the ratios for d=2n and d=2n+1 are respectively
```
(c^n+1)/2,                 (c^(2n+1)−1)/[(c+1)c^n−2].
```
Both are order c^(d/2) at fixed c. In particular, the need for more edges is about exact attainment, not growth rate.

For exact attainment of the unrestricted formula, each level's cheapest edge must saturate every permitted upper drift away from that level. Otherwise one upper bound in the harmonic-mean proof is strict. With c>1 the same edge cannot saturate away from two distinct levels: between those levels the two requirements force consecutive prices to increase and decrease simultaneously. Thus d edges on an active cycle are necessary for equality, and the one-edge-per-level construction proves sufficiency (with the usual minimum of three edges for a simple cycle).

There is also a closed limit for the unrestricted factor U_d. Put N=(d−1)/2 and write the active level as N+k, where k ranges over integers when d is odd and half-integers when d is even. Its price-envelope sum is
```
S_(N+k) = [c^(N+1)(c^k+c^(−k)) − (c+1)]/(c−1).
```
Therefore, along either parity,
```
U_d / c^((d+1)/2) → 1 / [(c−1) Σ_k (c^k+c^(−k))^(−1)].
```
The sum runs over the corresponding entire lattice. For large d the normalized summands are bounded by a constant times c^(−|k|), so dominated convergence applies. This is the asymptotic price-schedule model only, not an arithmetic descent statement.
