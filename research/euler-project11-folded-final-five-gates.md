# Two more final folded gates: a free-edge collapse explains the zero jump

The [last-three-gate formula](https://github.com/eliottcassidy2000/math/blob/21040445ac580dd24c9a2ecde5a600685a4bd9e4/research/project11-hyperbola-folded-final-three-gates-by-dual-graph.md) extends backward across the first dual triangles. For n≥7 surviving positions and d vertex orbits of the odd residual clock, the last five complement-rank jumps, in increasing cap order, are

    d, 0, d, 1, d−1

at shortened caps 2(L−9), 2(L−7), 2(L−5), 2(L−3), 2(L−1), with L=2^n−1. These gates are consecutive. For n=6 the first jump is d/2, because distance 3 is opposite; the other four are unchanged.

Use equivariant Alexander duality as in the preceding result, and take T≥2(L−11). All missing faces have complements of size at most three (the smallest possible four-bit value is 15). The only missing triples in the dual are consecutive triples, of minimal rotated value 7: every other three-bit mask has minimal rotated value at least 11. Edges of distance k are missing precisely when 1+2^k<L−floor(T/2). Thus for 2(L−11)≤T<2(L−9), the dual consists of all vertices, edges of distances 1,2,3 and the consecutive triangles. At 2(L−9) the distance-3 edges disappear; at 2(L−7) the triangles disappear. No other masks change between those dates.

## A named free edge for every triangle

For n≥6 a consecutive triangle {i,i+1,i+2} has a unique distance-2 edge {i,i+2}. That edge belongs to no other consecutive triangle, including across the end of the circle. These free edge–triangle pairs are disjoint as pairs of cells and are permuted by the residual clock. Remove the pairs equivariantly; this is an elementary simplicial collapse orbit by orbit (or a direct boundary cancellation of a permutation basis). The surviving dual graph consists of the distance-1 cycle and, before the first displayed gate, all distance-3 edges. Its rotation-invariant H¹ has dimension 1+d for n≥7, or 1+d/2 at n=6. There is no other reduced invariant cohomology. After dropping the distance-3 edges the dimension is 1. Thus the first primal gate adds d faces and removes d dual classes, increasing rank by d (replace d by d/2 in the opposite case).

At the next gate the triangles disappear from the dual, but their distance-2 edges now stay unpaired. The residual quotient graph gains d cycles, so the primal complex gains d chain generators and d homology classes: its rank does not increase at all. The three remaining steps are those of the dual-graph formula. This is a distinction between a gate that deletes contact and a gate that leaves previously free edges without their filling triangles.

Multiplying the listed caps by the [exact fold rescaling factor](https://github.com/eliottcassidy2000/absolute-shtuka/blob/07b29dacf92b64f5ac0fd212802ec7a562cdebf2/research/euler-project11-dyadic-fold-exact-degree-rescaling.md) gives original degree dates. For the full order-seven folded clock the last five shortened caps are 236, 240, 244, 248, 252, with rank increments 1,0,1,1,0, giving a direct finite check. This is finite folded homology, not integral descent.
