# Sharp centroid-sensitive second-moment envelope in Project Zeros

The [local coupling estimate](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M65838.lean#L142-L172) bounds squared filtration distance and the second-moment change. The [joint refinement](./heraclitus-project-zeros-sharp-joint-transport-second-moment.md) uses a shared window-width budget. Its sharp second-moment envelope can be improved once the common first moment is **fixed**, not merely assumed equal.

Let the paired filtration weights x,y lie in [a,b] of length L>0, with coupling mass κ and common centroid a+Lp, 0<p<1. Write W=∫|x−y|, D²=∫|x−y|², Δ=∫(y²−x²), and C=W²/[4κ p(1−p)]. Then

    |Δ| ≤ L W − max(D², 2 C − D²) ≤ L W − C.

The second inequality is sharp for every feasible W in [0,2κL min(p,1−p)], even with the prescribed centroid. At the boundary centroids p=0 or p=1 both marginals are concentrated at one point and all costs vanish. The two formulas here use the specified coupling, not an optimal transport minimization.

## Proof in the unit window

Translate and scale to [0,1]; translation does not change the second-moment difference across equal first moments. Put d=|x−y| and let θ=y on y>x, θ=1−y on y<x. On a moving pair, d≤θ and
```
d − (y²−x²) = d² + 2d(1−θ) ≥ 2d²/θ − d².
```
Indeed d²(1/θ−1)≤d(1−θ). At stationary pairs both sides are zero, and no ratio is needed. The total displacement on either sign is W/2 by the shared first moment. The integral of θ on the positive sign is at most κp, and on the negative sign at most κ(1−p). Weighted Cauchy–Schwarz gives the summed bound ∫d²/θ≥C. Swapping x,y proves the absolute-value version. The D² branch is the prior joint estimate, also visible from the same pointwise identity. Scale back to length L.

Feasibility follows by integrating both |x−y|≤x+y and |x−y|≤2−x−y in the unit window. At any feasible W, take mass κp with y=1 and x=1−W/(2κp), and mass κ(1−p) with y=0 and x=W/(2κ(1−p)). Both coordinates have mean p, both displacements fit in the window, and D²=C, with Δ=W−C before scaling. Hence the bound is optimal at fixed W and centroid. Rational masses can be realized in split weighted filtrations after common rescaling.

By the [original chart-rank identity](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M07097.lean#L47-L78), when the compared cutoff and base dimension also agree, half this bound is the exact sharp envelope in the abstract coupling model for the change in the sum of chart ranks. This makes an off-center first moment useful even though its explicit term cancels in the identity. It does not furnish a global descent datum or show that every abstract equality case occurs in the original marked construction.
