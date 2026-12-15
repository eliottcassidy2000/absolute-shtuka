# What has an inverse in the released depth comparison?

The [original M58801, lines 13–65](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M58801.lean#L13-L65) and [reading counterpart](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/87b6868a08b7347a22fec2056121c64fbd835711/Edition/P/CoordinateModels/F/FrobeniusDescentForWittPolynomials.lean#L13-L65) agree on the named one-way square. The original `w199037` is the reading `transferMap`; `w401531` is `frobeniusDepthLift`; `w856641` is `depth_lift_frobenius_lift`. This is source inspection and an elementary algebraic argument, not a fresh Lean kernel build.

## Exact inverse on the named image

In positive depth d(l), `frobenius_lift_X_eq` (the generator formula next to the square) identifies transfer on X_l as X_{(l,0)} to the power P_l=p^(d(l)−1). The indices (l,0) are different for different l. Expand as a polynomial in the marked coordinate variables. Membership in the transferred image is equivalent to the following two tests on every monomial with nonzero coefficient:

1. No coordinate at positive Witt level is used.
2. The exponent at (l,0) is a multiple of P_l for every l.

Indeed, the generator formula sends the source exponent vector α to the marked vector with bottom exponents P_l α_l and all other exponents zero. This map is injective on monomial addresses, and the algebra homomorphism fixes coefficients in K. Thus one obtains a coefficient-preserving inverse on the image by dividing bottom exponents by P_l and restoring labels. This is not the map obtained by extracting a p-th root of every coefficient; it does not require perfect coefficients.

For two marked positive depths e≤d denote transfer by T_e,T_d and the released depth map by D. The displayed Lean square gives D T_e=T_d in characteristic p. Therefore its restriction to the two named transferred images has a genuine two-sided inverse: read the divided exponent address at depth d, then re-encode it at depth e. The source-address proof explains why this comparison is stronger than matching residue orbit counts. It gives no reverse map on the full coordinate ring. For example when d(l)≥2, the bottom-coordinate monomial with exponent one at l is already outside the image at depth d, even though it has no positive-level coordinates.

## What to inspect next

The [opposite frieze shears](https://github.com/eliottcassidy2000/math/blob/6a171d4d8f50a4ee9f331c19e69eb652eaee34c3/research/frieze-eighth-wedge-opposite-shears-exact-compatibility.md) give an explicit two-read recovery *on* a different marked carrier and fail as a dictionary if the source orientations have already been forgotten. Here the marked exponent lattice is the exact image test, not the wedge's signed classes. The next source audit is to apply these two tests to the **particular polynomial supplied to the downstream descent lemma**, before interpreting the formal inverse as an arithmetic return. Project 11's Witt lift does not by itself show that the downstream polynomial is in that image, or that tests at different primes refer to one common integral object.
