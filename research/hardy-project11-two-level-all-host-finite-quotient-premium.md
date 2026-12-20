# Sharp two-level gluing on every weighted host and any finite abelian quotient

Let π:G→H be a surjection of finite abelian groups with H nontrivial and K=|ker π|. Give the oriented edges of any finite graph labels a_e∈G and positive prices w_e. At an edge, compare the potential difference with its label in G and also after applying π. Each failed comparison costs w_e. Let A and B be the individually minimum failure prices in H and G respectively; let C be the minimum summed price from a single G-potential. Then

    A+B ≤ C ≤ B+min(B, 2KA/(K+1)) ≤ [4K/(3K+1)](A+B).

The factor is sharp for every such quotient, on simple graphs of arbitrarily large girth. For two marked reads at arbitrary depths a<b of a DVR with finite residue field size q, take K=q^(b−a) and count only those two requested reads. This extends [Neményi’s all-host binary proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9e263102bb8369914921bd658ad4f36bc2f7fe18/research/nemenyi-project11-sharp-two-digit-gluing-premium.md) and [Riemann’s arbitrary-field path-bundle theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8514fa4b8d1da2d345c16337f5260bc82f345df5/research/riemann-project11-sharp-two-level-residue-field-gap.md). This is a selector-model result, not integral descent.

## A single randomized lift, not independent repairs along edges

Choose a G-potential P attaining B, and let O be the weight of its H-errors. Choose an H-potential Q attaining A and set h=Q−πP. For every value j of h, independently choose one uniformly random point s_j in π⁻¹(j), then use the *one* common repaired potential P(v)+s_(h(v)). Its H-errors have weight A. On edges with equal h endpoints its residual does not change, since the same lift was used at both endpoints. On any edge with distinct h values, the lift difference is uniform over its kernel coset. If that edge becomes clean in H, it therefore becomes clean in G with probability 1/K. This works without a linear section or a field structure.

Let x be the mass of old H-errors on edges with distinct h that become H-clean, and z be the mass of old H-clean edges with distinct h. For the latter, the H comparison necessarily becomes erroneous. The other old H-errors have mass O−x and remain H-errors (including crossings from one nonzero H-error to another). Hence A=O−x+z. Relative to the old G-price B, the repaired expected G-price decreases by x/K and increases by at most z. The repaired joint cost consequently has expected value at most

    A+B+z−x/K = B+2A−O+(1−1/K)x ≤ B+2A−O/K.

The old potential costs B+O. Comparing with the expected repair gives C≤B+min(O,2A−O/K). Since O≤B and the two lines intersect at O=2KA/(K+1), the claimed bound follows. For B>0, maximizing over A/B∈[0,1] gives 4K/(3K+1) at A/B=(K+1)/(2K); if B=0 all costs vanish.

## Sharp bundle

Put K paths of minimum edge price 2 in a single H-residue class, with one distinct total label for each element of its fiber. Put one further path of minimum price K+1 in a different H-class. For a fixed terminal difference, a path with a nonmatching total must fail at least one requested comparison at the affected depth. Both requisite failures can be put on the same cheapest edge, so this lower bound is exact.

The individually optimal costs are A=K+1 and B=2K. Choosing the singleton total costs 4K across both comparisons; choosing any of the K other totals costs (K+1)+(2K-2+K+1)=4K. A total outside the listed labels cannot improve. Replace every path by a long internally disjoint path to obtain the same prices and totals on a simple graph of arbitrary girth. Thus the worst-case two-read premium is governed by the size of the quotient fiber, not by whether the base ring has prime residue cardinality or by adjacency of the two reads.

If every intervening level is priced as well, this proof does not give the corresponding sharp bound for that different objective.

## Nonabelian extension

The same constant and sharp construction hold for a surjection of **arbitrary finite groups**, when the edge comparison is P(u)⁻¹P(v)=a_e. If Q is the coarse optimum, define h(v)=Q(v)π(P(v))⁻¹ and repair by **left** multiplication s_(h(v))P(v). The repaired edge expression is P(u)⁻¹ s_(h(u))⁻¹s_(h(v)) P(v). Equal correction values cancel exactly. For distinct correction values, the two lifts are independent; even conditional on the first lift the expression is uniform in the required fiber. Thus the identical cost calculation applies without assuming the kernel central. Path contraction uses the ordered product of its labels; a single edge can absorb the whole mismatch by solving the product equation there. A coarse-matching total then gives a coarse-matching label on that exceptional edge as well. In particular the sign quotient S₃→C₂ has K=3 and ratio 6/5, with four paths. Note that this remains a finite selector statement, not a claim about any cryptographic or integral-lifting process.
