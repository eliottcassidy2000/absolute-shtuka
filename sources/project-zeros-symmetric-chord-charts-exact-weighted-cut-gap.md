# Symmetric chord transport reduces exactly to a weighted cut

The [three-chart circular transport example](./project-zeros-circle-transport-and-three-chart-obstruction.md) has a positive gluing excess even for fractional couplings. Here is a symbolic family with one common center, four equally weighted atoms per chart, and an exact gap on every comparison graph. It connects the free transport problem to the [canonical line-flag comparison](./project-zeros-line-flags-fractional-coloring-clebsch-repair.md) without substituting one for the other.

Use the centered interval [−L/2,L/2] and cost f(d)=d(L−d) for a real displacement d∈[0,L]. Chart i has atoms ±a_i, ±b_i, where 0<a_i<b_i<L/2. The radius intervals [a_i,b_i] are pairwise disjoint. Set Δ_i=b_i−a_i. Each atom has mass 1/4. Given an arbitrary graph G of named comparisons, the excess of the best common coupling over the sum of separately optimal edge couplings is exactly
```
sum_(ij in E(G)) Δ_iΔ_j − MaxCut(G, edge weight Δ_iΔ_j).
```
This is a total normalized cost, not a worst-pair total-variation norm.

## First separate the signs from the radial ranks

For radii r≥s>0, opposite signs give f(r+s) while equal signs give f(r−s). Their difference is
```
f(r+s) − f(r−s) = 2s(L−2r) > 0.
```
Any joint radial law can be augmented by one independent common fair sign, preserving each four-atom marginal and attaining the smallest sign cost simultaneously. Thus the optimization is purely radial. This also explains why two equiprobable atoms reflected about the common center (only one radius per chart) cannot give this obstruction.

Write a sampled radius as R_i=a_i+Δ_i B_i, with B_i a fair bit. For bands i<j in radial order, the disjointness ensures d=R_j−R_i. Expanding f(d) leaves only +2 R_iR_j as a mixed term; all other expectations depend just on the marginals. The cheapest separate pair puts opposite radial ranks together. Its excess for an arbitrary common radial law is
```
2 Δ_iΔ_j Pr(B_i=B_j=1) = Δ_iΔ_j Pr(B_i=B_j).
```
The last equality uses the two fair marginals. For any outcome the edges with unequal ranks are exactly a cut, proving the lower bound. Choose a maximizing cut and its complement equiprobably and then reuse the common independent sign to realize it. In particular arbitrary fractional joint laws cannot do better.

On a complete graph, write W=ΣΔ_i. A cut with one side of total width u has weight u(W−u), so the remaining problem is precisely to find a subset of widths nearest W/2. This closest-partition cost is exact, not an estimate based on local pair laws. For three charts the gap is min(Δ₁Δ₂, Δ₁Δ₃, Δ₂Δ₃). Equal widths on n charts yield Δ²[binom(n,2)−floor(n²/4)].

## A three-chart fixture

Take L=16 and radius pairs (1,2), (3,4), (5,6). The separately optimal costs are 27,27,47, totaling 101. The common optimum is 102. With mass one on each of the four atoms, these figures are 404 and 408 instead. The mixed-sign term is never responsible here: all charts have mean zero and can share their signs perfectly, while the finer high/low radius ranks cannot all be opposite.

This is a finite optimal-coupling family. It neither changes the prescribed pair estimator in the Lean source nor proves any global descent.
