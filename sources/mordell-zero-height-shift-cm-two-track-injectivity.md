# The Mordell two-track block is injective on CM units

The recent [polylogarithmic nontorsion bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3bba769d69e7191898b8b5598235cc960e8a4dc0/sources/ramanujan_mordell_nontorsion_polylog_zero_height_shift.md) conditions away one of the two tracks. At a nonzero nontorsion branch value b that is either a nonunit or lies in a totally real or CM field, **both tracks together are injective**. The exact single-value collision probability is at most 4^(−m) using m four-slot groups. No separate block or coefficient-height charge is needed. For branches in this family the degree charge is O(log(U+1)), with one four-slot group per two bits rather than one group per bit. The unrestricted unit branches keep the preceding polylogarithmic bound.

## A golden-ratio conjugate with elementary proof

Normalize away the deterministic offset and the common nonzero factor of the paired block. Its variable part is
```
F_b(e,f) = Σ_{i=0}^{m−1} (e_i b^(4i) + f_i b^(4i+1)),
e_i,f_i in {0,1}.
```
If b is not an algebraic unit, an equality for different inputs is impossible: subtract the sums and remove the common starting power of b. The resulting polynomial has leading and constant coefficient ±1, so b and b^(−1) would both be algebraic integers.

Otherwise, in a CM field use the central complex conjugation c, which satisfies σ(c(b))=overline(σ(b)) under every embedding. In a totally real field use c=identity. Then beta=b c(b) is a totally positive unit and beta≠1. Indeed beta=1 would put every conjugate of the algebraic integer b on the unit circle, making b a root of unity by Kronecker: the powers b^j have monic integral polynomials of bounded degree and uniformly bounded coefficients, so only finitely many powers occur. Thus beta+beta^(−1)−2 is also a nonzero totally positive algebraic integer. Its norm is a positive integer, so for at least one embedding
```
|σ(b)|² + |σ(b)|^(−2) − 2 ≥ 1.
```
Consequently max(|σ(b)|, |σ(b)|^(−1)) ≥ φ=(1+√5)/2. This only needs the stated conjugation identity; a single real embedding is not enough. Unlike the general [Dimitrov bound](https://annals.math.princeton.edu/articles/22975), the constant here does not deteriorate with degree.

## Both tracks are separated at once

If |σ(b)|<1, reverse the exponents by j↦4m−3−j and multiply by a nonzero power; the exponent pattern {0,1,4,5,...,4m−4,4m−3} is invariant under this reversal, exchanging its two tracks. Thus work with a multiplier z of modulus R≥φ. In any difference polynomial of the displayed form, the highest nonzero term outweighs the sum of all terms below it.

* If its exponent is 4i, the ratio of possible earlier magnitude to its magnitude is at most (1+R)/(R^4−1)<1.
* If its exponent is 4i+1, the corresponding ratio is at most R^(−1)(1+(1+R)/(R^4−1))<1. At φ the latter inequality follows from (φ−1)(φ^4−1)=φ+2>φ+1; it persists since (1+R)/(R^4−1)=1/[(R−1)(R²+1)] decreases whereas R−1 increases.

This works for complex z by the triangle inequality, with no claim about numerical separation at the original embedding. Therefore all 2^(2m) outputs are distinct.

## Shared allocation at the norm input

Let C count exclusions of the type just proved; U count the remaining nontorsion exclusions; V count nonreal torsion exclusions, and W count tests at ±1. Keep the same paired block, the same constant for the test at 0, and the same even prefix for ±1 as in the source proof. With L=ceil(log2(4U+1)), choose the maximum of the following nonempty-family requirements:
```
m ≥ ceil(log4(4C+1))       if C>0
m ≥ 4(L−1)^2+1             if U>0
m ≥ 3V                      if V>0.
```
The C and U families each contribute strictly less than 1/4 to the union-bound loss probability; V contributes at most 1/2 by the [two-track torsion bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a6104da427c131828a5325f267343f004cc9440/sources/mordell-zero-height-torsion-two-track-twelve.md). Thus some binary paired block avoids all forbidden values at the nonzero branches. The degree stays at most 4m+2W+2, and the prefix treatment at 0 and ±1 is unchanged. If all branch values are real and the geometric branch set is rational and consists entirely of real values, each such b is totally real and the nontorsion contribution is logarithmic. No claim is made for an isolated real branch with nonreal conjugates.

This transfers the [same marked norm denominator](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cf9f1cf7ef1183d207d53abd0cd78c240b6fc8f1/sources/mordell-symbolic-norm-ramification-and-fixed-denominator-bank.md), not the later arithmetic height conclusion. The coefficient-height budget is unchanged because the two-track coefficients remain 0 and 1. Archive connection: the [shared-height register](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/shared-height) is why the embedding is used only to refute an exact collision on the same bit word, not to substitute another shift at each place.
