# Which fixed projection directions admit a prime pattern?

[Euler's bounded-column reduction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8753330152d09fb9ed0ae8dfbb3b4ea8eb2ba0af/research/euler-three-line-linear-idempotent-height-is-sparse.md) and the [first two non-axis bands](https://github.com/eliottcassidy2000/absolute-shtuka/blob/294f35abc714d17138b1f87349ec71dbb4d404da/research/littlewood-three-mark-first-tilted-height-band.md) leave a fixed one-variable prime problem for each Bézout column. Here is the complete local dictionary for all directions. It does not assume that admissible tuples contain infinitely many simultaneous primes.

## Only two small-prime tests

Fix a primitive image column (u,v), a row (a₀,b₀) with u a₀+v b₀=1, and parametrize rows by
```
a=a₀+vt,   b=b₀−ut,   c=a+4b.
```
If all three slopes are nonzero over Z, the three absolute linear forms are locally admissible if and only if:
1. u,v have opposite parity;
2. it is not the case that u,v are both nonzero modulo 3 and v≡−u modulo 3.

At 2, c≡a, so both a,b must be odd. Their dot product with (u,v) equals 1 precisely when u,v have opposite parity; in that case exactly one of the two t residues works. At any odd p, the vanishing residues of the nonconstant forms modulo p are pairwise distinct: vanishing of any two implies a=b=0, since 4 is invertible. A form whose slope vanishes modulo p is a nonzero constant there. For c this follows from v≡4u and u c=1; the a and b cases follow directly from the same Bézout relation. At most one slope vanishes, since u,v are coprime. Thus the number of forbidden residues is 2 if p divides u v(v−4u), and 3 otherwise. This is a complete test because p≥5 cannot be covered by three residues, and at 3 the three nonzero slopes occur exactly in the excluded case.

As a compact record of the mod-p counts, the singular series of an admissible nondegenerate direction is
```
(9/2) · ∏_(p≥5) [(1−3/p)/(1−1/p)^3]
      · ∏_(p≥5, p | u v(v−4u)) [(p−2)/(p−3)].
```
The leading product converges absolutely because its factors are 1+O(p^−2); the second product is finite. This formula counts only local feasibility factors. Among primitive directions the two finite tests retain proportion 1/2 in enlarging symmetric boxes: modulo 2 they retain two of the three nonzero pairs, and modulo 3 six of the eight. Uniformity on these nonzero pairs follows by inclusion–exclusion for the gcd, or by separating the 2- and 3-factors in the ordinary primitive lattice-point count. Removing the finitely many primitive directions of zero slope does not affect this proportion.

## The slope that vanishes over the integers never improves the minimum

There are the two coordinate-axis cases and the directions v=4u, with u=±1. In the latter case c=±1. Such a tilted projection can always be strictly improved by an axis projection: if b=t and c=ε, then a=ε−4t, and the axis row (−ε,t) has third read 4t−ε=−a, preserving precisely the same roughness constraints. It costs |t| instead of 4 max(|a|,|t|). (A projection with b=0 cannot preserve the second mark.) Hence the globally minimal projection either uses a coordinate axis or belongs to a genuinely three-form pattern.

## Exact asymptotic cost along a fixed non-axis direction

For a nondegenerate direction define m=max(|u|,|v|) and d=min(|u|,|v|,|v−4u|). The row-plus-column height is m²|t|+O(1), while the least absolute marked read is d|t|+O(1). Thus for any unbounded sequence of cutoffs with projections in this direction and heights O(B), the lower ratio of height/B is at least m²/d. If the three linear forms in this direction are simultaneously prime up to sign infinitely often, set B to one less than their smallest absolute value: the resulting ratios approach m²/d. Conversely an unbounded sequence of cutoffs with height O(B) in this fixed direction forces infinitely many such prime triples, because the nonzero read magnitudes are O(B)<q². These equivalences use no prime-pattern conjecture. They explain why a sign change in the third read can change the effective threshold even when the Bézout-vector height does not change.
