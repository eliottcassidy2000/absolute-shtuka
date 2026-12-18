# Higher-dimensional line flags: fractional coloring and a sharp triangle-free obstruction

The [two-dimensional gluing obstruction](./heraclitus-project-zeros-pairwise-filtration-law-gluing-obstruction.md) uses distinct rational lines whose upper-rectangle intersections are zero. Keep the same source pairing interface but use distinct lines in Q^d. Normalize dimension by d. Each variable records membership in its line, so its positive bit has mass p=1/d. On chosen comparison edges ij, the canonical pair law has masses (++, +−, −+, −−)=(0,p,p,1−2p). No choice of primes, norms, or heights is needed for this test.

## Exact criterion and repair

A joint sample chooses the set S of flags whose bit is positive. Pairwise canonical laws hold exactly iff S is almost surely an independent set of the comparison graph and every vertex has inclusion probability p. This is equivalent to fractional chromatic number at most d. In one direction scale the probability distribution by d. In the other direction take any fractional coloring of total weight at most d and pad its weights on the empty set to d. After normalizing, some vertices might be included more often than p; thin each such inclusion independently down to p, which preserves independence.

With the marginals fixed, total variation from the canonical law on ij is 2 Pr(i,j in S): increasing the ++ mass by t also increases the −− mass by t and decreases each off-diagonal mass by t. On a vertex- and edge-transitive graph, averaging by automorphisms keeps the margins and turns worst-edge repair into average-edge repair. The exact error is then 2/|E| times the lower convex envelope of f(k)=min_{|S|=k} e(S) evaluated at p|V|, where e(S) is the number of induced edges. The lower bound is Jensen on that envelope. For equality take optimizer sets at the two adjacent envelope vertices and average their mixture by automorphisms.

## Dimension three: a triangle-free comparison graph with error exactly 1/45

Use the Clebsch graph presented on the 16 even subsets of a five-element set. Join two subsets when their symmetric difference has size four. Translation by an even subset and permutations act transitively on both vertices and edges; there are 40 edges. The sum (symmetric difference) of two distinct four-subsets has size two, so the graph is triangle-free.

Every independence set has size at most five: translate one chosen vertex to the empty set. The other chosen vertices are pairwise intersecting two-subsets, and such a family is a star or lies in a triangle. Four pairs force the full star. In graph terms any maximum independent set is thus the five neighbors of one vertex. Every vertex outside that independent set has at least two neighbors in it: the center has five, and any other outside vertex is at graph distance two from the center and has two common neighbors with it. Directly, after translating the center to the empty set, a two-subset lies in exactly two four-subsets whose symmetric differences with it have size four.

Therefore f(5)=0, f(6)≥2 and f(7)≥3. For the last two bounds, one edge on six vertices would give an independent five-set with an outside vertex meeting it only once. Two edges on seven vertices either share a vertex, yielding an independent six-set, or are disjoint, yielding an independent five-set whose two outside vertices cannot each have two neighbors in it.

For k≥8 there is a spectral bound. On the additive group of even subsets, the character of a subset of size j=0,1,2 gives adjacency eigenvalue (−1)^j(5−2j); complements give the same character. Thus the least eigenvalue is −3. Apply this to the centered indicator of a k-set to obtain e(S)≥k(k−6)/4. At k=8, the eight even subsets omitting a fixed coordinate induce just a four-edge matching, so f(8)=4. These bounds show that e(S)≥(4/3)(|S|−5) for every S, with equality at the exhibited sets of sizes five and eight.

Fair dimension-three flags require E|S|=16/3, so E e(S)≥4/9. Achieve this by a random translated/permuted maximizing independent set with probability 8/9, or a random translated/permuted eight-vertex matching set with probability 1/9. The worst pair's total variation is exactly (2/40)(4/9)=**1/45**. Thus even a comparison graph with no triangles can have a strictly positive simultaneous-gluing defect. For weights ±1 the bound also fixes the optimal common worst-edge W₁ loss, 2/45; second moments remain identical on every edge. The second-moment chart-rank sum cannot see this obstruction.

## The defect survives deleting any one of the 16 flags

If gluing became exact after deleting vertex v, the expected number of positive bits on the remaining 15 would be five, the independent-set maximum. Every sample would therefore have to be a neighborhood of a vertex of the full graph, avoiding v. Let A be its adjacency matrix and w the 16 weights of these neighborhoods; the marginal equation would be Aw=(1−e_v)/3. The same character calculation gives A²+2A−3I=2J. Since A1=5·1, its inverse is (A+2I−(2/5)J)/3. The putative weight at center v is then −1/9. Hence no nonnegative weights exist, even though the basic expected-size bound is now an equality.

These are statements about joint sampling of the canonical local rectangle laws, not failures of the published statements that use each pair separately, and not a global descent construction.
