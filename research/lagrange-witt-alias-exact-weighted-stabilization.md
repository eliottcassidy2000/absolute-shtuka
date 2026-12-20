# Exact multidimensional stabilization for finite-field Witt intersections

The [alias-component criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a3bc59d8340f1b53fbdfa25794f936f4f4bcb5a7/research/heraclitus-project11-finite-field-witt-intersection-alias-graph.md) and [one-dimensional Fine–Wilf threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/061a2b8cfc5fe5b5ec02ebb912433386939a5c7a/research/euclid-project11-witt-intersection-fine-wilf.md) extend to an exact weighted threshold in any number of coordinates. The input is a single one-dimensional escape table. The threshold concerns eventual stabilization, not equality at every smaller cutoff.

Take periods a=p^f−1 and b=p^g−1 with a≤b, d=gcd(a,b), A=a/d, B=b/d. If A=1 the fields are nested and there is equality at every cutoff. Otherwise let E(k), for 1≤k<A, be the smallest H such that k connects to some vertex <k in the graph on [0,H] with steps ±A,±B. It suffices to compute this through A+B−2 by the one-dimensional criterion. Set E(0)=∞.

For the positive integer coordinate weights w_i, set
```
T = max_{k ∈ {0,…,A−1}^m, k ≠ 0}
       [ Σ_i w_i k_i + min_i w_i (E(k_i)−k_i) ].
```
Then the **first strict cutoff beyond which equality always holds** is precisely
```
N* = d(Σ_i w_i + T) + 1.
```
There is excess at N*−1. For a faster evaluation, range over the distinct finite values m=w_i(E(k)−k). At fixed m, independently choose the largest k at each coordinate satisfying w_i(E(k)−k)≥m. Add m to the corresponding weighted sum and take the maximum. This equals the displayed formula since testing the actual minimum associated with an optimal tuple recovers its value, and each candidate undercharges or exactly charges its own minimum.

## Proof

A common-field class has a coordinate support and fixed least positive residue r_i∈[1,d] on that support. Write surviving exponents as r_i+d k_i with k_i≥0. The class is a weighted simplex Σw_i k_i≤M, with M=floor((N−1−Σw_i r_i)/d). Only one-coordinate ±A,±B moves are needed: an alias edge changing several coordinates can be decomposed by taking decreases first, then increases, without exceeding the greater endpoint weight.

A point k has a path down to some point of smaller total weight whenever at least one coordinate can reach something below itself with all other coordinates held fixed. The needed slack for this is min_i w_i(E(k_i)−k_i); for a coordinate initially ≥A the downward step costs zero. Conversely, if slack is smaller than that minimum, no path from k can ever go below k in **any** coordinate. Before the first such drop, all other coordinates are at least their starting values, so projecting the offending coordinate gives an escape path that would have required at least the stipulated slack. Thus the component of a nonzero such k misses the origin. This first-drop distinction is the same one used in the archive's marked paths: reaching a later shared cell does not prove an earlier boundary crossing.

When M≥T every nonzero point can be lowered in total weight, repeatedly until it reaches the origin. At M=T−1 a maximizing tuple is admitted, since its minimum escape slack is a positive integer, but that tuple cannot escape. The formula applies to each support separately. Extending a support by zero k-coordinates cannot decrease T; the maximal base Σw_i r_i is attained by full support with all r_i=d. This proves the global cutoff and the witness one below it.

## Exact checks

For F_4 versus F_8, (A,B)=(3,7), and E(1)=7, E(2)=8. With m unit-weight coordinates this gives T=2m+6 and N*=3m+7. Thus two unit lanes stabilize at strict cutoff 13 rather than 10, and three stabilize at 16. With weights (1,2), T=16 and N*=20; with weights (2,4,8), T=64 and N*=79. A direct breadth-first traversal verified the connected/disconnected transition at the predicted budget and one below it for 138 combinations: coprime 2≤A≤6, A<B≤12, with weights (1), (1,1), (1,2), (2,3), (1,1,1), or (1,2,3). This is the finite polynomial-function algebra under a cutoff. It does not establish compatibility of integral lifts or any absolute-shtuka descent.
