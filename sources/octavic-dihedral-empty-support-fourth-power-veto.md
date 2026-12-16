# A single reciprocal flip closes the dihedral fourth-power case

For every even integer beta whose named marked comparison field F has degree eight with dihedral Galois group, the projective four-vector admits no fourth-power lift in F with rational coefficients of empty finite-prime support. Combined with the [quartic classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0e6fa0f26af6fa351da0ee077d78f5027a5ce3f3/sources/octavic-even-return-empty-rational-support-square-and-real-fourth-gates.md), beta=0 is the only even integer address admitting such a fourth lift.

Proof: by the [dyadic ladder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/586610392b57be1cf1314f044b90a6be2cc50467/sources/gauss-octavic-simultaneous-rational-unit-power-ladder.md) it is enough to treat beta divisible by 8. Set K=Q(W), Delta=beta²−8, delta=9−2beta. The three quadratic characters have squareclasses Delta, delta, Delta delta. Now Delta/8 is 7 mod 8 and delta is 1 mod 8, so sqrt(2) cannot belong to F, and sqrt(−2) could only belong via Delta or Delta delta. The possibility Delta is excluded for nonzero beta divisible by 8: Delta>0, hence it cannot be in the negative squareclass. At beta=0 the field is quartic, not dihedral. Thus the only remaining possibility is that Delta delta has class −2. In particular over K, sqrt(−2) is a K-multiple of sqrt(delta), the product of the two marked discriminant square roots.

An empty-support rational ratio is ±1. For the cross ratio R=−2(Y/(WX))², the choice −1 would require sqrt(2) even for a square lift. For +1, any square root is S=±sqrt(−2)Y/(WX). Let sigma in Gal(F/K) flip X to X^(-1) while fixing Y; it negates sqrt(delta), hence also sqrt(−2). The norm of S to the fixed field of sigma is

    S sigma(S) = 2 (Y/W)².

If R were a fourth power then S or −S would be a square, and this norm would be a square in the fixed field. That would put sqrt(2) in F, contradiction. The single labeled flip is essential: the full four-element norm had already squared away the coefficient obstruction at exponent four. This result does not cover nonempty rational support or arbitrary algebraic coefficient ratios.
