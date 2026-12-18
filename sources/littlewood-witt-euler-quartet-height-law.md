# The split Witt Euler loss is measured by primitive quartet heights

The [graphic forest bound](https://github.com/eliottcassidy2000/math/blob/83e8d0d23d3a3e9aeafce7fd9994f8dafe110a14/research/frobenius-witt-graphic-forest-factor-uniform-euler-upper.md) absorbs the local polynomial factors and gives a uniform upper bound. One can also read the scale of the loss directly from rational projective invariants, without choosing an affine height for any node.

Use the [normalized split product](frobenius-witt-projective-normalized-euler-product.md), with g=3d/2≥6. For each unordered quartet of named nodes form the three signed paired bracket products A,B,C (with signs so A+B+C=0 by Plücker). Clear denominators and divide by their gcd, leaving a primitive integer triple unique up to common sign. Put
```
D_4 = product over quartets of |ABC|,      L=log D_4 .
```
This is frame-independent. For one quartet its contribution to L lies between 2h−log 2 and 3h, where h is the usual logarithmic projective height log max(|A|,|B|,|C|). So L is comparable to the sum of ordinary quartet cross-ratio heights, up to fixed constants.

Let U be the finite residual Euler product, and for a clade of size h put
```
gamma(h) = [h(g−h)/(g−1) − 1_(3 does not divide h)]/3,
b(h) = binom(h,2) binom(g−h,2).
```
For 2≤h≤g−2 let c_min,c_max be the minimum and maximum of gamma(h)/b(h). Then
```
−c_max L − O_g(1+L/log(2+L)) ≤ log U
                              ≤ −c_min L + O_g(1+L/log(2+L)).
```
In the first nontrivial case g=6, the ratios are 1/30 for a 2|4 split and 1/15 for a 3|3 split. These ratios are sharp for the **local edge charges**, not asserted to be optimal global exponents under rational realizability constraints.

## Why quartets give the height

At a finite place divide the three bracket products by their common valuation. Their remaining valuations are 0,0,t with t≥0 because the three sum to zero. In an integral affine chart, the valuation of each bracket is the sum of the lengths of the clades containing both leaves. Compare the three pairings of the quartet. An edge carrying zero, one, three or four of its leaves contributes equally to all three pairing sums. An edge carrying two leaves contributes once to the pairing containing those two together and zero to either other pairing. Two edges separating a quartet 2|2 give the same quartet split because clades are laminar. Hence t is exactly the sum of lengths on the edges splitting the quartet 2|2. This also proves the assertion in another chart, since the primitive bracket triple is invariant.

Every edge of size h separates exactly b(h) quartets in that way. Consequently there is an exact identity
```
L = sum_p log(p) sum_C b(|C|) ell_C .
```
In particular only genuinely charged edges appear; common depth and a whole-bank-minus-one clade are invisible to quartets and have zero gamma too.

## Controlling the forest factors globally

The local result gives `log U_p = −log(p) sum_C gamma(|C|) ell_C + log P_G + O_g(1)`, with `1≤P_G≤product_C(1+ell_C)` over charged clades. At large primes with no charged clades the exact factor is one; the finitely many small primes with no charged clades contribute O_g(1). For L sufficiently large, split the remaining primes at sqrt(L). At the small primes, clade lengths are O(L), there are O_g(1) clades per prime, and there are at most sqrt(L) primes, giving total error O_g(sqrt(L) log L). At the large primes, log p≥(log L)/2, each charged b(h)≥1, and `log(1+ell)≤ell`. Both their number and the sum of their clade lengths are O_g(L/log L), from the exact height identity. This proves the error term. Finally compare each gamma(h) term with b(h) times c_min or c_max.

For local sharpness of the edge ratio, take p sufficiently large, place h leaves in one clade of length n with distinct residues after rescaling by p^n, and put all remaining leaves at distinct external residues. As n→∞ the log of the forest factor is O_g(log n), whereas both the local quartet height and the loss are linear in n. The ratio of their slopes is exactly gamma(h)/b(h). This calculation controls a split local invariant and its rational product, not an archimedean realization or a global shtuka gluing map.
