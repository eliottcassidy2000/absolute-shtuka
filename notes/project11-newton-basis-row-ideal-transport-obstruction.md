# A Newton basis keeps the Project 11 norm but can move its protected rows

This answers the [fixed-basis follow-up question](https://app.slack.com/archives/C0CR5PHT4LR/p1797301573541009) alongside the [marked staircase source trace](https://github.com/eliottcassidy2000/absolute-shtuka/blob/484217e34b23e25a3a24b841a64e1022e8cd6c29/sources/project11-weighted-filtration-sierpinski-staircase-and-degrees.md). A field integral basis chosen before the prime, a Newton basis *inside* the finite box, its marked output functionals, and the norm are four separate pieces of data.

## First source seam

In the pinned [P.M78287:228–255](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M78287.lean#L228-L255) the procedure chooses a boxed remainder for each product and uses `hentry` to read its coefficient on a particular monomial. Multiplication by the boxed element has a well-defined norm independent of basis. The first possible loss in the **certificate** is earlier than a new norm estimate: at [M78287:257–286](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M78287.lean#L257-L286), `I` uses coefficients of weight at most δ, `w669937` puts the original (G_v) into it, and `w800715` makes that coefficient condition the protected row assertion. If one reinterprets the same assertion on the new Newton coefficients, `w669937` can already fail. If one keeps the old (I), the resulting low-monomial-row tests must be transported, not simply relabeled as low Newton-coordinate reads.

This refines the [row-ideal proof](https://github.com/eliottcassidy2000/math/blob/c2f843359389d41b91e8dd308c93e9bfea148d79/research/absolute_shtuka_abc_box_norm_filtered_row_ideals_20261215.md) and is compatible with the [reading edition's determinant interface](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/main/Integration/Elimination.lean#L51-L74). It does not say the fixed integral field basis fails or that the published ABC estimate changes.

## Exact criterion

Let A be the coefficient ring and L its finite free box. In the monomial coordinates put D=⊕_i J_i for the desired row ideals J_i⊆A. A matrix M satisfies those row ideals iff M L⊆D. Let U have the new basis vectors as its columns in the old frame, so the new multiplication matrix is U⁻¹ M U. Then the **same coordinatewise** row-ideal claim in the new presentation is equivalent to M L⊆UD. Consequently it is transported in both directions for every endomorphism iff UD=D: necessity follows by sending just one basis vector to any proposed element of the image module. Over any A this is equivalent to the entrywise tests

    U_ij J_j ⊆ J_i  and  (U⁻¹)_ij J_j ⊆ J_i    for all i,j.

For a DVR with J_i=(π^{d_i}) the first tests read v(U_ij)≥d_i−d_j; the inverse tests then follow because diag(π^{-d_i}) U diag(π^{d_i}) is integral with unit determinant, hence integral inverse. If one only wants to transport a particular M, the weaker exact test is M L⊆UD in addition to the available M L⊆D. No bound on the monic degree gives either criterion.

For the shifted Newton basis (y−c)^α on a rectangular lower set, U_{βα}=binom(α,β)(−c)^{α−β} when β≤α. Writing individual center coordinates in the multivariate case, the exact universal DVR criterion is

    v(binomial(α,β)) + Σ_i (α_i−β_i) v(c_i) ≥ d_β−d_α   for all β≤α.

A zero factor has infinite valuation when its exponent is positive; unaltered coordinates contribute zero. The nondecreasing weight order gives a triangular basis preserving the *degree flag*, but the row condition protects the dual coefficient tests on low rows, not the span of the low-degree basis elements. A general monic Newton lower set uses the same U criterion with its actual elementary-symmetric coefficients. Dividing by Newton factorials would instead change the integral lattice unless those denominators are units; the unit-determinant argument above would no longer apply.

The re-expressed marked tests are the old coordinate functionals applied to U times a new coordinate vector. Using those functionals gives the original row certificate and the same norm; one has not obtained a stronger divisibility just by changing basis.

## Rank-two counterexample inside a monic box

Take A=R a DVR, the monic box G=y², δ=0, J=(π), and shift polynomial g=π+y. Both source coefficient hypotheses hold and a nonzero scalar is in (g) in the quotient: (π+y)(π−y)=π². In basis (1,y), multiplication has matrix

    M = [[π,0],[1,π]].

In the integral monic basis (1,y−c) for any unit c, it becomes

    U⁻¹ M U = [[π+c,−c²],[1,π−c]].

Thus the protected constant row loses its divisibility, although the norm remains π², the rank remains two, and the same scalar witness still works. In the Newton variable z=y−c the constant coefficient of the very same box equation (z+c)² is already the unit c². The transported constant functional is (1,−c) in the new coordinates and recovers the old row constraint. If c∈πR, the universal two-row single-cut criterion holds. This counterexample is a finite box satisfying the relevant ideal and nonvanishing inputs, not a claim about the chosen arithmetic (G_v) or a field-coordinate change on Witt points.

## Breadth-first comparison with the Sierpiński staircase

- [Marked lattice atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/9a9dfbe56e45267133573d85028f07d84b41f291/concepts/marked-integral-lattice/defect-projections-and-projective-dual.md) → dual rows must move contragrediently. [Named phase witness translation](https://github.com/eliottcassidy2000/translations/blob/4b11fa1baf5634f6a1ddf3ee62ac821738af3cb5/absolute-shtuka/witt-digit-cutoff-and-sierpinski-phase-certificates.md) → in the covering model a coarse true statement may admit no single named prime on the coarse class. Here the scalar norm stays true even when the newly named row no longer makes the original certificate.
- [Numerology 3](https://github.com/eliottcassidy2000/numerology/blob/7ede95a8c8f663b579bc44a0f5d11e453255a2e7/3/README.md) separates the 3^m staircase size from a different exact Cayley observation; neither gives any ideal bound. [Each-problem Sierpiński](https://github.com/eliottcassidy2000/each-problem/tree/main/sierpinski-78557) distinguishes an actual cover on the specified classes from a mere period calculation. The [absolute-shtuka docket](https://github.com/eliottcassidy2000/each-problem/tree/main/absolute-shtuka) keeps finite injectivity separate from transport and arithmetic costs.
- [March three Pascal strands](https://github.com/eliottcassidy2000/math/commit/9d6fb3ba03d8db2581d8e8befdeeb510f9f5949c) suggested retaining individual binomial positions rather than the total; the carry valuation, not the strand ratio, supplies our criterion. [Summer Newton cone obstruction](https://github.com/eliottcassidy2000/math/commit/9d9bfd2fee28068700b718f502d31b321cde28a6) shows the same Newton expansion does not preserve a positivity hypothesis in the wrong chamber; here it is a marked congruence condition. [November selective tournament filtration](https://github.com/eliottcassidy2000/math/commit/0cc6ceb9b021f73e8a7c2a8253fc43b7316b49a1) supplies the named-port analogy: an aggregate filter can pass while an individual selective comparison separates. No tournament replaces the arithmetic box.

## Replay and next test

For p in {2,3,5,7}, box length 2 through 10, cut δ from 0 through length−2, h from 1 through 5, and integer shift c from 0 through 14, compare the above valuation criterion against direct reduction of the translated monomial generators of ⊕_j π^{d_j}R, with d_j=h at j≤δ and zero elsewhere. Outcomes: 2076 preserve and 11424 fail out of 13,500. Also checked 620 rank-two determinant identities for π=p, coefficient p^a with a=1,…,5 in place of π, and c=−15,…,15.

The next arithmetic test is to compute U and the **actual** protected functionals for a specific Newton basis in the chosen Lean box, then test M L⊆UD; if it holds, ask whether the output profile is strictly stronger rather than transported. The matrix counterexample rules out the inference from rank, height of an integral field basis, or formal degree alone.
