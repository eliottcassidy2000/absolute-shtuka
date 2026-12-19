# Three erasures: a sharp cross-prime cube bank when 2 is present

The [two-erasure combination theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cda4edad0330ad01da9fcfd8623ed4a18443b01c/research/riemann-primewise-row-combinations-two-erasure-cutoff.md) reduces synthesis to parity-check geometry. For three erased rows, if the finite prime set includes 2, the exact optimum is the smallest n=d+t with t≥3 such that

    d+t ≤ 2^(t−1).

A single integer 0/1 parity-check matrix works over **every** field at those parameters. Thus adding odd primes to a bank that already handles 2 costs nothing.

## Binary lower bound

A parity check of redundancy t needs every set of at most three columns independent, since the associated linear code must have distance at least four. Over F₂ its column set C has no zero, no repetitions, and no distinct x,y,z with x+y=z. For any a in C the translates C and a+C are disjoint: an overlap would give a forbidden triple, unless a zero column were present. Hence 2|C|≤2^t. The dimension-rank bound also forces t≥3.

## A universal construction

Take n columns of the form (1,x), with x a distinct Boolean vertex in {0,1}^(t−1). Include x=0 and the t−1 coordinate vertices, so that the check has a unimodular t-column minor. No two columns are proportional over any field. No three distinct Boolean points are collinear over any field: if x,y differ in some coordinate, the affine parameter of a point on their line would have to be 0 or 1 in that coordinate in order to remain Boolean. Thus the nullspace code has distance at least four after reduction at every prime.

The unimodular minor also puts the parity check into integral systematic form, producing one integer generator template over all primes. To apply it when local basis combinations differ, choose a local basis of each row lattice modulo its prime and use CRT on the coefficients in the existing bank, as in the two-erasure proof. After three erasures the reduced generators still span, so Nakayama restores the full local lattices.

For rank four the two-erasure optimum over a bank containing 2 is seven rows, whereas the three-erasure optimum is eight. If only odd primes occur the same cube gives an upper bound, not necessarily the optimum. This complements the [physical row budget](https://github.com/eliottcassidy2000/math/blob/558aadd411abfe80072185efa10386703cdd1066/research/hadamard-primewise-physical-row-bank-sharp-erasure-cost.md) and the [finite line-test geometry](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a555c0baf8e5863bda34c7c894ac2be4e9d99028/research/riemann-shared-line-tests-spanning-rank-sharp-floor.md); it does not require or supply Frobenius descent.
