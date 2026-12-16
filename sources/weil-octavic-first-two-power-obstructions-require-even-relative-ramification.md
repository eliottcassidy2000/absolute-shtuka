# The first two octavic power obstructions need ramification, not residue extension

Extend the [simultaneous rational-unit power ladder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/586610392b57be1cf1314f044b90a6be2cc50467/sources/gauss-octavic-simultaneous-rational-unit-power-ladder.md) from the minimal dyadic carrier E to larger finite local extensions L. The three ratios are the two within-pair ratios X⁴, Y⁴ and one cross ratio C=−2Y²/(W²X²); at each test we allow a separate rational 2-adic unit multiplier. For the first two even β classes, repairing the first failed test has **minimal relative degree two and necessarily even relative ramification index**. It is achieved by a totally ramified quadratic extension, with unit multipliers all equal to 1. So no enlargement of the residue field can repair either test on its own.

This is a local statement about the first failed powers and the named carrier. It does not compute the minimum enlargement in the β≡0 mod 8 eighth-power case, give a global rational unit lift, or supply comparisons across primes.

## β≡2 mod 4: a square requires a missing ramified squareclass

Here E/Q₂ is the degree-eight D₄ extension, with e=4 and f=2, from the [even-address splitting calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c03c7b58e6c7599944f76f15be59fb1f2caeb32f/sources/gauss-octavic-even-rational-dyadic-splitting-units.md). Its three quadratic subfields have rational classes −1, 5 and −5, all of even valuation. Both within-pair ratios already are squares. Since C=−2(Y/(WX))², repairing the cross ratio with a rational unit r forces L to contain sqrt(−2/r). That rational quadratic field has odd valuation squareclass, so it is disjoint from E over Q₂. The compositum has Galois group D₄×C₂. Its maximal unramified quotient is cyclic, and must have order at most two because the abelianization has exponent two. Consequently the compositum still has f=2 and is totally ramified quadratic over E. Every repair field contains it, so its relative ramification is even. Choosing r=1 gives the sharp extension E(sqrt(−2)).

## β≡4 mod 8: the cross ratio veto survives all odd relative ramification

Here E=Q₂(ζ₈). Use the reciprocal choice in [Euler's cross-pair calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6916271fbf0949111bb62cf7d7568f86ebaec9fe/sources/octavic-even-return-cross-pair-fourth-power-veto.md), giving a square root V of C with v_E(V−1)=3 and v_E(C−1)=6 for v_E(2)=4. Changing either reciprocal choice multiplies C by a fourth power, so it does not affect the test. X⁴ and Y⁴ are already fourth powers. Adjoining sqrt(V) suffices for C itself, hence gives a repair of degree at most two.

Suppose an extension L with relative ramification j odd repairs C/r=u⁴ for a rational unit r. Set v_L(2)=4j and π=ζ₈−1, so v_L(π)=j and π⁴/2 reduces to 1. Reduction of u⁴ gives 1, so u has residue 1. For s=v_L(u−1), the binomial expansion gives
```
v_L(u⁴−1) = 4s  if 0<s<2j;
v_L(u⁴−1) ≥ 8j  if s≥2j.
```
The first equality is strict dominance of the fourth-power term over the terms with coefficients 4,6,4. If r≡1 mod 4, then v_L(C/r−1)=6j. That cannot be ≥8j or divisible by four, since j is odd.

If r≡3 mod 4, the target has depth 4j and leading residue 1 after division by π⁴: C≡1 at deeper level 6j and (r−1)/2 has residue 1. Hence s=j and the residue of (u−1)/π has fourth power 1. Over any characteristic-two residue field this residue is 1, so u/ζ₈ lies strictly deeper than j. Its fourth power is C/(−r), again of depth 6j, impossible by the previous valuation argument. There is no assumption on the residue degree of L.

Thus any repair has even j, while adjoining sqrt(V) is a repair of degree at most two. It follows that the explicit quadratic is totally ramified and is minimal.

The shared [marked companion lattice](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0968ef3ce0839dda9548ea847d223c5ca333ce70/sources/octavic-one-marked-quartic-order-two-operators.md) and the height chart retain different operations; adjoining an unramified splitting digit can restore a residue mark, but cannot supply the ramification needed by these power tests. Compare [the direct height estimate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/819dba41b0a5d5ad71bc5c2db6b2c1402c4dc8a3/sources/weil-octavic-box-four-direct-tuple-and-joint-radical-height.md), which does not distinguish either obstruction.
