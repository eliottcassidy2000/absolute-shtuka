# The weighted binary packing switch persists at all depths

For two F₂ lanes inside two F₄ lanes, take common Witt depth d and weights up^j,vp^j on digit j, with p=2 and 0<u≤v. The full-target strict cutoff for additive point retractions is exactly

    1 + (2^d−1) min(3v,2u+2v).

Thus [Cauchy's depth-one switch](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a7e27ea01afbd109df26af6e25d5419202cf2864/research/cauchy-project11-witt-weighted-binary-two-lane-point-cutoff.md) remains at v=2u, not a depth-dependent boundary. At depth greater than one the lower bound we prove assumes additivity.

## Why the top coefficient keeps the entire lower indicator

In fact the kernel-indicator degree of *any additive retraction of equal-depth lanes* is bounded below by its depth-one kernel-indicator degree multiplied by 1+p+...+p^(d−1), for arbitrary positive lane weights. Let R_j denote the induced retraction on the first j digits. It exists since additive maps commute with p. For any lower-digit vector in ker R_(j−1), the eligible top digits in ker R_j form one translate of a fixed subgroup K_j. For vectors outside the lower kernel there are no eligible digits. Here K_j is the p^(j−1)-Frobenius twist of the depth-one kernel: identify the top digit with the bottom digit via multiplication by p^(j−1), which raises its field coordinate to p^(j−1).

Choose a leading monomial of the reduced indicator of K_j, ordering by weighted degree then lexicographically to resolve ties. Replacing K_j by any translate does not change this monomial or its coefficient: substitution by coordinate constants changes a monomial only by terms of coordinatewise smaller degree, and no reduction modulo coordinate field equations is needed. Thus the chosen top coefficient, as a function on lower coordinates, is exactly a fixed nonzero scalar times the indicator of ker R_(j−1). This preserves the *entire* lower indicator, not just its support. The Frobenius-twisted indicators at different layers have the same monomial support by field conjugation of coefficients. Iterating proves the degree bound.

At depth one, every fiber of an additive retraction is a translate of the kernel, and therefore all have the same highest weighted degree. Cauchy's optimum for all retractions is thus a lower bound on the kernel degree of every additive retraction. Apply the preceding result digit by digit to get the claimed lower bound.

For the upper bound, the [packed Witt point construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4abd53b113c6aa94624ea7656180348132b36b9d/research/shannon-project11-witt-packed-point-cutoff-all-depths.md) with both binary lanes packed into one F₄ lane uses the form x+[α]y, with digit j of weighted degree at most v2^j. Cubic interpolation per packed digit costs 3v(2^d−1). The other option is the separate additive marked Witt traces to F₂; each has weighted factor two, and full binary digit interpolation costs 2(u+v)(2^d−1). Both are genuine point retractions. Neither asserts Frobenius-equivariant optimality or integral descent.
