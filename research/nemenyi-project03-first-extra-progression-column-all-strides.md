# Exact final Smith factor for the first extra arithmetic-progression column

Work in the local single-unit-root Pascal model with p+1 distinct progression addresses x_j=x_0+cj, 0≤j≤p, over an unramified p-DVR, and put k=v_p(c). For d≤p only the first d factors of the short-progression spectrum occur, since the finite-difference columns of index at least d vanish. For k=0 all finite factors are zero. For k≥1 and d≥p^{k+1}+1 all p+1 factors are zero: after removing the origin and the stride unit, the finite-difference columns reduce to T^{jp^k} modulo p.

For the remaining range p+1≤d≤p^{k+1}, set D=d−1 and write D=a p^L+b p^{L−1}+…, where L=floor(log_p D). Then the first p factors are the original short-progression factors, and the one new, largest factor is

    p(k−L)+1+(p−a)+[b<p−a].

This is a local arithmetic statement, not a global descent theorem.

## Full-minor subtraction

Use [Kaczynski's short-progression spectrum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8b32815b02b2eb431b375cc1cc8ef2105a7d2be7/research/project03-short-arithmetic-progression-all-depth-smith-thresholds.md), [Littlewood's common-Q formula through rank p](https://github.com/eliottcassidy2000/math/blob/4f5e850d51a50f976a988b59d377eace823255bd/research/littlewood-project03-common-Q-cluster-rank-at-most-p-exact.md) and [the first carried rank extension](https://github.com/eliottcassidy2000/math/blob/ef77454708583401e28fb153983232ac0fd13d09/research/littlewood-project03-first-carried-rank-p-plus-one-common-cluster.md).

All progression addresses are congruent modulo p^L since L≤k. At any minor rank r≤p the common-Q correction is independent of which r nodes are chosen. The least pair-valuation sum is k binom(r,2), attained on r consecutive progression sites, since their index differences are all p-units. The same costs therefore occur as for the first p columns. At rank p+1, all sites are used and just the pair of endpoints has an additional p in its index difference. Thus the increase in the Vandermonde cost from r=p to r=p+1 is pk+1. The common-cluster discount increases by pL. Finally, with z=p−a the additive top-digit correction increases by z+[b<z], because its function c(z)=z(z+1)/2+max(0,z−b) moves from z−1 to z. Subtract the p-th determinantal valuation from the (p+1)-st to obtain the stated last factor.

## Independent explicit cancellation when k=1

Use the finite-difference columns h(T)^j, h=(1+T)^p−1, after removing the origin and making the integral invertible stride-unit substitution. For p≤D<p² put B=floor((D−p)/(p−1)). For B=0 subtract p^p h from h^p to cancel the pure degree-p term. After dividing by p^{p+1}, the first nonzero coefficient modulo p is at degree 1. For B=1 the same cancellation makes the normalized leading term occur at degree 2p−1 with valuation p. When B≥2, the first term with the smallest valuation uses B copies of T^p and p−B linear terms; the mixed multinomial costs exactly one p. It has degree p+(p−1)B and valuation p+1−B. All other contributions require at least that valuation on the truncated coefficient interval: a pure term other than the degree-p term needs either more degree or at least p valuation, and a mixed term pays at least p minus the number of T^p factors plus one. The leading degrees of these repaired columns are distinct from those of j=0,…,p−1. In particular the only shared congruence class modulo p−1 is that of h, which leads at degree p, not at one of the repaired degrees. Hence no further connecting map occurs in this stride band.
