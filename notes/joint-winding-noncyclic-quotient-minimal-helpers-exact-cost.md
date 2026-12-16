# A noncyclic marked quotient needs g helpers, and still pays full winding cost

Extend the [prescribed cyclic index construction](https://github.com/eliottcassidy2000/math/blob/dd9cfd10e09dba0467d83c08d8a10381d05c6db8/research/joint-winding-prescribed-index-and-inverse-phase.md). Take any nontrivial finite abelian quotient with g invariant factors 1<δ_1|...|δ_g, in d>=g named clock coordinates. There is a saturated bouquet with exactly d+g rings such that:
* the designated d-ring bank has precisely this quotient, not just its order;
* g extra rings are necessary and sufficient;
* the smallest index among all independent named banks is δ_1;
* a coordinate-unit repair still has the full saturation exponent, and its multiplicity price is explicit.

## Carrier and quotient

Let b be a large multiple of every δ_i. Set δ_i=1 for g<i<=d. Let v_i=e_i+b e_(i+1) for i<d and v_d=e_d. These are an integral basis. Put the d named rings at windings δ_i v_i, the first helper at c e_1 with gcd(c,δ_1)=1 and c>=δ_1, and the other g−1 helpers at v_i for i=2,...,g. Take c comparable to b and all rings of equal length L=M max(δ_g b,c), realized by parallel signed coordinate steps and padding as in the cyclic construction (M>=3). They share a single vertex.

The named quotient is direct sum Z/δ_i in the v-coordinates. The i>=2 helpers erase their components, and the first helper generates the remaining cyclic coordinate. No fewer than g helpers can generate the quotient: reduce at any prime dividing δ_1 to obtain a g-dimensional vector space. The least nonzero determinant of any d-ring choice is δ_1: without the first helper, expand in v-coordinates along the first row, whose only possible nonzero entry is δ_1. With the first helper, the whole determinant is divisible by c, because that vector is c times an integral vector. The value δ_1 is attained by using the original first ring and the short helpers in every other nontrivial quotient direction.

## Exact physical repair of e_1

Let z count signed visits to the first helper. After paying it, the original bank and its axis helpers must supply the v-coordinate vector
```
u_i = (-b)^(i-1)(1-cz).
```
In coordinate 1 this requires z ≡ c^(-1) mod δ_1. At every subsequent coordinate u_i is divisible by δ_i because δ_i divides b. The least number of axis circuits is therefore |u_i|/δ_i: the original ring attains the lower bound, since no other available axis ring has larger unsigned winding in that coordinate. Axis corrections do not overlap in v-coordinates. All rings meet so there is no connector bill. With z_* the least absolute inverse representative, positive in a tie, the resulting length is exactly
```
L [ |z_*| + |1-c z_*| Σ_(i=1..d) b^(i-1)/δ_i ] .
```
The least absolute representative simultaneously minimizes the two terms (c>=2, and a positive tie minimizes the carry). For example c=b+1 gives z_*=1 and the absolute carry b. For any fixed marked quotient G the length is then Θ_(G,d)(M b^(d+1)), with N=(d+g)L−(d+g−1), hence Θ_(G,d)(N(N/M)^d). The added generators in all nonfirst torsion directions do not shortcut the amplified coordinate: they lie on the corresponding v-axis, not on a downstream e-axis.

Thus a noncyclic quotient can attain the same exponent with the fewest possible correction rows. The residue marking and the cost of producing its integral representative remain separate even when the entire finite abelian quotient, not just its index, is specified. This is a marked comparison-graph statement and not a construction of cross-prime descent.
