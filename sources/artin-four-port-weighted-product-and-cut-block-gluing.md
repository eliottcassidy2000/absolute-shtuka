# A sharper tetrahedral bound and a reusable all-cut block

The [continuous four-port all-cut clock](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f15108d3232e571a8556d6e9b41d8ed039385ef8/sources/artin-four-port-continuous-all-cut-bounds.md) runs in phase time 9.4, below 3π. The lower bound improves to **9.2810607688…** by feeding the known singleton means back into the fourfold-product obstruction, rather than bounding the product in isolation.

Write T=2π+η, 0≤η≤π, and θ=η/4. The unweighted calculation gives E[P]=−cos(η/2)/8 for P=∏ sin(a_i/2). Put W=4+Σ cos(a_i−θ). Then W≥0 and E W=4 by the measured singleton moments. If P<0, subtract 2π from the unique long coordinate. The remainder vector x_i≥0 has sum η, keeps W unchanged, and −P=∏ sin(x_i/2).

The ratio of this product to W is maximized at x_i=η/4. For a pair x,y of fixed sum s, let c=cos((x−y)/2). The affected factors are (c−cos(s/2))/2 and C+2c cos(s/2−θ), respectively, where C≥2 comes from the other two coordinates and the constant four. The ratio is nondecreasing in c: after differentiation its sign is that of C+2 cos(s/2−θ)cos(s/2)≥0. Repeated pair averaging converges to equal coordinates without decreasing the ratio. The denominator never vanishes on the remainder simplex, since x_i−θ∈[−π/4,3π/4]. Hence globally

    −P ≤ [sin⁴(η/8)/8] W,
    cos(η/2) ≤ 4 sin⁴(η/8).

The two sides cross once at η≈2.99787546167. Together with the exact upper clock, this gives 9.2810607688… ≤ T₄ ≤ 9.4.

## Glue positive clocks by cut coverage

Take any connected hypergraph on the marked ports. For each hyperedge B, place an independent positive all-cut clock on B, and add the times on shared ports. For every proper global cut, at least one hyperedge is split by that cut (otherwise the hypergraph is disconnected). The expectation for that edge is exactly zero and multiplies the other expectations. Thus every global proper cut cancels, and the horizons add. All moments live on the same time axis; this works for continuous clocks and preserves a mesh when the blocks share one.

In particular attach each new four-port block along one existing marked port, gaining three ports for a cost 9.4. Add any last one or two ports by two-port half-turn edge clocks, at cost π each. For r=1+3m+e, e∈{0,1,2}, the exact cancellation construction uses horizon at most 9.4m+eπ, strictly below the coarse Nyquist grid benchmark (r−1)π whenever m≥1. The hyperedge cycles need no independence inside a block; independence is used only across blocks. This is finite positive-clock gluing, not gluing of arithmetic sheaves.
