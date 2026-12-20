# A theta graph already separates local precision from common precision

[Cauchy's gain-graph model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a64fb8f7edb7322179809317408d8cedd516ccc/research/cauchy-project11-mixed-depth-gain-graph-potentials.md) gives a common-potential formula. Its mixed-level gap does not require a K4: it occurs at cycle rank two, and at arbitrary girth. Cycle rank one never has such a gap; more generally every cactus has zero gap.

Orient a bundle of internally disjoint paths from s to t. Let B_i be the sum of the labels on path i in O/πᵃ, and m_i the minimum digit price of an edge on that path. For fixed terminal difference x, the exact common cost of the i-th path is
```
m_i [a − ν(x−B_i)].
```
Indeed, whenever x−B_i survives modulo πʲ, some edge on that path fails mod πʲ and costs at least m_i at that layer. Simultaneously attain every one of those lower bounds by putting the entire discrepancy on a cheapest edge; all the other edges then match exactly. The same proof works separately at any single layer. Since the paths have disjoint interiors, sum the cost over paths and minimize over x.

This turns the precision comparison into [nested residue bins](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md). In the trie of the B_i modulo π, π², …, put mass m_i on each occurrence. The independently optimized matched weight is the sum of maximum node masses at the respective levels. The common optimum is the maximum *sum along one root-to-leaf path*. Equality holds exactly when a chain of levelwise maxima exists.

## Two small witnesses, and arbitrary girth

Use Z/4 on a theta graph with three paths, path totals (0,2,1) and minimum prices (2,2,3). Matched masses at levels 1 and 2 optimize separately to 4 and 3. The best common sum is 6: choose an even total to get 4+2, or choose 1 to get 3+3. This gives separate extra-digit cost 7 and common cost 8. All three paths can have any fixed length L≥2, so the simple host has cycle rank two and girth 2L. Taking all path edges at its stated minimum price suffices. The unit odd difference between path totals gives the actual saturated duplicate-selector realization from Cauchy's construction, doubling both costs.

For a price-one simple host, use seven paths of length L≥2: two of total 0, two of total 2, three of total 1. It gives the same obstruction at arbitrary girth, without using unequal edge prices. This is the smallest number of equal-price paths for a two-terminal bundle over Z/4: if no chain of maxima exists, the heavier parity class has total A strictly exceeding the other class's B, and each of its two exact masses is strictly below the largest exact mass in the other class, which is at most B. Thus B+1 ≤ A ≤ 2(B−1), forcing B≥3 and A+B≥7.

## Why a cactus cannot exhibit it

On one cycle, the minimum cost is the minimum edge price times the number of levels at which the signed cycle gain is nonzero. Put the entire residual on a cheapest edge to realize all these layer minima with one potential. On a cactus (each edge in at most one simple cycle), do this independently in cycle blocks and satisfy all bridge labels exactly. The residual-corrected labels sum to zero around every cycle, so integrating gives one common potential. Thus the cactus costs add over cycles at all levels, including after optimization. Forests and unicyclic graphs are included; the weighted theta example is therefore minimal in total cycle rank.

These statements concern the constructed selector model. They do not establish an integral frame for the source Lean comparison or an absolute shtuka.
