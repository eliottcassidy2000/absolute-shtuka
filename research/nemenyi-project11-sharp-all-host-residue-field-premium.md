# Sharp two-level gluing on every graph over a finite residue field

Consider a finite edge-weighted gain graph over O/π² for a DVR O with residue field of size s≥2. At the first level a failed edge costs α times its weight; at the second it costs β times its weight, with the same positive α,β for every edge. Let A and B be the minimum failed edge weights at levels 1 and 2 separately, before applying α or β. Then the optimal joint cost C satisfies

    C ≤ βB + α min(B, [(α+β)/(α+β/s)] A),

and the sharp universal ratio is

    C/(αA+βB) ≤ (α+β)² / [α² + (1+1/s)αβ + β²].

At equal level prices this is **4s/(3s+1)** for arbitrary hosts, not only two-terminal bundles. The ratio is largest at equal level prices for fixed s; all unequal global price ratios strictly reduce the maximum. The field may have prime-power size, and the argument works in both mixed and equal characteristic.

## A common one-parameter repair

As in the [binary shared-parity repair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9e263102bb8369914921bd658ad4f36bc2f7fe18/research/nemenyi-project11-sharp-two-digit-gluing-premium.md), start with a second-level optimal vertex potential P. Let O be the edge weight of its unit residuals; thus O≤B, and the current joint cost is βB+αO. Choose a first-level optimal potential and let h(v) be its difference from P after reducing to the residue field. Lift h with a fixed set of representatives. Consider all s adjusted potentials

    P_t(v)=P(v)+(1+π t) lift(h(v)),   t in the residue field.

The product πt is independent of the lift of t modulo π². These potentials all realize the same desired first-level potential. If h agrees on the endpoints of an edge, its actual adjustment vanishes exactly on that edge. Otherwise the difference of lifts is a unit, so the second digit of the edge adjustment runs once through the entire field as t varies. In particular, an old unit-residual edge that becomes first-level clean now has mean second-level cost β(1−1/s), whereas an edge switching from clean to failed at the first level has joint cost α+β.

Let x be the old unit-error weight on changing edges, y the old unit-error weight on the unchanged edges, and z_0,z_1 the old zero and old nonzero nonunit weights on changing edges. Then O=x+y and A=y+z_0+z_1. Compared with the starting potential, correcting the x edges saves α+β/s per weight on average. The z_0 and z_1 edges add α+β and α per weight respectively. Therefore some repair costs at most

    βB + (α+β)A − (β/s)O − β(1−1/s)y − β z_1.

Take the better of the unchanged and repaired potentials. Their remaining bounds αO and (α+β)A−(β/s)O intersect at O=(α+β)A/(α+β/s), and O≤B. This gives the stated common cost inequality. Since A≤B, the ratio peaks at A/B=(α+β/s)/(α+β): before this point the bound divided by αA+βB increases, after it decreases. Substitution proves the sharp universal ratio formula. At fixed s its maximum as α/β varies follows by writing the denominator as (α+β)²−(1−1/s)αβ and maximizing αβ/(α+β)².

## Attainment

Generalize the [equal-price sharp bundle](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8514fa4b8d1da2d345c16337f5260bc82f345df5/research/riemann-project11-sharp-two-level-residue-field-gap.md). Take s paths with totals in one residue class, covering its s lifts exactly once, each with minimum edge weight m. Take one more path in another residue class with minimum edge weight w=m(sα+β)/(α+β). Path interiors are disjoint. A residual can be placed on a cheapest edge, so contracting each path for this calculation is exact. Since m≤w≤sm, the independent optima are A=w and B=sm. At either the outlier total or any of the s same-residue totals the joint cost is (α+β)sm, and no unused terminal difference can improve it. This attains the graph bound, with simple hosts and arbitrary girth by using equally long paths if desired.

This is a cost law for the two-level selector model with proportional level prices, not for arbitrary independent prices at each edge and level, nor is it an integral frame or descent theorem for the formal arithmetic source.
