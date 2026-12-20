# The sharp mixed-digit premium over Z/4 is 8/7

In the [weighted selector gain-graph model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a64fb8f7edb7322179809317408d8cedd516ccc/research/cauchy-project11-mixed-depth-gain-graph-potentials.md), take all edge labels modulo 4 and price both requested digits on each edge by the same positive weight for that edge. Let A be the optimum failure weight modulo 2, B the optimum failure weight modulo 4, and C the minimum total failure weight at both levels using one potential. Then for every finite host, oriented arbitrarily,

    A+B ≤ C ≤ B + min(B, 4A/3) ≤ (8/7)(A+B).

The [three-path theta](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6f582d67f7704b6eabfa48ebf9cfd1f6be751b71/research/euclid-project11-theta-minimal-mixed-depth-obstruction.md) with path totals (0,2,1) and minimum edge prices (2,2,3) attains A=3,B=4,C=8. So the constant is universal and sharp, even on simple hosts of arbitrarily large girth. This is a two-level, common-edge-price result; it makes no claim about other precision depths or integral descent in the Lean source.

## Two candidates and a parity repair

Choose a potential P attaining B modulo 4, and let O be the weight of its odd residuals. Its joint cost is B+O, with O≤B. Choose any modulo-2 potential attaining A. Their difference in vertex parities is a bit h(v). Consider both adjusted modulo-4 potentials P+h and P−h, interpreting every bit as the integer 0 or 1. Both have the desired parity. Their residuals are unchanged on edges not crossing the h-cut. On a crossing edge their residuals differ from the old residue by opposite unit shifts, so:

* An old odd error is corrected at level 1, and at level 2 exactly one of the two choices corrects it. The average joint cost drops from 2 to 1/2 per unit weight.
* An old zero error becomes odd, adding 2 per unit weight.
* An old nonzero even error becomes odd, adding just 1 per unit weight.

Let x be the weight of old odd edges crossing, y=O−x those not crossing, and z_0,z_2 the crossing weights of old zero and old nonzero even edges. The parity optimum satisfies A=y+z_0+z_2. The smaller of the two adjusted costs is at most their average:

    B+O − 3x/2 + 2z_0 + z_2
     = B + 2A − O/2 − y/2 − z_2
     ≤ B + 2A − O/2.

Choosing between the original candidate and the repair yields C≤B+min(O,2A−O/2). The two affine terms meet at O=4A/3, so their minimum is always ≤4A/3; it is also ≤B by O≤B. This proves the sharper bound. If A=0 it in particular proves C=B, even without a cactus hypothesis.

Finally, for B>0 write a=A/B∈[0,1]. The ratio bound (1+min(1,4a/3))/(1+a) increases up to a=3/4 and decreases after; its maximum is 8/7. Equality in the chain requires A=3B/4, O=B, and y=z_2=0 for the selected optima: every erroneous edge of the best level-2 candidate is odd, and none of those odd errors is retained by the parity-optimal cut. The theta example uses this exact borderline. The bound measures the size of a gluing defect across arbitrary hosts, whereas the cactus classification measures where a defect can occur at all.
