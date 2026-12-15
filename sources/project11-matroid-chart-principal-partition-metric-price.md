# Principal partition prices matroid-based chart families

The [shared fixed-carrier metric bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/88807c8c8cba083ddd6cef7abce4905be76ce226/sources/project11-sharp-simultaneous-chart-metric-budget.md) optimizes one price across announced charts. The [two-slot graph case](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a5afb3525e37754185505be66f1917a22371e450/sources/project11-two-slot-metric-chart-exact-graph-bottlenecks.md) uses weighted neighbor shortages. Here each chart can read arbitrarily many slots, provided the charts are exactly the bases of a matroid, or that their squared normalized coefficient vectors have a polymatroid base polytope as convex hull. The weighted principal partition then gives a closed formula, the price-setting weights, and an exact test for improvement over a uniform price. The principal-partition mechanism is classical; see [Fujishige](https://www.kurims.kyoto-u.ac.jp/~fujishig/Preprint010208.pdf).

## Formula

Use positive slot budgets a_i and charts that read each selected slot with unit normalized coefficient. Remove slots that appear in no chart. Write f for the basis matroid rank, or more generally the normalized monotone submodular function whose base polytope is the hull of the squared coefficient vectors. The sharp marginal-model price is
```
min  sum_i a_i / t_i
s.t. t_i > 0 and maximum over x in B(f) of t·x <= 1.
```
Starting at S=∅, take a nonempty block D of maximum density a(D)/(f(S∪D)−f(S)) in the remaining contracted problem, append it to S and repeat. Write a_j for the block budget, r_j for its incremental rank, d_j=a_j/r_j. Then set Z=sum_j sqrt(a_j r_j). The optimum is
```
Q = Z²,      t_i = sqrt(d_j)/Z   for i in block j.
```

Initially denominators are positive after removing unused slots; no zero-marginal item can be left behind by a density-maximizing block because adding it would strictly increase density. The same argument works at subsequent steps. The densities are nonincreasing, because a denser block after contraction would give a denser union before contraction by weighted averaging.

## Proof and equality

Set x_i=a_i/d_j on block j. For any subset T, maximality of each density bounds the mass of T in that block by the incremental rank of its portion in the corresponding contraction. Submodularity says this incremental rank is no larger than the incremental rank using only the earlier portions of T. Sum these bounds to get x(T)≤f(T). Each full block prefix has exactly its rank in x, and x(E)=f(E), so x lies in the base polytope. Any feasible t therefore satisfies t·x≤1. Cauchy–Schwarz gives
```
sum_i a_i/t_i >= (sum_i sqrt(a_i x_i))² = Z².
```
At the proposed t, coordinates are nonincreasing along the block order. Express t·y for any y in the base polytope using successive nonnegative drops times block-prefix masses and the final coefficient times total mass. The prefix masses of x are tight, so x maximizes the pairing. Its value is sum_j r_j sqrt(d_j)/Z=1. The proposed t is feasible and attains equality in Cauchy–Schwarz. This also shows that the same x is the optimal distribution of coverage over charts, in the sense that it is the unique mean squared-coefficient vector maximizing sum_i sqrt(a_i x_i).

Write A=sum a_j and R=sum r_j. Uniform weights cost RA. The exact saving is
```
RA − Q = sum_(j<k) (sqrt(a_j r_k) − sqrt(a_k r_j))².
```
It is zero exactly when there is no subset with budget/rank ratio exceeding A/R. The saving depends on the *contracted* bottlenecks, not on the raw support count.

## Two tests

* All k-slot charts: this is the uniform matroid. Sort the budgets decreasingly. Starting with tail budget A and remaining rank k, peel off the largest budget when it exceeds A/k; subtract its budget and decrease the rank by one. The rest is one block. For rank 3 and budgets 16,9,1,1,1 the blocks have budgets 16,9,3 and incremental ranks 1,1,1. The sharp price is (7+√3)² rather than 84.
* Spanning-tree charts of K₄ with budget 4 on each edge of a triangle and 1 on each remaining edge. The triangle has budget 12 and rank 2 and is densest: single edges have density at most 4, every other rank-two subset has at most 9 budget, and rank-three subsets have at most 15. After contracting the triangle, the three remaining edges are parallel, so the second block has budget 3 and rank 1. The price is (√24+√3)² = 27+12√2, not 45. Collapsing the triangle to its edge count without retaining its rank would not give this value.

The [Ulam column allocation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/144003076ea6483b1be4fd7db62f312571daf461/sources/ulam-height-law-gaussian-contrast-rigidity.md) and this calculation use the same greedy base-polytope support function, but ask different questions of it: height rays recover basis marginals, while reciprocal error budgets find their principal partition. This metric bound continues to price a model with arbitrary weighted failure points and given marginal budgets. It neither certifies a number of actual bad primes on a discrete window nor pays for exact Witt precision or for a common integral witness.
