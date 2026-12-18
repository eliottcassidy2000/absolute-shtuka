# Projective-line designs balance signed quartet baselines in infinitely many dimensions

The [six-mark balanced scalar code](https://github.com/eliottcassidy2000/absolute-shtuka/blob/38558c50739781773897e9eac3f633936712e137/sources/split-witt-six-mark-balanced-scalar-quartet-distance.md) extends to n=q+1 for every prime power q>=5 with q congruent to 2 mod 3. It also extends to n=q>=6 when q is a prime power congruent to 0 or 2 mod 3, by using affine rather than projective labels. The maximal minimum scalar distance is exactly
```
(4/3) binom(n−2,2).
```
Here q only labels the design; the arithmetic place where actual brackets are read is independent of q. Sharpness on actual split data holds for residue primes p>=n.

## Equivariant baseline selection

On each four-set choose one of its three pairings as the common denominator baseline for the two signed valuations. To make the choices equivariant under a label action, it suffices that the stabilizer of each four-set fix some pairing: choose one fixed pairing per orbit representative and transport.

For projective labels use PGL_2(F_q), transitive on unordered pairs. The stabilizer action on the three pairings cannot contain a 3-cycle. In fact a 3-cycle would send an ordered cross-ratio r to 1/(1−r) or (r−1)/r. Projectivity preserves the value, so r^2−r+1=0. Then −r is a nontrivial cube root in F_q: characteristic is not three and r=−1 would give 3=0. Since 3 does not divide q−1, this is impossible. Hence the stabilizer image has order at most two and fixes a pairing. This argument applies in characteristic two as well.

For affine labels use AGL_1(F_q), again transitive on unordered pairs. If q is 2 mod 3 the group order q(q−1) is prime to three. If q is a power of three, every element of order divisible by three has order three and is a nonzero translation: affine maps with multiplier not one are conjugate to their multiplier and have order dividing q−1. Translations of order three cannot preserve a four-element set, because their orbits all have size three. The stabilizer image on pairings again has order at most two.

Transitivity on pairs makes every pair occur in the same number b of baselines. Counting two baselined pairs per quartet gives b=2 binom(n,4)/binom(n,2)=binom(n−2,2)/3.

## Distance and optimality

Every single-pair difference is visible in D=binom(n−2,2) quartet symbols and changes two scalar readings rather than one precisely in its b baselines. Any other difference has at least (n−3)^2 nonzero symbols by the [second-distance theorem](https://github.com/eliottcassidy2000/math/blob/f14f525ba9e549e282ebfd7e2a24ce20d2651173/research/heraclitus-signed-quartet-code-second-distance.md); this exceeds 4D/3 for n>=6. Thus the distance is D+b, attained by comparing a separated bank and an isolated collision. In any baseline design at least one named pair has baseline count at most the average D/3, proving optimality. For example n=9 gives distance 28, so thirteen scalar errors or twenty-seven erasures can be corrected. This is about independent scalar faults at one arithmetic place, not common-mode quartet faults or global descent.
