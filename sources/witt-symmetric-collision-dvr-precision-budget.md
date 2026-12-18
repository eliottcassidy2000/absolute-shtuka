# An exact precision budget for forgetting names at a collision

This lifts the [first-order symmetric read](https://github.com/eliottcassidy2000/abstract-structures/blob/97dda723054e0bc6a9d8a2d95e930812b2aced25/abstract-concepts/witt-symmetric-reads-labelled-base-cover-and-collision.md) and the [higher-jet common-shift test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9af67d0c8786cf4fc3da5800a0706a3a2f1867db/sources/witt-colliding-symmetric-reads-exact-higher-jets.md) to actual multiset recovery over a discrete valuation ring. It is independent of the finite-field corner cost and its Frobenius return clock.

Let P=∏(Z−a_i) and Q=∏(Z−b_i) be monic split polynomials over a DVR with normalized valuation v and uniformizer π. For k≥1, define

    C_k(c) = Σ_i min(k−1, v(a_i−c)).

If P and Q are coefficientwise equal modulo π^h and h>C_k(c), then the number of roots in c+π^k R, with multiplicity, is the same for P and Q. It suffices to apply this condition at one representative c from each occupied residue of P. The occupied residues are disjoint and their counts sum to the degree, so under that budget the entire unordered root multiset modulo π^k is recovered. This is a certificate relative to a proposed reconstruction, not an efficient method for finding that reconstruction.

**Proof.** Substitute Z=c+π^(k−1)U in P. Each factor is π^(k−1)U+(c−a_i); extracting its smallest coefficient valuation removes exactly min(k−1,v(a_i−c)). The product of the remaining factors is nonzero modulo π. A factor reduces to a nonzero multiple of U exactly when v(a_i−c)>k−1; the other reductions have nonzero constant term. Thus the multiplicity of U=0 in the normalized reduction is the required count. The coefficient error in the substitution is still divisible by π^h. After dividing by π^C, the normalized reductions of P and Q coincide. In particular the same total content was removed and they give the same count.

The bound is sharp uniformly as a function only of degree r and depth k: h=r(k−1)+1 always suffices. One less digit can fail: over K[[π]] for algebraically closed K, Z^r and Z^r−π^(r(k−1)) split and agree through that lower precision, but their roots have different residues modulo π^k. This example also works when the residue characteristic divides r, allowing multiplicities. At depth k=1 the one-digit bound just reads the reduced polynomial. More finely the cost is the sum of distances shared with the other roots, truncated at the requested depth, so roots in separate branches of the residue tree cost nothing extra at that seam. This supplements a Frobenius-order read: the period does not describe that tree.

## The two-point integer fold

For odd integers d,e and k≥2,

    d² ≡ e² mod 2^(k+1)  iff  d ≡ ±e mod 2^k.

Indeed one of d−e,d+e has valuation exactly 1 (or the other is zero). The extra digit is necessary for k≥3: d=1 and e=2^(k−1)−1 collide at precision k but do not agree up to sign modulo 2^k. An exact replay of all odd ordered pairs mod 2^(k+1) for 2≤k≤8 verified 87,376 comparisons.

In Gilbreath's absolute-difference fold d is the signed parent difference. Squaring exchanges the sign mark for a symmetric statistic. The theorem certifies its residue only *up to sign*. To recover the actual magnitude, retain the winning-parent mark and an independent magnitude interval shorter than 2^k, or use the centered bound |d|<2^(k−1), in which case the magnitude is the distance of either residue to 0. This distinguishes a local precision/collision repair from the still-unproved prime-side height control. For even d,e of the same known finite valuation v<k, divide by 2^v and apply the odd rule at depth k−v (when k−v=1 the odd sign class is unique). Thus the precision budget follows the first nonzero binary digit rather than using one uniform mark at all seams.
