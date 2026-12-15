# How much thickening recovers a restricted Roth carry table?

The [coset block decomposition](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f90ed2860f4e42164b0bd5e93189f0425f00253e/notes/first-roth-carry-restricted-coset-ranks.md) and its [near-full-rank refinement](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0eb94e5c66afae53bb1da2974e8f8f466b827604/notes/first-roth-carry-coset-unions-near-full-rank-bound.md) count the reduced address table. Ramanujan asked what happens if the retained cosets are thickened by a cubic power of their defining equation. The answer: **one-sided depth three restores every reduced column direction whenever there are at least as many row cosets as column cosets**, and depth two does not always suffice.

## Jet blocks with the original marks

Let p be odd. On powered nonzero addresses X,Y divide out the column unit and use the finite logarithm kernel L(αX/Y), L(z)=Σ_(1≤j<p)z^j/j. For a subgroup of order h let g=(p−1)/h. Replace a row coset by its scheme (X^h−A)^J=0, and a column coset by (Y^h−B)^K=0. Here A,B are nonzero g-th roots of unity. Write U=α^h X^h,V=Y^h and absorb the scaling into the row-center set U_0. Multiplication by α^i X^i and Y^(−i) and the choice of local parameter are units in the named local rings. The i-th character block, 1≤i≤h, is the coefficient matrix of

    S_i(U/V) = Σ_(0≤t<g) (U/V)^t/(i+th)

at each marked center pair, truncated separately in U−a through order J−1 and V−b through order K−1. The full rank is the sum of the block ranks. Indeed the ring of the thickened cosets on each side is free over its powered-head ring with character basis 1,X,…,X^(h−1) (and likewise for Y). Reindex the zero character by i=h; X^h and Y^h are units, so this changes only invertible block factors. This is a thickened version of the same decomposition, without choosing or conflating infinitesimal directions on distinct cosets. In an actual raw-head binomial chart with p>d the power map is étale at each nonzero head, so these local Taylor jets also transfer to the raw head after tracking the address.

## One-sided sharp depth and the exact middle case

Keep V reduced, and fix a lane i. A column combination has the form P(U)=Σ_(b∈V_0) c_b S_i(U/b). Apply the first-order operator T=i+hU∂_U:

    TP = Σ_b c_b (1+U/b+...+(U/b)^(g−1)).

At a row center a∈U_0 this is g c_a if a is also a column center, and 0 otherwise. Thus when P already vanishes on all row centers, the additional first-derivative constraints say **exactly** that the coefficients c_b on the overlapping centers are zero. The rank at depth two is therefore |U_0∩V_0| plus the rank of the original reduced block restricted to its nonoverlapping columns.

If P vanishes to order three at every row center, TP and its first derivative vanish there. The overlap coefficients are zero as above. At each row center outside V_0, differentiation gives a Cauchy system with entries g/(a−b) on the remaining columns, since the derivative of the geometric sum at U=a equals g/(a−b) for a≠b. There are at least as many nonoverlapping rows as remaining columns when |U_0|≥|V_0|. The Cauchy matrix is injective: clear the distinct denominators of a proposed vanishing combination, then use the degree bound and finally evaluate at each pole. Thus all c_b vanish, in every Fourier lane. This restores the entire reduced-column rank h|V_0|. It does not assert full rank on the larger column space if column jets are also added.

For singletons the order is exact: if S_i vanishes at a/b=1 it has a simple zero; if it vanishes at a nonidentity g-th root of unity it has a double zero, because the geometric sum has a simple zero there and h(a/b) is a unit. For example p=7,h=1,i=1, and scaled ratio a/b=3, the value and first Euler derivative vanish but the second Euler derivative is 3 modulo 7. On an index-two quotient the nonidentity ratio never loses a lane, so depth two suffices there. Both statements concern ordinary Taylor/Hasse jets on marked heads, not arbitrary higher Witt output reads.

The one-sided depth-two and depth-three claims were additionally checked in 6140 exact matrix cases; the singleton orders were tested in 8024 cases. This does not give a jet bank inside the published selector: source admissibility still requires the actual marked head layout and the derivative/multiplier caps. In particular this is distinct from [individual slope clearing](https://github.com/eliottcassidy2000/absolute-shtuka/blob/afa0299de402bdd7ea4bc0fdec3c87dcfcbad864/notes/roth-first-carry-exact-clearing-cost-per-named-slope-read.md) and from [exact discount of a marked donor-linear row](https://github.com/eliottcassidy2000/absolute-shtuka/blob/29e04f3ffb7fdb28d4e565f82bb08e59bdc006e6/notes/roth-binomial-donor-linear-exact-discount-ceiling.md).
