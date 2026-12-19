# A three-line associator for the sum filtration

[Heraclitus's two-filtration rank law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a49559f2531f2e6a8e89ebb06c6efa9a1d504ca/research/heraclitus-sum-filtration-joint-rank-and-sharp-left-hull.md) explains the binary operation. The [reading edition's valid_sum](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/fe0ec88355439d49051f6498392733298da1cf28/Edition/P/Auxiliary/F/FiltrationConstructionRules.lean#L130-L144) proves closure, not associativity. The following concerns the same lattice operation on ordinary finite flags, not any claim that a specified arithmetic construction uses the witness.

For a subspace U and weight w>0, use the two-step flag V at thresholds t≤0, U at 0<t≤w, and 0 above w. Finite flags need no extra left-limit correction: the convolution is the sum of all intersections of steps whose endpoint weights add to at least the threshold.

Take subspaces A,B,C of V with respective weights 3,2,1; write ⋆ for the binary operation. At threshold 4 the two brackets are exactly
```
((A⋆B)⋆C)(4)  = (A∩B)+(A∩C),
(A⋆(B⋆C))(4)  = A∩(B+C).
```
For the left bracket the only relevant weights from A⋆B are its steps at 4 (A∩B) and 3 (A); combine them with C's steps at 0 and 1. For the right bracket the only possibility is A at weight 3 against the B⋆C step at 1 (B+C); taking A at weight 0 cannot reach 4. Thus three distinct lines in a plane give ranks 0 and 1. The left hull does not repair this. In three-dimensional ambient space, placing these lines in a plane or choosing three independent coordinate lines gives identical single and pair intersection profiles, even identical triple intersection profiles. But the ranks of their three-way join differ, and the second bracket detects it.

## The exact register

Put K=ker(A⊕B⊕C → V), for the ordinary addition map. Let R⊂K be the sum of the three pair-relation subspaces, each obtained by inserting u and −u in two slots for u in their intersection. There is a natural isomorphism
```
K/R ≅ [A∩(B+C)] / [(A∩B)+(A∩C)],
(a,b,c) ↦ a.
```
It is surjective because a∈A∩(B+C) can be expressed as −b−c. If a lies in the denominator, subtract two suitable pair relations to make it zero; the residue is a relation of B and C alone. In particular the seam has the symmetric dimension
```
dim A + dim B + dim C − dim(A+B+C)
 − dim(A∩B) − dim(A∩C) − dim(B∩C) + dim(A∩B∩C).
```
The final term arises because the three pair-relation families overlap in a triangle of cancellations parameterized by the triple intersection. No basis or choice of which slot is first enters K/R. Direct sums of the three-line example give arbitrarily large rank gaps, so the missing datum cannot be bounded by a fixed number of scalar bits.

For finite-step lattice filtrations, a common distributive sublattice of steps is sufficient: distribute the meet past the join to reduce either bracket to one three-index join over weights whose sum reaches the threshold. Conversely, if the operation is associative for all two-step filtrations in a lattice with top and bottom, the 3,2,1 test forces the distributive identity for every triple of elements. Thus the unrestricted finite-step associativity law is equivalent to distributivity. In non-distributive examples one can still define the symmetric three-index expression, but must not assert it equals both brackets.

## Archive translations

* [Wired polarization block-cut theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/5ef261785c4d1b94020c18d15cc3cd5dce0e999a/research/moonshine-wired-polarization-block-cut-exact-seam.md): even when compatible local choices separate, a nontrivial boundary correction can persist. Here the register is a relation quotient, not a factorial.
* [Named-page two-replica switching](https://github.com/eliottcassidy2000/abstract-structures/blob/865cf0ac54beabf543647d90b039953402775f67/research/moonshine-named-page-covariance-exact-alternating-components.md): quotient first by pair cancellations and keep the surviving joint relation, rather than trying to infer it from individual marginals.
* [Three-site Smith clock](https://github.com/eliottcassidy2000/abstract-structures/blob/85b6eec2df52d37fd627ad846735c7f2d649f3ee/research/moonshine-three-site-four-read-exact-smith.md): exact integer register distinguishes losses invisible to coarser reads. Here the witness already exists over Q, so extra p-adic precision on the same pair profiles alone cannot fix it.

This criterion separates binary validity from associativity, and therefore from any Mac Lane pentagon. It supplies neither a cross-prime descent map nor a counterexample to axioms that separately impose additional compatibility.
