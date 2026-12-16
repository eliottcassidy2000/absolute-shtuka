# A single donor mass cap can break both lattice operations

**PROVED** in the marked affine chart, for every integer B≥3. This is not a statement about descent or the original Lean coefficient gate.

Use the normalization x_v=B x_u−ε_uv and the [layered carry poset](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a02103ba2087841e6c9d09fa5f2e1e393a53023a/sources/bombieri-lang-donor-all-span-carry-lattice-and-bipartite-count.md). In a marked fractional orbit write x_v=f_v+h_v. Each edge label is d_u+B h_u−h_v. Thus the total label mass is

    M(h) = M(0) + Σ_v (B outdeg(v) − indeg(v)) h_v.

In particular, arc-label mass is a modular valuation on the entire carry lattice: M(x∧y)+M(x∨y)=M(x)+M(y). This does not make a sublevel family a lattice. On any Eulerian board the coefficients are nonnegative, so the cap is downward closed and preserves meets. A strongly connected board need not have that sign pattern.

## A marked Boolean cube at the first carry threshold

Take four left vertices p1,p2,n1,n2, and B+1 right vertices r0,…,r_B. Put every arc from right to left. Each p sends arcs to all right vertices, and each n sends just one arc, to r0. No other arcs are present. The digraph is strongly connected and has period two: all returns have even length and it contains a directed 2-cycle.

At span B, fix the phase digits (0,2), with fractional parts 2/(B²−1) on the left and 2B/(B²−1) on the right. Every right carry is zero by the scalar interval [0,B/(B−1)]. The left carries may independently be zero or one: all arcs left→right get label B h_left and all arcs right→left get label 2−h_left. Both lie in [0,B]. The four weights are +w,+w,−1,−1 with w=B²−1, and M(0)=8(B+1).

Cap mass at M(0)+2w−1. The lifts {p1} and {p2} pass, but their join {p1,p2} fails. Next {p1,p2,n1} and {p1,p2,n2} both pass, but their meet is {p1,p2}, which fails. Thus **one cap in one fixed fractional orbit breaks both operations**. No enabled-divisor switch or change of norm is needed. At B=3 this uses eight vertices, 26 arcs and cap 47; the failing lift costs 48.

## What remains tractable

Minimum mass in any nonempty fixed fractional orbit is a single weighted-closure computation on the explicit implication DAG of threshold bits. A threshold bit at vertex v has weight B outdeg(v)−indeg(v); after collapsing mutual implications, sum the weights in each component and add the cost of forced bits. To minimize, put an arc of capacity w from a positive-weight bit to the sink and an arc of capacity −w from the source to a negative-weight bit. Give every implication an arc of capacity greater than the sum of all absolute weights. Each finite minimum cut selects a valid source-side upper set; its cost plus the sum of the negative weights gives the minimum variable-weight contribution. Negating weights gives the maximum. This solves cap **feasibility** in polynomial time in the explicit expanded poset, not cap counting and not a bit-length bound in the span.

There is also a weighted way to restore downward closure without changing the chart. Assign positive arc weights forming a circulation, for instance sum one directed cycle through each arc. Weighted in-degree equals weighted out-degree, making the weighted label mass monotone. The unweighted cap and the circulation-weighted cap measure genuinely different quantities.

The structural bridge is to the [integer-lift sidecar](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/bounded-integer-lift-of-residue-paths.md): the fractional quotient does not see the signed affine mass contributed by individual physical carries. Minimum cut retains that information for optimization without pretending that the capped family is closed.
