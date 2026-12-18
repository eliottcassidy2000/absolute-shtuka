# Integral precision of weighted clade directions

The [root-free bond criterion](https://github.com/eliottcassidy2000/math/blob/e82a09e66106506485468859bf14d1cf44185999/research/split-witt-cographic-bonds-and-determinant.md) gives the unweighted rank and integral relations. Multiplying each named clade direction by its nonzero integer length introduces a different obstruction: torsion in the image lattice. It is exactly recoverable by the forest filtration, not by an additional fit to the local density.

Use the cyclic boundary difference map from the [graphic model](https://github.com/eliottcassidy2000/math/blob/83e8d0d23d3a3e9aeafce7fd9994f8dafe110a14/research/frobenius-witt-graphic-forest-factor-uniform-euler-upper.md). On its boundary multigraph G give edge e weight w_e, and consider the integer comparison matrix with column w_e(e_a−e_b). Loops may be discarded. For every prime p and threshold j>=0 let r_j be the ordinary graphic rank of the edges with v_p(w_e)<=j, and set r_(-1)=0. The nonzero Smith factors of this comparison matrix have exactly r_j−r_(j−1) valuations equal to j. Free output directions are deliberately not counted.

Indeed each square minor of a signed incidence matrix is 0 or ±1: expand a column with at most one nonzero entry, or if none exists the row sum vanishes. An independent edge set of size k is a forest and admits a unit minor by deleting one row in each tree and eliminating leaves. Thus the k-th determinantal divisor of the weighted matrix is precisely the gcd of products of k forest weights. At p its valuation is the minimum sum of valuations over k forest edges. The matroid greedy proof here is elementary: sweep edges in increasing valuation, accepting an edge iff it joins distinct components. After each threshold the accepted edges are a spanning forest of that threshold graph, hence attain its rank. No rival k-forest can take more than that rank below any threshold, so the first k accepted weights minimize the sum. Taking successive differences proves the assertion. The same proof works in the integral sum-zero lattice (drop one coordinate); the codomain outside the saturated image only adds free directions.

## Full marked ambiguity at precision p^n

If there are m named nonloop edges and final rank r, the number of edge-vector differences with zero weighted read modulo p^n is exactly
```
p^[n(m-r) + Σ_j min(n,j)(r_j−r_(j−1))].
```
The first term is the invisible unweighted bond dimension; the second reads every torsion layer, and can change even when all bond supports and the forest degree stay fixed. For the two parallel chords of the saturated two-triple case, the sole nonzero Smith factor is gcd(w_1,w_2). For a full cycle, the p-adic list includes every edge valuation except one largest one; globally the omitted edge need not be the same at different primes.

This is a precise finite-level comparison for length-scaled clade reads. It concerns the integral image ledger, not the already-counted zonotope or absolute-shtuka gluing.
