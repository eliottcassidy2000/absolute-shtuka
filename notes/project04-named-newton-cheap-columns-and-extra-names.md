# Cheap-column geometry and two extra names in untagged Newton reads

In the [two-read Newton register](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5f6efa4bc01fdb6931ff2fa9a464a50800d48b54/notes/project04-named-newton-two-untagged-reads-zonotope-budget.md), a column of nonnegative integral multiplicities records how a named equal-rank block participates in the numbered reports. Named recovery is equivalent to distinct subset sums of the columns. The cost in native-rank units is the sum of entries. This note concerns t ordinary untagged reads with any allowed overlap, and arbitrary integral depths. It is separate from the [Farey-tag assignment law](https://github.com/eliottcassidy2000/math/blob/f6d4ff7a2dc852ae8be033d8b3eb959d4cd39a98/research/project04-farey-tags-optimal-several-newton-reads.md).

## Graph model for columns of cost one or two

Use t report vertices. Encode e_i by a singleton at i, 2e_i by a double at i, and e_i+e_j by an undirected edge. No repeated column is allowed. The columns have distinct subset sums if and only if:
1. Each connected component contains at most one singleton.
2. The edge graph has no even cycle and its odd cycles are pairwise vertex-disjoint.
3. No double lies on an odd cycle.

A collision is a nonzero signed selection with coefficients in {-1,0,1} and net zero at every vertex. Two singletons in one component give an alternating relation on their joining path. An even cycle balances by alternating signs. Two odd cycles meeting at one vertex balance there with opposite sign choices, and a double on an odd cycle absorbs the signed deficit of size two. For the remaining graph fact, every 2-connected block that is not one cycle has a chord or an ear outside a cycle, giving a theta. Among the three cycles in a theta at least one is even. Thus in an even-cycle-free graph different cycles cannot share more than a single vertex.

Conversely, in any selected relation the sum over vertices in each component shows an even number of selected singletons, so none occur under condition 1. Modulo two, double columns vanish, and the selected edges must form an even-degree subgraph. In a graph satisfying condition 2 this is a union of vertex-disjoint whole odd cycles. Each selected cycle would need a double on one of its vertices, since odd cycles cannot alternate throughout. Condition 3 excludes that, and with no selected edges a nonempty selection of distinct doubles cannot sum to zero.

A component on v vertices with c odd cycles has v-1+c edges and at most v-3c doubles. Including a possible singleton gives at most 2v-2c columns. Thus at most 2t columns have cost at most two. Equality consists of trees, with one singleton per component and a double on every vertex. This is a graph criterion for this menu, not a classifier of all Newton registers.

## Exact total ranks near 2t

For t<=g<=2t the exact cost is 2g-t. At most t columns can cost one, so this is a lower bound; the usual disjoint (1,2) banks attain it. Equality forces all t singleton columns and all others of cost two, so condition 1 disallows shared edges: every optimum in this range actually uses a disjoint assignment.

For g=2t+1 the cost is **3t+4**. For g=2t+2 and t>=2 it is **3t+8**. Disjoint binary banks with one or two additional weight-four columns attain these upper bounds. For the lower bounds, write k for t minus the number of singletons, H for the number of columns of cost at least three, and L for their accumulated cost above three. Total cost equals 2g-t+k+H+L. Necessarily H>=g-2t.

For g=2t+1, beating 3t+4 requires k+H+L<=1. Hence every singleton and double occurs and the extra column has cost three. But all nonnegative columns of total cost at most three are already differences of cheap subset sums (the cheap sums fill [0,3]^t), so that column makes a collision.

For g=2t+2, beating 3t+8 requires k+H+L<=3.
- If k=0, all singletons exist and no shared edge is possible. If every double exists, no heavy column can have cost three, so k+H+L>=4. If exactly one double is missing, three heavy columns are necessary and all must have cost three. Each needs weight at least two in the missing coordinate, since otherwise it is in the difference box of the cheap columns. Any two such heavy columns differ by a vector in that difference box (width one in the missing coordinate, width three elsewhere), giving a collision. Two missing doubles already force H>=4.
- If k=1, the inequalities force H=2, both of cost three, and 2t cheap columns. The equality case in the graph bound makes all but one component isolated, and the exceptional component is a single edge with one singleton and two doubles. On that component the cheap columns are (1,0),(2,0),(0,2),(1,1). Their difference set contains every nonnegative pair of weight at most three, including (0,3)=(0,2)+(1,1)-(1,0). With the isolated components, no weight-three column can be added.
- If k>=2, the bound H>=2 already contradicts k+H+L<=3.

In particular three readings for seven or eight names cost 13 or 17 native units, and four readings for nine or ten names cost 16 or 20, even with coded overlap. The spanning-tree structure of extremal cheap columns is a different mechanism from the continuous bounding-box or zonotope volume test. This is a local one-bank comparison, not a Lean build or universal descent.
