# An uncollapsed octavic companion and its exact two Smith losses

The [height companion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/996c38ca4bbfe1b10a2eb45fb149eaeff370cb9a/sources/riemann-octavic-reciprocal-quotient-companion-and-newton-ledger.md) can collide at good primes, as in [Turing's marked Frobenius examples](https://github.com/eliottcassidy2000/absolute-shtuka/blob/db194ac5b7aae60cc13f6b472af9d750a7c14600/sources/octavic-marked-frobenius-versus-companion-collisions-20261216.md). There is a different monic quartic that retains all four **finite marked sheets**, and a single odd cubic (up to translation) relating both carriers. The change-of-generator lattice has exactly two nontrivial Smith slots. This concerns the finite arithmetic chart, not Frobenius on general shtuka objects.

## Marked generator and height readout

Let beta=W+2/W, Delta=beta²−8, delta=9−2beta. Put u²=1−4/W, v²=1−2W, the two named radicals recording the reciprocal choices. The four sheet values are the roots ±u,±v of
```
  Q_beta(Z)=Z^4+(2 beta−2)Z²+delta.
```
Indeed u²+v²=2−2beta and u²v²=delta. The discriminant is 16 u²v² (u²−v²)^4 = 256 delta Delta². Thus the marked companion is étale at every odd prime not dividing Delta delta; it has **no additional** good-prime collisions at beta=0 or 3. Each root z retains a named address (1−z²)/2, equal to W or 2/W, as well as its own sign.

Choose the signs so v=(W/2)(X−X⁻¹) and u=(Y−Y⁻¹)/W. Then the height-chart numbers normalize to
```
   W X² = beta−4 + (2/W−2)v,
   (2/W) Y² = beta−4 + (W−2)u,
```
and the other roots use the opposite signs. Both formulas have the same readout at z:
```
   R(z)=beta−4 + 2z(1+z²)/(1−z²).
```
Modulo Q_beta one has (1−z²)(z²+2 beta−1)=8. Therefore over Z[1/2,beta] the readout is the polynomial
```
   R(z)=beta−4 + (z³+(2 beta−5)z)/2.
```
It maps the marked companion roots, with multiplicity, to the height polynomial roots. The height of the original source tuple is still read by those images, not by the unmodified spectral radius of Q_beta.

## Exact loss of precision under the readout

Let A be the rank-four free algebra with basis 1,z,z²,z³ cut out by Q_beta. Work over Z[1/2,beta], or specialize beta to an integer and work over Z[1/2]. Set y=z³+(2 beta−5)z, so translation and division by 2 do not change the lattice spanned by 1,R,R²,R³. Straight division by Q_beta yields the two identities
```
 y² = 2 beta z² + (2 beta−9)(2 beta−8),
 y³ − (2 beta−9)(2 beta−8)y = 2 beta [(2 beta−9)z − 3z³].
```
The even change-of-basis block has diagonal 1, 2 beta after clearing its constant term. In the odd block (basis z,z³) the two columns after the same clearing are
```
    [ 2 beta−5    2 beta(2 beta−9) ]
    [     1             −6 beta   ].
```
Pivot on its unit entry 1; its determinant is −16 beta(beta−3). This proves an elementary diagonal form equivalent to
```
    diag(1, 1, beta, beta(beta−3)).
```
In particular after specialization away from beta=0,3, the local cokernel at any odd prime has two exact lengths v(beta) and v(beta)+v(beta−3), omitting length zero. At beta=0 the readout span has rank two; at beta=3 it has rank three. These identities give a direct rank/index explanation of the extra discriminant factors, not just a determinant. They do not require a Smith theorem over the polynomial ring: the displayed elementary pivots work universally.

## Recover the good-prime example

At beta=10 modulo 7, Q_beta=(Z²+1)(Z²+3). The pair with Z²=−1 is nonsplit and has the genuine Frobenius transposition; Z²=−3 gives the two fixed points. In the first pair, R(Z)=6 because its odd coefficient is proportional to Z²+1. Thus the height companion collapsed that pair but the marked generator restores it without passing to ramified fields. The index calculation shows one odd-prime digit is lost here (v_7(beta−3)=1). This is a finite étale model of actual arithmetic Frobenius on the named four sheets, not merely size-of-image Frobenius invariance, and not the comparison arrows across primes required by an absolute shtuka.
