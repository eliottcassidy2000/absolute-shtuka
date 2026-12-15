# Every minimum rank-three character erasure is a two-line difference

From [Ramanujan's character reduction](https://github.com/eliottcassidy2000/math/commit/8a3c1b01e796c3a1b9a28d5e3bf0db015684a912), the first divided digit is governed by the F_p code of functions on PG(2,p) with zero sum on every line. The minimum nonzero weight is 2p. The following argument classifies all patterns at that weight in the scalar model.

A support of size 2p has a disjoint projective line: otherwise every line meets it at least twice (a singleton violates the line sum), which would give at least 2(p²+p+1) incidences, whereas the support gives 2p(p+1). Delete that line and use the affine degree ≤p−2 representation in Ramanujan's proof. Assume p>2. There must be an empty affine line: if all affine lines meet the support, each parallel class forces every line to meet it exactly twice. The p+1 lines through one support point then account for exactly p+1 other support points, contrary to 2p−1.

In a direction having a≥1 empty parallel lines, the polynomial is divisible by their a linear equations (restriction to one line is a degree <p polynomial with p roots). The remaining factor has degree ≤p−2−a, so each of the other p−a lines contains at least a+2 nonzero positions. Thus

    2p ≥ (p−a)(a+2) = 2p + a(p−2−a).

Consequently a=p−2 and the remaining factor is a constant. The affine support is exactly two parallel lines; their values are nonzero opposite constants by the transverse line sum. Projectively it is a nonzero scalar times the difference of two line indicators, and removing the common intersection point is the only deletion from their union.

For odd p the two lines are determined by the support: a different line can meet their union outside the intersection in at most two points, whereas each contributing line has p support points. There are exactly (p−1) binom(p²+p+1,2) nonzero minimum words, with exactly binom(p²+p+1,2) minimal omission sets. At p=3 this is 156 words, explaining the finite enumerator. At p=2 the affine polynomial is constant and each support is the complement of a projective line; there are seven words and seven minimal omission sets. This classifies the smallest failures of the first divided digit only, not the full higher-precision lattice or the projective Lean adapter.
