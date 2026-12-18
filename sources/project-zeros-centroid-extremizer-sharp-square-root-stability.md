# The centroid extremizer is stable at the square-root scale

The [sharp centroid-sensitive envelope](./littlewood-project-zeros-sharp-centroid-sensitive-chart-rank.md) gives the largest second-moment gain at common mean p and fixed mean absolute displacement w on the unit window. The extremizer is the law π* on (1−v₊,1),(v₋,0), with masses p,1−p and v₊=w/(2p), v₋=w/[2(1−p)]. This note controls the whole **paired law**, not just a marginal, when the bound is nearly sharp.

Let 0<p<1 and 0<w<2 min(p,1−p), and let π be any law on [0,1]² with both means p and displacement w. Write
```
C = w²/[4p(1−p)],  Δ=E(y²−x²),  η=w−C−Δ.
```
Then for the Wasserstein distance on the pair space with cost |x−x'|+|y−y'|,
```
W₁(π,π*) ≤ sqrt(η) + 5η/min(v₊,v₋)².
```
Consequently near equality forces the original pairing close to the split model. The power 1/2 cannot be improved, even at a fixed interior pair (p,w). If the near-optimum is a negative gain, interchange x and y.

## A residual identity and explicit repair

Write d=|x−y|, let U,V be positive and negative moves, and take θ=y on U and θ=1−y on V. Put
```
m₊ = p − E[1_U θ],    m₋ = 1−p − E[1_V θ],
F = E[1_(U∪V) d²/θ] − C.
```
Both m values are nonnegative. The directional displacements are both w/2. Expanding the squares, with v equal to v₊ or v₋ on its sign, gives the exact decomposition
```
F = E[1_(U∪V) (d−v θ)²/θ] + v₊² m₊ + v₋² m₋.
```
The source pointwise inequality gives η≥2F−(E d²−C) and its other branch gives E d²−C≤η, so F≤η. In particular M=m₊+m₋≤η/min(v₊,v₋)². This M is precisely E[1_(U∪V)(1−θ)] plus the mass of the stationary pairs. Cauchy–Schwarz and E[1_(U∪V)θ]≤1 show E[1_(U∪V)|d−vθ|]≤sqrt(η).

Couple every positive move to (1−v₊,1), and every negative or stationary move to (v₋,0). Moving-pair cost is at most |d−vθ|+3(1−θ) by the triangle inequality and v≤1; stationary cost is at most 2. This gives sqrt(η)+3M to reach the two-atom support. Its present first-atom mass is Pr(U), and |Pr(U)−p|≤M: the discrepancy is the difference of E[1_U(1−y)] and E[1_(V∪stationary)y]. Moving the unmatched mass between the two atoms costs at most 2M. This proves the estimate and uniqueness at equality.

## Optimal power

At the positive atom of π*, keep y=1 and split its x-coordinate into x±ε, with half its mass at each. For small positive ε both remain in the allowed interval and still represent positive moves. The means and w are unchanged. The gain loses exactly pε² while the exact distance on pair space is pε: each new atom lies ε from its nearest original support point, and assigning both there gives the equality. Thus no bound o(sqrt(η)) holds in general. In the chart-rank normalization, a second-moment deficit is twice the rank-sum deficit when the cutoff and base data agree.

The estimate is for abstract paired laws and their stability; it neither identifies the actual named filtration coordinates from rank sums alone nor supplies a global descent object.
