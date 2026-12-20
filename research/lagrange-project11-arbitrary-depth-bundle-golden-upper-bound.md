# A golden-ratio upper bound for mixed precision on arbitrary path bundles

**Proved:** In a two-terminal bundle of internally disjoint paths, with any finite residue field, any number of precision levels, and edge prices proportional across levels, the common-potential optimum is at most
```
φ × separate optimum,    φ=(1+sqrt(5))/2.
```
The bound allows nonadjacent selected levels and arbitrary nonnegative common weights on those levels. It improves the elementary factor 2 for this class. Together with [Gauss's consecutive binary constructions](https://github.com/eliottcassidy2000/math/blob/cc42f0d62d423be765f238893bfd4308229d3379/research/gauss-project11-consecutive-depth-bundles-four-thirds.md), the unrestricted supremum for bundles lies in [4/3,φ]. I do not claim φ is sharp.

This starts from the [theta split-band atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/c946b24ec69b619640363367c8365c2731c370fd/abstract-concepts/theta-selector-sharp-split-band-premium.md) and the [residue-tree rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6f582d67f7704b6eabfa48ebf9cfd1f6be751b71/research/euclid-project11-theta-minimal-mixed-depth-obstruction.md). The new move replaces a deterministic branch continuation with a mass-weighted continuation inside one heavy prefix. It does not use pairwise repair, and it does not extend the scope to general graphs or unrelated edge-dependent price schedules.

## Heavy prefix plus random continuation

Collapse a path to its total residue and minimum base edge price. With a common nonnegative multiplier at each layer, concentrating the residual on a cheapest edge achieves all that path's individual lower bounds at once. Normalize the positive masses in the residue tree to sum to 1. Let M_j be the maximum mass of any node at layer j. The separate cost in normalized units is Σ_j α_j(1−M_j), where α_j≥0 is the common multiplier at layer j. Any one residue at the deepest level provides a branch whose normalized cost is Σ_j α_j(1−m_j), where m_j is its ancestor's mass at layer j.

Take θ in (1/2,1). If there is a layer with M_j≥θ, let B be its deepest maximum node. If there is none, take B at the root. Write b for the mass of B, with b≥θ. At every layer up through B its ancestor is the unique maximum: two disjoint nodes of mass ≥θ cannot coexist, and the maxima are nonincreasing with depth. Thus a leaf chosen below B pays the separately optimized cost at each of those earlier levels.

Choose the final leaf randomly in B in proportion to mass. At any later layer, M=M_j<θ. If some maximum node lies inside B, that node contributes M²/b to the expected matched mass, because it is chosen with probability M/b and pays back mass M. Thus the expected layer cost is at most
```
1−M²/b ≤ 1−M²=(1+M)(1−M) ≤ (1+θ)(1−M).
```
If no maximum lies inside B, any maximum is disjoint from it so M≤1−b. Even the bound 1 on the whole layer cost is at most (1−M)/θ, because 1−M≥b≥θ. Hence the expected total cost is at most max(1+θ,1/θ) times the separate cost. At θ=(sqrt(5)−1)/2 the factors coincide at φ. At least one leaf does as well as the average. If every separate cost is zero the chain is exact as well.

The same proof gives a computable data-dependent bound by selecting any maximum node of mass b>1/2, and using the *actual* masses at its ancestors and squared-mass sums of its descendants: at layer j below B the expected matched mass is b⁻¹ Σ_(U⊂B) mass(U)², with U ranging over the nodes at that layer. Thus the certificate can improve further when a winning class is diffuse in the outer branch but the chosen branch retains a sizable descendant. This formula also works when the abelian quotient is replaced by any chain of finite group quotients, since path totals and layers still form a nested partition and one path discrepancy can be concentrated on its cheapest edge in the required order.

**Checks.** Directly replayed 16,000 seeded weighted binary label trees of depths through nine, including varying common layer prices. Computed the randomized branch expectation from the exact integer weighted costs in every case. The proof is independent of this scan.

The remaining question is whether the actual many-level supremum is 4/3 or strictly larger. This does not establish integral descent of the original source.
