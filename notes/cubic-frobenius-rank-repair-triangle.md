# Three Frobenius charts: pair distances price the repair, but do not determine it

This specializes the [same-prime rank median](https://github.com/eliottcassidy2000/absolute-shtuka/blob/daf0049d9b6cefc80f466dca01eb330164ce678a/notes/completed-frobenius-fixed-locus-and-rank-median.md). In any bounded modular lattice with strictly monotone modular mass, take three objects X,Y,Z. The minimum total distance to them is half the sum of the three pair distances. The least and greatest minimizers are exactly
```
L = (X∧Y)∨(Y∧Z)∨(Z∧X)
U = (X∨Y)∧(Y∨Z)∧(Z∨X).
```
In particular for a Frobenius orbit of length three both L and U descend, the repair distance is exactly half a one-step displacement, and the canonical greatest repair is U. This is same-prime descent, not a cross-prime claim.

**Proof.** For A,B and candidate W, the triangle excess is twice the sum of two nonnegative mass differences:
```
μ(A∧B)−μ(W∧A∧B)  +  μ(W)−μ((W∧A)∨(W∧B)).
```
It vanishes iff W contains A∧B and W=(W∧A)∨(W∧B). In particular W lies below A∨B. For each pair, L satisfies both equalities: assign the third member's two pair-meets to the side containing each, and the shared meet to either side. Thus L meets all three geodesic constraints and is least. By duality U meets all constraints and is greatest. Summing the three triangle inequalities proves the total-distance formula. For a 3-cycle the three distances coincide, and both canonical lattice expressions are invariant. If X is from a finite cubic coefficient extension, the source theorem identifies the invariant objects with descended charts in the completed lattice.

**Exact field witness that pair-rank data forget the repair.** Take K=F₂(α) with α³+α+1=0 in K³. Compare the Frobenius orbit of the line spanned by (1,α,0) with that of the line spanned by (1,α,α²). In both orbits the lines are distinct, their dimensions are one, all pairwise joins have dimension two, and their repair cost is one. The first orbit spans a plane and U is that plane. In the second, the Vandermonde determinant on α,α²,α⁴ is nonzero, so the three lines are independent and U=0. Thus every pairwise numerical comparison can agree while the greatest repair changes in rank by two. Direct sums of t copies make that discrepancy 2t without changing equality of the two pairwise ledgers. The missing datum is triple composition of pair joins, not a more precise read of any pair distance.