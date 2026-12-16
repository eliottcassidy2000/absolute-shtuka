# Good Frobenius can survive a bad octavic companion

Let beta be even integral, Delta=beta²−8 and delta=9−2beta. Use the [marked field and its dyadic classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c03c7b58e6c7599944f76f15be59fb1f2caeb32f/sources/gauss-octavic-even-rational-dyadic-splitting-units.md), the [full field discriminant](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5b2581f1ae3403b9644815799714af5c382b18ac/sources/octavic-even-return-exact-odd-ramification-discriminant-20261216.md), and the [unordered height companion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/996c38ca4bbfe1b10a2eb45fb149eaeff370cb9a/sources/riemann-octavic-reciprocal-quotient-companion-and-newton-ledger.md). This separates actual Frobenius on the finite marked Galois chart from ordinary matrix spectral data. It does not construct Frobenius transport on arbitrary shtuka objects.

## The companion discriminant

The monic quartic P is the product of two monic quadratics with common linear term −(2 beta−8)T and constant terms W² and 4/W². Their resultant is (W²−4/W²)². Their individual discriminants are
`16 (1−2W)(1/W−1)²`, `4(1−4/W)(W−2)²`,
from the reciprocal root differences. Multiply them using `(1/W−1)(W−2)=3−beta` and take the square of the resultant. The exact answer is
`disc(P)=64 · delta · (beta−3)² · Delta² · beta⁴.`

The factors beta and beta−3 can therefore make the companion inseparable mod l at a prime where the marked field is wholly unramified. If l is odd and l∤Delta delta:
* beta≡0 makes the two quadratics coincide, with discriminant 72 for their common quadratic.
* beta≡3 makes exactly one of the two quadratics have a double root (the chart with W=1 for the first pair or W=2 for the second). This is a reciprocal-pair collision, not a field ramification.
* The other addresses have four distinct roots mod l.

At beta=0 the characteristic-zero companion itself has two doubled roots, P=(T²+8T−2)². Its root field is Q(sqrt2), whereas the marked field is Q(zeta8). Keeping the common matrix height therefore does not recover the marked field.

## Exact marked Frobenius at the good odd primes

For l∤2 Delta delta, Frobenius on the finite chart `W+2/W=beta, u²=1−4/W, v²=1−2W` is computed as follows. The two marked pairs are the reciprocal X and Y options; interpret cycle type on the four labeled slots (even if companion roots collide).

* If Delta is square mod l, retain the two pairs without exchanging them. Choose one W in F_l and read the two Legendre symbols of 1−4/W and 1−2W. Frobenius swaps precisely the pairs with nonsquare radicand. Its types are 1+1+1+1, 2+1+1, or 2+2.
* If Delta is nonsquare mod l, Frobenius exchanges the two pairs. The two radicands are conjugate over F_l and their common norm is delta. If delta is square mod l, their square roots lie in F_(l²) and the type is 2+2. Otherwise they need F_(l⁴) and the type is a single 4-cycle.

The second claim follows since an element of F_(l²) is square iff its norm is square in F_l; equivalently, raising the norm to (l−1)/2 gives the original element raised to (l²−1)/2. A simultaneous exchange of both reciprocal pairs can cancel or retain one sign depending on this norm, so the return address alone does not fix the period.

For a concrete good-but-collided chart, take beta=10 at l=5, with Delta=92 and delta=−11 both units. Delta is nonsquare and delta is square modulo 5, so the marked Frobenius has type 2+2, despite the companion having repeated roots since beta=0 mod 5. At the same beta=10 but l=7, beta=3 mod 7 and Delta,delta are units. Choose W=1 in the residue field. Its reciprocal X pair collapses in the companion, but the radicand 1−2W=−1 is nonsquare, so marked Frobenius still swaps those two slots. The other radicand is −3=4 mod 7, a square, so the marked type is 2+1+1. The companion's distinct residual roots are all in F_7: the hidden swap is genuinely invisible there.

These are separate kinds of test: discriminant of the field, discriminant of a particular matrix chart, and the marked Frobenius action over the residue field.
