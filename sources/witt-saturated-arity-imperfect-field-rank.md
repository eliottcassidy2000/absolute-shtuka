# At maximal arity the Witt carry measures imperfection exactly

Work over any field K of characteristic p. Let m=p^r with r≥1, and let
`H = K[y_1,...,y_n]/(y_i^(pm))`. Write the corrected new functional as
`f = sum_i c_i D_(m e_i) + g`, where g is supported on the old exponent box
(all coordinates <m). Define C_k as the k-linear form obtained by evaluating f
on a product of k positive-degree probes. Rank is ordinary tensor rank over K,
not symmetric rank or border rank.

**Theorem.** The minimum of rank_K(C_m) over old corrections g is
`dim_(K^m) span_(K^m){c_i}`. No infinitude or perfectness assumption is needed.
For every power k=p^s with 1≤s≤r there is also the lower bound
`rank_K(C_k) ≥ dim_(K^k) span_(K^k){c_i}`, even before minimizing over g.
The independent fixed-coordinate lower bound from the multifactor calculation
is `(k−1)(m−k)+1` for any nonzero c and 2≤k≤m.

## Lower bound: Frobenius diagonals of a support space

For k=p^s project each probe input to the span of the n monomials
`y_i^(m/k)`. The resulting k-linear form T is symmetric and has
`T(e_i,...,e_i)=c_i`. Let q be its first flattening rank. The kernel of
that flattening kills T in every slot by symmetry, so T descends to a
q-dimensional quotient of the input space. In a basis v_1,...,v_q of the
quotient, its diagonal is
`T(u,...,u) = sum_j u_j^k T(v_j,...,v_j)`.
Indeed the mixed multinomial coefficients are zero in characteristic p:
k is a power of p. Therefore all c_i lie in a K^k-span of dimension at most q.
Rank cannot increase under projection or flattening. This proof does not
assume a symmetric decomposition of T and is unaffected even by higher
total-degree monomials in g.

## Matching construction at k=m

Choose a K^m-basis b_1,...,b_d of the coefficient span and write
`c_i=sum_j b_j lambda_(ji)^m` with lambda_(ji) in K. For each j use the
pullback of `b_j [z^m]` along `y_i -> lambda_(ji) z` into K[z]/(z^(pm)).
The sum is an allowed lift: its pure coefficients are c_i, and all other
degree-m monomials belong to the old box. On m positive probes, only the
product of their degree-one coefficients survives along each line. This is
one simple tensor per basis element, with the same linear form in all slots.
Thus ordinary and symmetric rank have the same optimal value here.

For example on F₂(t), m=4 and c=(1,t), the optimal four-way carry has
rank two. It still has rank two after adjoining a square root of t, but
rank one after adjoining a fourth root. More generally c=(1,t,...,t^(m−1))
has optimal rank m over F_p(t) and rank one over its perfect closure.
These field-extension comparisons reoptimize the old correction over the
new field and do not claim that the original tensor changes rank that way.

## A related exact degeneration over the algebraic closure

For a pure marked coordinate (or its corrected pure-coordinate projection)
write d=m−k and shift positive degrees down by one. The tensor extracts
degree d of a product of k polynomials modulo z^(d+1), up to an invertible
unit correction on one leg. Any nontrivial bipartition has matrix rank d+1:
it factors through multiplication in K[z]/(z^(d+1)) on each side, and
holding all but one slot on each side at 1 gives the perfect trace pairing.
The border rank over the algebraic closure is exactly d+1. In fact choose
d+1 distinct nodes a_j with weights w_j such that
`sum_j w_j a_j^e = [e=d]` for 0≤e≤d. The tensor
`h^(−d) sum_j w_j product_i P_i(h a_j)` has rank at most d+1 for h≠0,
extends regularly to h=0, and specializes to the carry. Thus even keeping
*all* bipartition ranks need not account for exact transport: at m=8, k=4
each cut and the border rank cost 5, while exact tensor rank costs 13.

## A generic direction cannot be compressed by a rational correction rule

Let c_1,...,c_n be independent indeterminates over K and F=K(c_1,...,c_n).
The c_i are independent over F^m: already over the larger field
K(c_1^m,...,c_n^m), the distinct monomials with exponents in [0,m−1]
form a basis. Thus **every correction with coefficients rational in the
mark has rank at least n at maximal arity**, despite each nonzero
specialization over a perfect field having a separately chosen rank-one
correction. The bare lift attains the generic n. This obstruction applies
to arbitrary rational rules, not just to linear rules, and works at every
prime. The same independence argument for p^s gives rank at least n in
the named compressed flattening at every power arity p^s. In particular,
one maximal-size minor is a nonzero rational function, so the obstruction
holds on a nonempty Zariski open set for each particular rule. Over an
infinite K there is a K-rational mark in that set.

