# Bounded positive Witt precision gaps are Almost 2-SAT

The [residual zero-gap test](https://github.com/eliottcassidy2000/math/blob/403bcc51f666ced454623ab2e00864f59404cff4/research/witt-precision-double-cut-zero-gap-residual.md) turns an optimal doubled cut into 2-SAT with complementary copy sides. Keeping the residual capacities extends that certificate to every bounded positive gap. This concerns finite compressed radius tables, not the source of arithmetic comparisons.

Assume the digit-loss costs are integer (or scale a fixed rational denominator away). Scale the doubled cut by two to avoid half capacities; an integral profile of loss L then has doubled cost 2L. Let F be the scaled maximum flow, which equals twice the LP optimum. For any nonnegative integer g, deciding whether there is a legal integer profile of scaled cost at most F+g reduces to [Almost 2-SAT](https://arxiv.org/abs/0801.1300) with deletion parameter g and O((g+1)(vertices+arcs)) clauses. Thus the decision and recovery of an actual profile are fixed-parameter tractable in the scaled excess over the LP, even when the conflict graph is nonbipartite. At g=0 it is precisely the earlier residual test.

## Why the residual instance is exact

For any cut S containing the source and excluding the sink,
```
capacity(S) - F = total residual capacity on arcs exiting S.
```
Indeed residual outgoing capacity counts unused forward capacity and also reversals of flow entering S; net flow through the cut is F. Put one Boolean variable on each cut side. For each residual arc u->v put a soft implication x_u=>x_v of weight equal to its integral residual capacity. Put the source and sink pins, the opposite-side constraints x_(aL)=not x_(aR), and all original hard implications (including prefix monotonicity, conflicts and hard pins) in as undeletable clauses. Keeping the original hard implications explicitly avoids dependence on the chosen finite stand-in for infinity.

A satisfying assignment of those hard clauses describes exactly one legal integer profile. Its violated soft clause weight is exactly its scaled excess by the residual identity. Therefore the target is equivalent to deleting soft clauses of total weight at most g to make the formula satisfiable. Capacities greater than g can be treated as hard, and a residual clause of smaller capacity c is simply c copies. Use g+1 copies for each hard clause. If a solver expects no duplicate clauses, replace each copy of (a or b) by (a or z),(not z or b) with its own fresh z. If the original clause is true both can be satisfied; if it is false exactly one must be violated. This also works for unit clauses by setting a=b. No cost encoded in binary is expanded beyond g+1. The primary Almost 2-SAT theorem above supplies the parameterized running time; when g=1 one can also just test each unit-weight breakable residual implication.

For lower-bound certificates, contradictory implication paths that use disjoint sets of soft clauses must be repaired independently: at least the cheapest soft clause in each pair must be paid. At g=0 a single such pair is the ordinary obstruction. This is a certificate, not an assertion that packing such pairs is always tight. A unit-weight triangle has scaled LP F=3 and minimum integer scaled cost 4, so its exact residual deletion budget is 1.

The resulting profile can be passed back to the local gluing theorem. The gap parameter is measured in scaled integer utility units; an arbitrarily fine scaling of rational prices can increase the parameter. Nothing here makes arbitrary radius-table optimization polynomial or identifies a global absolute shtuka.
