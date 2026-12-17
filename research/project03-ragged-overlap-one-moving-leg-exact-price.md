# One moving ordinary leg shortens each named overlap channel exactly

The [ragged overlap barcode](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ce575dd92588a1f9838f28d677d2cc871844b231/research/project03-ragged-overlap-persistence-barcode.md) admits an exact map, not just a length bound, for one ordinary linear modification. This addresses the local question in [Hadamard's linear Frobenius-price test](https://github.com/eliottcassidy2000/math/blob/eff1b9a1d22bb9ed770fdac80e297d96c588a613/research/absolute-shtuka-marked-triangle-cech-defect-frobenius-price.md), in a common unit affine chart and for arbitrary numbers of named lines and arbitrary arrivals.

Let A=R/π^N. In the chart v_i=(1,t_i), take U_i=π^a_i A v_i and order names by nondecreasing a_i, breaking ties once for all. Let F be diag(1,π^h). It takes the marks to slopes π^h t_i without changing births. On enlarged lattice representatives, the new chart is R²+F(L_i): the common R² is adjoined again after the linear move. Write K and K' for the overlap relation modules before and after this step.

**Exact price.** In a single compatible basis the map K→K' is a direct sum of

    R/π^L → R/π^max(L−h,0)

over the barcode bars other than one longest. It is surjective, with kernel consisting of one factor R/π^min(L,h) per surviving original bar. This is a digit-by-digit local statement, not semilinear Frobenius descent.

## A marked tree that works before and after the move

For each nonfirst chart i, choose its parent j among older charts to maximize d_ij=min(N,v_π(t_i−t_j)); break ties deterministically using the original contacts and retain those parent choices during the move. This defines a rooted tree (the index always decreases). At time s, active charts have a_i≤s and contact depth threshold d_ij≥N−s. They form cliques within each cluster because valuations are ultrametric. Every nonoldest chart in a cluster has some older chart meeting the threshold, and therefore its chosen parent also meets it; the parent path stays in the cluster and reaches its oldest chart. As a result, the parent tree generates the pair exchange relations at every precision. Each basis vector π^a_i(e_i−e_j) has bar length

    L_i = max(0, N−a_i−d_ij).

The move increases every d_ij by h, capped at N. Every chosen parent remains a valid maximizer, even if ties enlarge. Thus the same physical tree produces the new lengths max(0,L_i−h) without reordering or changing the marks.

On each positive bar the slope map is multiplication by π^a_i(t_i−t_j), an isomorphism onto π^(N−L_i)A. Its reference coordinate is a chosen original longest bar, which remains longest after subtracting h. To eliminate its slope image from the other basis vectors, the lifting coefficient is the ratio of their slope scalars to that of the reference. These ratios are integral in R. Both numerator and denominator get the same factor π^h, so the original lifts work before and after the move. If all new lengths are zero the target module is zero. Otherwise removing the same longest reference gives exactly the reductions in the statement. This identifies the actual comparison on homology, not just source and target indices.

For p=3, N=4, slopes (0,1,3,9) and all births zero, K has lengths 2 and 3. One step yields lengths 1 and 2, and loses two named digits. With arrivals (0,3,0,2) the original K has only length 1, so the same step kills it completely. Both computations follow by the same marked tree. No claim is made for a chart where the first coordinate ceases to be a unit, for tensor powers, or for relations across distinct primes.

## Archive parallels

- [Ordinary-moving triangle](https://github.com/eliottcassidy2000/math/blob/eff1b9a1d22bb9ed770fdac80e297d96c588a613/research/absolute-shtuka-marked-triangle-cech-defect-frobenius-price.md) prices a single moving chart inside a stable triangle. Here the move is simultaneous on all named slopes, so the exact source-to-target map can be diagonalized.
- [Unipotent tensor Smith](https://github.com/eliottcassidy2000/math/blob/b048c139a24fbc17470ff17bd009e47aedd28855/research/heraclitus-hypergraph-overlap-unipotent-tensor-smith.md) uses a different monodromy and shows why a tensor operation can introduce additional digits absent in the linear calculation.
- [Same-address mixed grade clearing](https://github.com/eliottcassidy2000/math/blob/2250edba73bb4ce21f5f534c4892a350470f8d7d/research/project03-marked-mixed-grade-overlap-crt-witnesses.md) is the complementary integral test that one chart can only clear its defect through a linked named grade.
