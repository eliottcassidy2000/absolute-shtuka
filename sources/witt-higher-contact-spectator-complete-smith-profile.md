# Complete Smith profile of the spectator-head Witt contact matrix

The [spectator denominator theorem](https://github.com/eliottcassidy2000/math/blob/9a70fee71cf788db454a8a8edc39a4b7f32ee97a/research/witt-higher-contact-exact-spectator-denominator.md) gives the determinant order and largest pole for the normalized depth ladder at spectator head v=0, with 1≤r<p. The full Smith exponents, in increasing order, are

    (p+1)i−r−1,  i=1,…,r.

Thus there are no intermediate exceptions due to a single Stirling number vanishing mod p. At p=5,r=2 the two losses are 3 and 9. At p=7,r=3 they are 4,12,20. These are losses for the simultaneous normalized matrix over the local DVR, not the costs of individual named reads or separate slot caps.

**Proof.** In the notation of the denominator theorem the Taylor matrix is T=HB, with H unimodular. The j,k entry of B inverse is v^(j−pk) times (−1)^k j! S(k,j)/k!, using Stirling numbers of the second kind and zeros for j>k. For an s by s minor of B inverse, every nonzero determinant term has valuation sum(j)−p sum(k) on its row and column sets. The smallest possible valuation is therefore

    s(s+1)/2 − p s(2r−s+1)/2,

attained if the corner with row indices j=1,…,s and column indices k=r−s+1,…,r has nonzero coefficient determinant. This corner is indeed nonsingular. Remove the unit factorials and signs, and use
     
    j! S(k,j) = Σ_(l=1)^j (−1)^(j−l) binom(j,l) l^k.

The l=0 term is absent since k≥1. The change from the rows (l^k) to these rows is triangular with diagonal one. The remaining determinant is a consecutive-exponent Vandermonde on l=1,…,s, multiplied by ∏ l^(r−s+1). All factors are units because s≤r<p. Thus the lower bound on every size-s minor is attained.

The negatives of these minima are the sums of the largest s Smith exponents of T. Subtract successive such sums and reverse their order to get the displayed formula. Its sum is (p−1)r(r+1)/2 and its largest exponent is pr−1, recovering the two previous endpoints. Its smallest exponent is p−r, the easiest integral direction. The unit row combinations are local in v and can change the slot filtration.

An equivalent finite precision statement: modulo v^m the number of independent residue-field digits retained by this comparison matrix is Σ_i max(m−((p+1)i−r−1),0). This extracts the entire local precision ladder rather than treating the determinant as the loss of every direction.
