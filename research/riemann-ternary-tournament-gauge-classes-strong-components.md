# Which named tournaments share the full ternary shifted law?

The [short-cycle reconstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c31ffe08be8141811145a6b51631dd2b921f5995/research/riemann-shifted-tournament-residue-triangle-four-cycle-complete-gauge.md) says that the full named shifted law determines F3 gains up to a vertex potential and a common sign. Restricting gains to the ±1 values of a tournament makes the possible gauge changes rigid. For a labeled tournament:

* If it has k≥2 strong components, its potential-only class consists exactly of the k cyclic rotations of the ordered component list. Every internal arc is kept.
* If it is strong and not a blow-up of a directed triangle, its potential-only class is a singleton.
* If it is a directed-triangle blow-up, its potential-only class has two boards: the original, and one with all arcs between the three parts reversed. The internal arcs are kept. The three parts are unique up to cyclic rotation.

Allowing common sign means also allowing global reversal; this doubles the preceding sizes except for the two-vertex tournament and the directed three-cycle (or the trivial one-vertex board). Thus the answer classifies the *named* laws even when a total all-pass count identifies many additional boards.

## Proof

Write g_ij=1 on a directed edge i→j, g_ji=−1. Under a potential c the new gain is g_ij+c_j−c_i. It remains nonzero precisely when, for unequal c_i,c_j, the old gain equals c_j−c_i. Thus all within-color arcs are unchanged. Between any two nonempty colors all arcs are uniform, and three nonempty colors require the directed cyclic quotient 0→1→2→0. In either case all intercolor arcs flip.

Two colors are exactly a cut with every arrow in one direction. Such cuts are precisely the nontrivial prefixes of the ordered list of strong components: a cut cannot split a strong component. Reversing its crossing arcs rotates the list at the cut. Three colors make the entire tournament strong, so the two kinds of moves do not compete.

For uniqueness of the three cyclic parts, choose one anchor in each part; they form a directed triangle. In any alternate cyclic quotient they are either dispersed or all in one part. The latter would leave no other part: every other vertex sees the two anchors outside its original part in opposite directions, so it cannot lie outside the common anchor part. If they disperse, their cyclic order identifies the alternate labels. A vertex in the original first part cannot join either other anchor: its relation with the third anchor would disagree with the prescribed quotient. The other parts have the same argument. Hence there is just one cyclic partition.

For the common-sign count, if k≥3 the reverse list of distinct named components is not a rotation of the old list. If k=2 and n>2, at least one component has an internal arc, changed by global reversal but not by a rotation. For a triangle quotient with n>3 an internal arc similarly distinguishes global reversal from reversing just the quotient. The directed triangle on three vertices and the two-vertex case have no such internal arc, giving the exceptions.

The [ternary all-pass formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/da30a92cc507436b9200dd167199750756ae0385/research/ternary-oriented-forest-law-tournament-scc-and-cyclic-quotient.md) uses the same two combinatorial decompositions, but counts one aggregate event. The [short-cycle result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c31ffe08be8141811145a6b51631dd2b921f5995/research/riemann-shifted-tournament-residue-triangle-four-cycle-complete-gauge.md) is stronger in the labeled experiment. In the unshifted [graphic law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d3f446658f5a0864ac7a39eddd90d476ab4de34a/research/hardy-shared-residue-tests-graphic-cycle-law.md), none of these orientation distinctions survive at all. This is a finite ternary result, not cross-prime descent.
