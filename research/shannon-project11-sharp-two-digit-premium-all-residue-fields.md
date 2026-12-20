# The sharp two-digit gluing premium on all weighted hosts and residue fields

Let the residue field of a DVR have size p. Orient any finite weighted graph and take labels modulo π²; each edge has the same positive price at both digits. Let A and B be the separate optimal failure weights modulo π and π², and C the minimum of their sum for a single potential. Then
```
 C ≤ B + min(B, [2p/(p+1)] A) ≤ [4p/(3p+1)] (A+B).
```
The constant is sharp on path bundles, by the [p+1 path witness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8514fa4b8d1da2d345c16337f5260bc82f345df5/research/riemann-project11-sharp-two-level-residue-field-gap.md). This extends the [all-host mod-4 result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9e263102bb8369914921bd658ad4f36bc2f7fe18/research/nemenyi-project11-sharp-two-digit-gluing-premium.md). It requires no additive section and works in either equal or mixed characteristic.

Take a candidate P minimizing the full-depth failure weight B, with first-digit failure weight O. Let h(v) be the difference between a first-digit optimizing potential and the reduction of P. For each residue value t, independently choose a uniform lift L(t) in its fiber modulo π². Use the new potential P(v)+L(h(v)). If h(u)=h(v), the edge correction is zero, so the marks on that edge are unchanged. Otherwise, the correction has prescribed first digit and its second digit is uniform: the choices for the two different residue fibers were independent. Thus a first-digit error repaired here also gets its second digit right with probability exactly 1/p.

Let x be the weight of the repaired old first-digit errors, y=O−x of those not crossed, and z_0,z_1 the crossing weights of initially exact and initially first-digit-only correct edges. After the change the first-digit failure weight is A=y+z_0+z_1. The expected joint cost is
```
 B+O − (1+1/p)x + 2z_0 + z_1
 = B+2A − O/p − (1−1/p)y − z_1
 ≤ B+2A−O/p.
```
At least one deterministic selection of lifts meets the expectation bound. Compare with the original candidate B+O. Since O≤B, taking the smaller of the two gives the claimed first inequality. Finally A≤B; for B>0 the ratio is maximized at A/B=(p+1)/(2p), giving 4p/(3p+1). For B=0 both costs vanish.

The lower-bound bundle has p paths of weight 2, all with the same first digit but distinct second digits, and one path of weight p+1 whose first digit differs. Taking all paths of length two or subdividing gives simple graphs at any desired girth. This is a selector-model theorem, not a statement of integral descent.

## Arbitrary two chosen depths or abelian quotients

The proof uses only a surjection of abelian groups, a finite kernel of cardinality K, and a nontrivial lower group. A uniform lift in a fiber exists without any ring structure. If the lower and upper groups are O/π^r and O/π^s, 1≤r<s, then K=p^(s−r), and the sharp ratio for the sum of failure weights at **those two levels only** is 4K/(3K+1), not 4p/(3p+1).

For sharpness in any surjection, take K paths of weight 2 with totals exhausting one fiber, and one path of weight K+1 with total in another fiber. The separate costs are A=K+1 and B=2K; every common optimum costs 4K. This includes the trivial-kernel case K=1, where the premium is 1. It is the size of the discarded fiber, not the size of either group, that determines the sharp two-test premium. Charging additional intermediate levels is a different problem.