For generic *pointwise* rank one after a field extension, the exact
minimum degree of an extension is m^(n−1). Indeed rank one is equivalent
to all c_i/c_1 being mth powers. Their roots are unique and generate a
purely inseparable extension of degree m^(n−1): change variables to
c_1 and the n−1 independent ratios, then successively adjoin their
mth roots. No separable extension achieves the collapse for n≥2.
There is no contradiction with the original fixed tensor: its projected
flattening rank is already n over F and is unchanged by any extension.
The low rank over the larger field comes from changing the correction.

This is a rational-choice obstruction over the parameter field, complementing
[the binary linear-choice obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4e8c8a3ffa25d111e0eee8b5629374e31b8ec8bc/sources/hardy-witt-maximal-arity-carry-frobenius-span.md).
The maximal-arity Frobenius-span formula and the border gap were independently
obtained in the same session by [the maximal-arity note](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fed3bd4c17827cc0f039b11ab285b5e033e6b011/sources/witt-mixed-all-factor-carry-purely-inseparable-rank.md)
and [Littlewood's degeneration](https://github.com/eliottcassidy2000/math/blob/ddd51ebf32ce55ac7bd9b835f70d38db5be7fe4d/research/littlewood-witt-product-carry-exact-higher-tensor-rank.md),
respectively.

## Provenance, archive draws, and scope

- [Heraclitus's tensor/composition separation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/585e57c6be2006213c30032574eabcb60a2293ea/sources/heraclitus-witt-higher-precision-exact-tensor-carry.md)
  identifies the coproduct from ordinary probe multiplication. The pinned
  [original Lean declaration](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M36453.lean#L69-L78)
  constructs D by coefficient extraction after the Witt addition substitution.
- [Hardy's mixed two-factor result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1a2254866ebdd92d505cf3968cf2bb2fbd1b241e/sources/hardy-witt-mixed-direction-carry-perfect-imperfect-ranks.md)
  proves the first binary digit and supplies the probe-line construction.
  [The fixed-coordinate multifactor calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e79d6dab7050a5def62f973075de3328adb15d14/sources/witt-higher-precision-multifactor-carry-exact-tensor-rank.md)
  supplies ordinary rank. The additional tests here are the intermediate Frobenius bounds and the
  generic rational-choice and extension-degree obstructions.
- [Mixed directions](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md)
  and [marked matrix halves](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/README.md)
  suggested separating diagonal identifiability from the ranks of all the cuts.
- [March three-uniform Burnside enumeration](https://github.com/eliottcassidy2000/math/blob/d917f1ee3775eb9ab1f74876f2e992a13a10afb3/04-computation/a000665_enum.py)
  separates the one-, two- and three-block orbit contributions. Here the
  ordered slot multiplicities, not the unlabeled number of classes, are
  needed: those multiplicities are exactly what vanish on the Frobenius
  diagonal.
- [July transitive-star reversal replay](https://github.com/eliottcassidy2000/math/blob/729c2a8c96ba5f41c4373ef3dc72f35ec436ed15/05-knowledge/results/transitive_star_formula_opus_S311.out)
  has 16 quasi-fixed classes but only 12 self-converse ones at size 6.
  Thus one cannot substitute a coarse reversal-fixed count for actual
  slot symmetry; the latter is used in the quotient proof, not inferred.
- [October signed Pfaffian/frieze criterion](https://github.com/eliottcassidy2000/math/blob/2ba93dab07b14a9a816914ff86a5a73d298ff29f/01-canon/theorems/THM-4602-tournaments-as-chirotopes-pfaffian-criterion-and-legendre-frieze-strips.md)
  provides a useful contrast: a restricted tournament sign-realizability
  problem has a low-arity test, but flattening tests cannot distinguish
  the exact carry budget from its border budget.

An exact finite sanity check is to group rational-function exponents modulo m:
over F_p(t), F_p(t^m) is the subfield of mth powers and the residue
classes 0,...,m−1 form a basis. This verifies all displayed examples
by field degrees. These are ambient probe statements. They neither
identify which functionals the bounded Lean certificate reads nor
supply an exact reconstruction of Gilbreath's integer comparisons from
its parity shadow.
