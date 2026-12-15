# Bent anchor sets give two sharp thresholds for correlated pair offsets

Build on the [finite-group sign-character criterion](https://github.com/eliottcassidy2000/absolute-shtuka/commit/4ae457bf663d80d53bd0661747456a3b01c215cb). Put the names on V=F_2^d of cardinality N. Every nonzero offset gets exactly one independently faultable domain containing *all* pairs of that offset. Choose a set A of independently faultable singleton anchors (one per selected name), of size a. For an optional required translation subgroup K, put L=|K| and m=N/L, and require A to be a union of K-cosets. Assume d>=2 and the quotient dimension log_2 m is even.

There are two exact thresholds, with K trivial allowed:

- Distance **N/2−1+a**, the largest possible one-unit gain per anchor, is attainable exactly for admissible a (multiples of L) up through **a_minus=(N−sqrt(NL))/2**.
- Distance **N−1** is first attainable at **a_plus=(N+sqrt(NL))/2**. For a<N the distance cannot exceed N−1. All N anchors give distance N.

At either threshold the optimal invariant sets are precisely the pullbacks of bent supports on V/K of the indicated size, taking the appropriate sign. A quadratic achieves each. For 16 names with free anchors the two thresholds are 6 and 10. With fourfold translation symmetry they move to 4 and 12. Between these thresholds the result does not assert the entire distance function.

## Exact flat criterion

A flat C=x+H of dimension r>=1 gives a witness supported there and signed by a nontrivial additive character of H. Exactly 2^(r−1) offset domains vanish on this witness. Conversely the support of any nonzero signed difference contains at least one whole coset of the span of its silent offsets. A compatible silent set in a nontrivial span H has size at most |H|/2, since a sign character must take each silent offset to −1. Therefore the domain distance is the minimum of

    N−1−|C|/2 + |A intersect C|     (all affine flats C of positive dimension)
    N−1 + 1_A(x)                   (all one-point supports x).

The whole space already bounds distance by N/2−1+a. For a proper affine hyperplane, equality at this slope requires both shores to have at most N/4 anchors. To attain N−1 instead, both shores must have at least N/4 anchors.

## Fourier obstruction and equality

Let W(u) be the unnormalized Fourier transform of 1_A. Its value for u!=0 is an anchor-count difference across opposite affine hyperplanes. For the first target the two hyperplane inequalities give |W(u)|<=N/2−a, and for the second they give |W(u)|<=a−N/2. In either direction the right hand side must be nonnegative. Invariance implies W vanishes outside K-perp, with only m−1 nonzero frequencies remaining. Parseval gives

    a(N−a) = sum_(u!=0)|W(u)|² <= (m−1)(a−N/2)².

Hence |a−N/2|>=N/(2 sqrt(m))=sqrt(NL)/2. At equality all surviving nonconstant coefficients saturate the bound, so on the quotient the anchor indicator has all nonconstant coefficients of magnitude sqrt(m)/2 and its associated sign function has constant magnitude sqrt(m) on all coefficients, including zero. This is the bent condition in [Rothaus's terminology](https://doi.org/10.1016/0097-3165(76)90024-8).

## All flats meet the bound, not just hyperplanes

On the quotient write z=(x,y) and take f(z)=x dot y. Summing over y shows directly that every Walsh coefficient of its sign function has magnitude sqrt(m). Either the sign or its complement provides the low and high anchor count. On a quotient flat of size b, Fourier summation gives a lower anchor count of b/2−sqrt(m)/2 for the low set and b/2 for the high set (include the coefficient at zero and bound every other coefficient by sqrt(m)/2). Each point of the image of C lifts inside C exactly |H intersect K| times. Thus the physical anchor count in C is at least |C|/2−sqrt(NL)/2 for the low set, and at least |C|/2 for the high set. The exact flat criterion now proves both thresholds. Removing K-cosets from the low construction loses at most one unit of distance per removed anchor, and adding K-cosets to the high construction never hurts. The argument works for all bent indicators of the indicated size, not only the quadratic example.

An exhaustive count over every anchor set and every affine flat in dimensions two and four gives the unrestricted distance profiles

    d=2: 1,2,2,3,4
    d=4: 7,8,9,10,11,12,13,13,13,13,14,14,14,14,14,15,16.

The [archive's Grassmann/BCH/bent-tiling connection](https://github.com/eliottcassidy2000/abstract-structures/blob/37a549773a3a333de701ccef774e501884b1c1ee/abstract-concepts/grassmann-registers-bch-sidon-bent-tiling.md) uses Walsh inversion to expose saturation in a different observer. Here it is the anchor budget, not a packing dimension, that forces flat Walsh spectrum. This models correlated offset faults, not separate pair faults or a reconstruction of absolute shtuka.
