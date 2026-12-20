# Project 11: false selector overlaps have a transition law, not just lengths

The original [w504471, M93783.lean lines 32–51](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M93783.lean#L32-L51) identifies a support-restricted image with a complementary annihilator. The proof takes its reverse inclusion one monomial at a time, using the witness from `hT I` and coefficient evaluation `hε`. The consumer [w247468, lines 60–67](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M93783.lean#L60-L67) bundles that identity for every predicate S with a one-multiplier transport over the same field K. Neither declaration is about intersection under simultaneous reduction of integral lattices. This is a proposed finite-precision comparison test, extending the previous [overlap length ledger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e29efe1a8b2bc485de365c2c2379482d2f19f2ef/research/heraclitus-project11-selector-overlap-torsion-ledger.md) from individual levels to transition maps.

Let O be a DVR, π its uniformizer, V finite free, A_i submodules, and I their intersection. Write W=V/I, Q=⊕_i V/A_i, and let f:W→Q be the diagonal injection. Define C=Q/f(W), and for k≥1 let U_k be the intersection of the *images* of A_i in V/π^kV, modulo the image of I.

## Exact transition and sharp test

There is a canonical identification

    U_k = C[π^k] / image(Q[π^k] → C).

Under these identifications the map U_(k+s) → U_k is multiplication by π^s on representatives in C. Therefore the exact lookahead test is

    π^s C[π^(k+s)] ⊆ image(Q[π^k] → C).                 (1)

Indeed U_k = f^(-1)(π^kQ)/π^kW. For such w choose q with f(w)=π^kq, and send the class of w to that of q in the displayed quotient. Any two q differ by Q[π^k]; changing w by π^kW only changes q by an element of f(W), up to the same ambiguity. Every class annihilated by π^k has a representative q whose multiple π^kq arises from W, so the map is onto; if q is an element of f(W)+Q[π^k], then w∈π^kW by injectivity. At depth k+s the lift satisfies f(w)=π^(k+s)q and the same w at depth k is represented by π^s q. This proves both the map and (1).

This gives a finite Smith procedure: let b,c be the least exponents killing the torsion of Q,C, respectively (zero if absent). Check (1) for k up to max(1,b,c); transitions at higher k are uniform. Also s=c always suffices. Computing (1) uses the map Q→C on torsion, not just their lists of invariant factors.

For k≥max(1,b,c), let A_i^sat be the saturation of A_i. Then U_k canonically identifies with the torsion of

    C_sat = (⊕ V/A_i^sat) / diagonal(V),

and its transitions in this stable range are still multiplication by π^s. Indeed C_sat is C divided by the image of Q_tors; because this image is torsion, the torsion of the quotient is exactly C_tors divided by that image. Thus the least extra precision in the stable range is the largest torsion exponent of C_sat. Saturating every leg before any finite computation can lose a transient obstruction.

## Arbitrarily long transient with no stable defect

In V=O² take A₁ given by x ≡ 0 mod π^a and A₂ by x+π^d y ≡ 0 mod π^a, where 1≤d<a. Both legs have full rank, so C_sat=0. The true I imposes x≡0 mod π^a and y≡0 mod π^(a−d). At depth j the common modular images impose x≡0 mod π^min(j,a) and y≡0 mod π^max(0,min(j,a)−d); to see each image one may lift one separate x coordinate. Thus reducing the common image from j≥k removes every false class precisely when

    max(0,min(j,a)−d) ≥ min(k,a−d),

or equivalently j−k ≥ max(0,min(d,a−k)). At depth one the obstruction group is always O/π, yet its exact lookahead is d. In particular the one-depth group, the common rational intersection, and the stable obstruction can all be identical while the required lookahead is arbitrarily large. In this family C≅O/π^d via the difference of the two quotient coordinates, and Q≅(O/π^a)²; the full-rank example isolates the transient correction in (1).

An integer replay checked the transition criterion on 310 choices of π=2,3, 2≤a≤5, 1≤d<a, 1≤k≤j≤a+1, enumerating every y residue at depth j and checking exactly when all reduce into the true y subgroup at depth k. This is a local integral test, not a claim that the original Lean field statements provide transition maps or an absolute-shtuka descent object.
