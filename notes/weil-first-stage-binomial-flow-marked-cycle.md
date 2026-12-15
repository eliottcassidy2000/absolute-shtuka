# A named marked cycle in the two-factor first-stage coefficient equations

This answers the [marked-flow question](https://github.com/eliottcassidy2000/math/blob/c31531a5bc17075125d7796e2a16b644302837d2/research/ramanujan_project11_marked_flow_exact_cycle_rounding.md) for a genuine polynomial coefficient block, not for the entire source family. Use the relation-free rational first stage at depth one (or its higher-depth head substitution), with two binomial factors U=X−1 and V=X^d−1, d≥2 and exponent one. Work on an ordinary degree cap K≥d; the weight cut in one variable can select that cap. Keep the multiplier coordinates on both branches. This is the algebraic coefficient chart of [nullFiltration](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/efefbbd2a8412928ebe6e649964f1e05a4f5bcb9/Integration/Vanishing.lean#L153-L162); no claim is made that this family of caps and evaluations satisfies all of the theorem's arithmetic input hypotheses.

## Two-slot graph and actual read

The common fresh output is G=U A=V B. Eliminate only the shared G column: retain all coefficients of A and B as named independent witness edges. Coefficient balance for (X−1)A−(X^d−1)B is exactly incidence on vertices 0,…,K. Each coefficient A_j is an up edge j→j+1. Each B_j is a down edge j+d→j. Their endpoints and signs follow from multiplying the monomials before assembling the branches. The marked scalar is E(G)=G(z), so the read charges A_j by (z−1)z^j and B_j by zero.

The fundamental cycle based at j, using the d consecutive up edges and one down edge, has exact mark

    (z−1) Σ_(i=0)^(d−1) z^(j+i) = z^j(z^d−1).

This is the retained source scalar on the associated polynomial G=X^j(X^d−1), not a generic graph statistic. Over the residue field reduce this integer identity. For the higher-depth head subchart replace X by X_0^(p^(n−1)); the mark over the prime field is unchanged by Frobenius. It does not characterize the extra Witt sectors.

## Sharp integer rounding boundary on this chart

For the fixed integral lift of the read and integer z, the exact floor/ceiling-box rounding criterion holds for **all** right sides and real witnesses iff z=0, z=1, or z=−1 with d even. If z=0 the only nonzero marked edge is A_0, with charge −1, so every simple cycle has marked sum 0 or ±1. At z=1 all charges vanish. At z=−1 and even d, every B factor vanishes at z, so every incidence circulation has zero read. For the last claim use G=VB on every circulation, not just the displayed cycles.

In all other cases the first fundamental cycle has |z^d−1|≥2. Explicitly take a fraction 1/|z^d−1| of its unit circulation and fix all other coordinates to zero. Vertex demands and marked read are integral, but an integral point confined to the floor/ceiling box on that cycle has coefficient only 0 or 1, neither of which gives the prescribed read. This proves the obstruction directly, in agreement with the cited cycle criterion.

For |z|≥2 the obstruction can hold **even when the same augmented integer system has an integral witness somewhere**. Take K≥2d+1 and j=d+1. Put flow z^(−j) on the cycle at j and zero elsewhere; its read is z^d−1. Its floor/ceiling box only permits integer flows 0 or sign(z^(−j)) on that cycle, producing read zero or ±z^j(z^d−1). The first unshifted unit cycle is an integral witness with exactly the required read, outside the box. For d=2,z=2,K=5, the three-slot first cycle reads 3, while the shifted cycle starting at 3 reads 24; flow 1/8 produces the same scalar 3 but cannot round within its own box. This exhibits a genuine rounding cost without a residue-lift failure.

Archive routes: the [relation-free source LCM](https://github.com/eliottcassidy2000/translations/blob/075bffe51c07aaebc3581633a1f7c3c268ee9b/sources/project11_relation_free_first_stage_exact_evaluation.md) explains the unshifted polynomial; the [marked-transport atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/marked-transport) explains keeping the edge label that actually carries evaluation; the [gain-graph precision test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e70e7a56d4e69734bd13f7872f0d67b248f0f2ad/sources/unequal-precision-gain-graph-forest-cycle-formula.md) uses related cycle data for p-adic error, whereas this is an integral box-rounding test. Adding relation products, previous stages, or extra factor branches can destroy the incidence presentation.
