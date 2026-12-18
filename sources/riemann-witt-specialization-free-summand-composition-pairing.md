# A specialization-safe free-summand test for the Witt operator window

[The universal Witt window](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7db08471384c55f2cb046938a632c0ded6cd23d5/sources/heraclitus-witt-socle-rank-exact-free-summand.md) has a one-dimensional top line, and its rank counts free regular summands. A concrete coefficient image can have a larger socle: faithfulness alone is then not enough. There is an exact replacement valid for *any* finite-dimensional commutative local coefficient image (B), with maximal ideal (mathfrak m) and residue field (k=B/mathfrak m).

On a finite (B)-module (M), take the residue pairing
```
Hom_B(M,B) × M  →  k,      (f,v) ↦ f(v) mod 𝔪.
```
Both arguments factor through their quotients modulo 𝔪. Its matrix rank over k is exactly the number of full regular B-copies that can split off from M. For finite-dimensional B over a field, computing Hom_B(M,B) amounts to linear equations for compatibility with the named coefficient multiplication matrices.

**Proof.** If a residue submatrix of order r is invertible, choose lifts v_1,…,v_r and f_1,…,f_r. The matrix (f_i(v_j)) is invertible over B: its determinant is not in the maximal ideal. Thus the map B^r→M determined by the v_j has a left inverse obtained by composing the f_i with the inverse matrix. Conversely the coordinate inclusions and projections of any regular direct summand give an identity submatrix. Removing the maximal split leaves residue pairing zero on the complement. This detects a split copy, not merely an embedded cyclic copy.

This recovers the universal top-coefficient rule without asserting that a specialized image is Gorenstein. In the universal window, apply the perfect complementary-monomial pairing to identify B-linear maps M→B with linear functionals on M. If s generates the top line then (s f(v)=f(sv)=s\,\overline{f(v)}); extracting the coefficient of s identifies the residue pairing with evaluation of those linear functionals on sM. Hence it has rank rank(s). In a nongorenstein image there is no reason a multiplication rank on one selected coefficient should play the same role: the full composition pairing can be used instead.

For the [original operator realization](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M62172.lean#L56-L107), this identifies an additional test *if* a finite coefficient image and its action have been extracted: solve the module-map equations in that image and reduce the pairing. It does not establish the rank for the actual Lean witnesses, does not turn terminal chains into simultaneous free summands, and supplies no cross-prime comparison or absolute shtuka construction.
