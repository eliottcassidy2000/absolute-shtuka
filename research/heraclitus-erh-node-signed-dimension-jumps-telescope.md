# ERH node reduction: keep signed section increments until the end

The [reading-edition #1151 trace](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ec7d4a3024773785c58f0df750c826f779a2b979/Guides/ERH.md#the-box-estimate-hypotheses) correctly follows the original assembly. The original proof first replaces a signed difference of neighboring section jumps by one nonnegative jump, then replaces that jump by the sum of *all* jumps, and finally charges that sum at every step. The earlier signed line suffices for a stronger node error bound: **the entire section-jump contribution is one boundary term**, not one copy of the full jump ledger at each step. The positive evaluation loss and saturated-family defect remain in the budget.

## Exact source edge

- [M29869, w111440](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M29869.lean#L12-L23): for D=degree and j=0,…,2D−1 the actual filtration step is the image of the diagonal saturated family at e=j+1 under the monomial evaluation row.
- [M82175, w836243](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M82175.lean#L63-L104), also [named `dist_map_le`](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ec7d4a3024773785c58f0df750c826f779a2b979/Edition/P/ZeroEstimates/R/ReductionErrorDimensionBounds.lean#L69-L110): inserting the reduction-before-evaluation image X gives rel(A,B)≤ev(e,q)+rel(S_red,S′). The exact identity named `hd` is dist²(A,B)=2 rel(A,B)+dim B−dim A. The two named dimension identities identify dim A and dim B with the respective growth increments. Unfolding `w687699` (named `rho2`) gives the *exact* identity dim B−dim A=J_e(q)−J_{e−1}(q), where J_i(q) is reduced minus original section dimension at index i. The source proves J_{e−1}≥0 and drops it only to furnish its printed per-step inequality.
- [M82175, w595755](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M82175.lean#L170-L246) supplies ev, an envelope G for rel(S_red,S′), and the weighted bound on the nonnegative total X(q)=Σ_{e=1}^{2D} J_e(q). It sets its error to 2(ev+G)+X.
- [M57035, w625508](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M57035.lean#L24-L87) transfers the errors to j=e−1 while bounding the separate negative score. [M19496, w284775](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M19496.lean#L18-L76) sums step errors over every j; its comparison of squared distance to the sum of step distances is unchanged here.

## Refined error

A place is readable if the unique marked reduction exists and the reduced evaluation pair is nonzero. This same condition is used for the entire block, not a different mask at every e. Write N=2D. At readable q set

    ε′(e,q) = 2[ev(e,q)+G(e,q)] + J_e(q)−J_{e−1}(q).

Set it to zero at the other places. At readable places the exact identity and relative-index upper bounds prove that ε′ bounds the nonnegative squared lattice distance. In particular ε′ is nonnegative even when the signed section increment is negative. At unreadable places the original node theorem imposes no comparison on the reduction. Since J_{e−1}≥0 and J_e≤X, the new error is also at most the original error at every step. The old separate per-step envelope is therefore still available wherever needed.

Now sum the new errors at one readable place:

    E′(q) = 2 Σ_e[ev(e,q)+G(e,q)] + J_N(q)−J_0(q).

The telescoping is performed before weighting by the place weights. Those weights are independent of e. If A,B are the existing finite-weight bounds for ev and G at a step and C is the bound for the weighted sum of X, then for any finite set of places

    Σ_q weight(q) E′(q) ≤ 2N(A+B)+C,

instead of N[2(A+B)+C]. Indeed J_N−J_0≤J_N≤X when N>0; the empty N=0 block has zero error. Masking off unreadable places does not increase the charge because ev,G,X and the weights are nonnegative. At a readable place the same 4D factor in the existing node inequality still applies. This does not require monotonicity of J_e. It requires the same filtration coordinate and same reduced data at each adjacent pair.

In the normalization of [M82175](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M82175.lean#L170-L246), if a,b,c_J denote the constants multiplying the same scaled cost for the two per-step sums and the aggregate jump sum (use monotonicity to replace H_p=1 by H_p), the degree-specific reduction contribution to the node-height threshold is at most

    (2D(2a+2b)+c_J)/(D+1)        for D≥1.

The independent score budget still has to be accommodated. A degree-uniform reduction coefficient is max(4a+4b, 2a+2b+c_J/2), by maximizing over integer D≥1. No assertion about downstream ERH constants is made without checking their use.

## Transfer and limits

The carrier is a rank filtration and a fixed matrix row at each grade. The mechanism is the finite difference of a defect along a common ordered flag. On an interval of grades it is a boundary term; on scattered grades it instead has a boundary term for **each interval component**. Example: original nested subspaces have ranks (0,0,1) and reduced ones have ranks (0,1,1), so J=(0,1,0). Both grades matter, although the full boundary term vanishes. Taking positive parts at each grade, or choosing place masks per grade and then forgetting them, loses the cancellation.

This is an independently derived bound from the source identities, not a running Lean patch. [MIT's verification index](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) describes the existing checks of the released statements. Here the node comparison has not been rerun in Lean with the new error family. It identifies an exact specialization ledger, not a Frobenius action, absolute-shtuka descent datum, or recovery of a global definition.
