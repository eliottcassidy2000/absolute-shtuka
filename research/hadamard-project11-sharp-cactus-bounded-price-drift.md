# Exact cactus premium under bounded price drift, at any depth

The [arbitrary-price cactus formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4d95d98998b6d41925775ae78ec55e90b875724f/research/hadamard-project11-cactus-arbitrary-price-coupling.md) gives an explicit sharp interpolation for cactus hosts. For levels 1,…,d suppose the price of each edge obeys

    l_i ≤ w(e,i+1)/w(e,i) ≤ u_i,   0<l_i≤u_i<∞.

For a cycle whose first failing level is t, use indices t,…,d and define

    D_ij = product_{h=i}^{j−1} u_h       if j>i,
           1                             if j=i,
           product_{h=j}^{i−1} 1/l_h     if j<i;
    S_i = sum_{j=t}^d D_ij.

Its sharp common/separate ratio is 1 / sum_{i=t}^d (1/S_i). Consequently the sharp cactus-wide ratio is the maximum of these numbers over first failing levels attainable in the quotient tower. No prices enter before the first failure.

## Proof

Let a_i be the minimum edge price at level i on the cycle. For the edge attaining a_i, its price at level j is at most a_i D_ij. The common cost (minimum over single edges of the sum) is therefore at most min_i a_i S_i. Normalize that upper bound to 1, so all a_i≥1/S_i. The separate cost, sum of a_i, is at least sum_i 1/S_i.

For equality take one edge per active level i with prices D_ij/S_i. Each edge has total active price 1, and it obeys the drift constraints: its successive ratio is the lower endpoint to the left of i and upper endpoint to its right. For every j, its minimum price across these edges is 1/S_j, attained at i=j. To see no edge beats it, observe that for each fixed column k the ratio D_(h+1,k)/D_(h,k) lies in [1/u_h,1/l_h], hence so does S_(h+1)/S_h. Thus the target vector 1/S_j itself obeys the drift constraints; its jth coordinate is ≤D_ij/S_i by transporting it from i. When fewer than three active levels remain, duplicate an edge price vector to make a simple cycle. Extend each edge's prices backwards in any allowed way through inactive levels. Putting the specified nonzero gain on a simple cycle gives equality, and sums of independent cycle costs give the host bound.

For two levels with coarse/fine price ratio in [l,u] this simplifies to (1+u)(1+l)/(1+2l+lu) on cactus hosts, versus the [arbitrary-host two-level result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/221988a813c9693bc5884de0afe3ed0e024addc8/research/nemenyi-project11-sharp-edge-price-distortion-premium.md). The cactus bound has no residue-field parameter: only the first failing level of each cycle matters. For constant drift l=1/c and u=c, one gets S_i=sum_j c^|i−j|, so even bounded factor c>1 per step permits a growing premium as the number of priced levels increases. No integral-descent claim is made.
