# A polylogarithmic nontorsion budget in the zero-height Mordell shift

The [two-track binary norm shift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a6104da427c131828a5325f267343f004cc9440/sources/mordell-zero-height-torsion-two-track-twelve.md) gives degree 4U+12V+2W+2, where U counts nonzero nontorsion exclusion records, V counts torsion records away from ±1, and W counts records at ±1. The same two-track block already supplies enough nontorsion randomness. There is no need for a separate linear-degree monomial block. With L=ceil(log2(2U+1)), take
[
m=\max\{3V,\;4(L-1)^2+1\},
qquad \deg \ell\le 4m+2W+2,
]
omitting the second term in the maximum when U=0. This is O(log²(U+1)+V+W), and the U and V contributions use a shared maximum, not additive degrees. This is a source-level shift selection result; it is not a Lean rebuild, a change to the final Mordell estimate or evidence of a global shtuka definition.

## Uniform atom bound away from torsion

Let q be a nonzero algebraic number that is not a root of unity. For m fair independent bits, consider B=Σ_{i=0}^{m−1} ε_i q^i. For any target and any positive integer L with m≥4(L−1)²+1, the atom is at most 2^(−L).

* If q is not an algebraic unit, all binary sums are distinct. A collision gives a polynomial relation with coefficients 0,±1. Removing initial powers produces a relation whose constant and leading coefficients are ±1. This makes both q and 1/q algebraic integers.
* Otherwise set d=[Q(q):Q]. If d≥L, the first L powers are independent over Q. Condition on all other bits.
* If d<L, [Dimitrov’s Schinzel–Zassenhaus theorem](https://annals.math.princeton.edu/articles/22975) supplies a conjugate z with |z|≥2^(1/(4d)), using the reciprocal of the monic unit polynomial. Condition on all bits except those at exponents 0,4d,8d,…,4d(L−1). The remaining bits are injective: after conjugation multiplication by z^(4d) has modulus at least 2, so in any difference the last nonzero term strictly outweighs the finite sum of earlier terms. These indices fit because d≤L−1. This is an exact equality argument; it does not bound approximate concentration at the original embedding.

The premise m≥4(L−1)²+1 implies m≥L, so the nonunit and high-degree cases use at least L bits. If all the q in the exclusion list are nonunits, m≥L alone is sufficient.

## The shared block

Write H=2W+2. For each i=0,…,m−1 independently choose one exponent in {H+4i,H+4i+2}, and one in {H+4i+1,H+4i+3}. At a nonzero b≠±1, modulo a deterministic offset and nonzero multiplicative factor, the random evaluation equals Σ (ε_i+bη_i)(b⁴)^i. If b is nontorsion, so is q=b⁴. Condition on the second track and apply the atom bound above. If b is torsion other than ±1, use the previous two-track atom estimate 3/(2m). If U>0, all nontorsion exclusions cost at most U·2^(−L)<1/2; the torsion cost is ≤1/2 for m≥3V, with an absent family contributing zero.

At b=+1 the paired block always contributes 2m; at b=−1 it contributes zero. Fix the constant term c to handle branch value zero as in the earlier norm proof, then choose an even prefix t²+…+t^(2k), with k∈{0,…,W}, to avoid every ±1 exclusion. Each such record removes at most one k. That prefix and the paired block occupy disjoint exponents, and all nonconstant coefficients are 0 or 1. In the all-nontorsion case the same reasoning gives O(log U) degree if every branch multiplier b⁴ is a nonunit.

For weighted nonnegative integral losses, let the totals in the two nontrivial families be U and V and the allowed loss be A. Replace L by ceil(log2(1+2U/(A+1))) and 3V by ceil(3V/(A+1)); the expected charge is <A+1 (with the empty case immediate). The ±1 prefix can still avoid its W records outright. The weights must independently bound actual lost denominator degree; repeated local jets are not determined by the value alone. Under that hypothesis some integer-valued loss is ≤A.

The proof preserves the finite norm-denominator interface and does not charge a new nonconstant coefficient height. The constant-term cost at a zero branch is unchanged. The comparison to the final arithmetic height statement remains separate.
