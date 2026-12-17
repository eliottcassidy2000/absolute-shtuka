# All replication budgets in the two-bin resonance grid

This extends the [three-read density](https://github.com/eliottcassidy2000/math/blob/5827674705e7e5778e79109b9166c1c6d4edc958/research/ramanujan-artin-resonance-grid-exact-three-site-density.md). Fix any total read budget B≥3 for which the continuous polynomial-limit quota is unique. Let k be its number of reads at the interior site, l=B−k, and a the root in (0,1/2) of

    k a³ + 2l a − l = 0.

The proportion of discrete resonance cutoffs requiring three distinct sites is exactly

    [(1−2a)/(3−4a)] (1−1/k).

For any h=1,…,k−1 there is one full phase interval of equal length (1−2a)/[k(3−4a)] with exactly h reads at the upper bracketing site (in the chosen frequency-grid orientation). The other k−h reads take the lower bracketing site, and all l outer reads take the cutoff. This is optimal variance in the scalar cosine experiment. It is not an arithmetic-grid prime bound.

The uniqueness condition refers to a finite comparison of only two explicitly named quotas: k in {floor(B/√2),ceil(B/√2)} intersected with [1,B−1]. Evaluate the continuous cost 1/[k a³(1−a)] at these quotas. In case of an actual equal cost the density assertion here does not apply. At B=3 the formula gives 5.836814955…%, as known. It gives approximately 9.36494% at B=4 and 11.70617% at B=8. Along any unbounded unique-quota sequence the densities tend to (3−2√2)/(7−4√2). There are infinitely many such budgets: use the arbitrarily large budgets for which B/√2 is within 1/10 of an integer and Taylor-expand the smooth continuous quota objective at its nondegenerate minimum.

## Continuous limit and localization

The continuous support theorem gives one interior location and the endpoint. At quota k the cost is

    V_k(x) = (1/(k x²)+1/l)/(1−x)².

The sole minimum gives the root and value above. As the continuous share k/B increases, a decreases. The partial derivative with respect to that share changes sign at k/l=1/a; substituting the stationary equation gives a=√2−1, hence k/B=1/√2. The sign is strict on either side, so the two neighboring integers suffice.

Under a unique quota, compactness and the exact-grid rounded trial force all discrete optima into a neighborhood of (a repeated k times, 1 repeated l times), by the inverse-information lower semicontinuity argument of the three-read result. The derivative in each upper site is strictly negative near the limiting configuration, so every one of those reads is exactly at the cutoff. In the interior cluster write z_i for its offsets from the exact continuous repeated-site optimum a_N=a+O(N^(-2)), and let zbar be their mean. Symmetry of the k inner reads splits the quadratic cost as

    C zbar² + K (1/k) Σ_i (z_i−zbar)².

All coefficients converge to the displayed polynomial coefficients below, and the remainder is uniform of cubic order. The common-shift curvature is C=V_k''(a)/2=(3ka²+2l)/(kl a³(1−a)³). For the zero-sum mode write M=Σ f(x_i)f(x_i)^T, f(x)=(x,x²), v=M^(-1)e and Q(x)=f(x)^Tv. At the interior optimum Q(a)=−1/[k a(1−a)] and Q'(a)=0. Differentiating the inverse information along a zero-sum shift, the first-order perturbation of M vanishes, and each squared shift has coefficient −((Q')²+QQ'')(a). Since Q''(a)=−2Q(a)/a², this gives K=2/[k a⁴(1−a)²]. Thus

    η=K/C = 2(1−a)/(3−4a) ∈ (0,1).

Positive quadratic growth and the rounded trial force all the inner offsets to be O(N^(-1)). Thus only a bounded finite set of integer local offsets must be considered, uniformly in sufficiently large N.

## Integer comparison, phases, and density

In local mesh units the offsets are i_j−θ to leading order, up to common sign, where θ={N/√a_N} and each i_j is an integer. For a prescribed sum of the i_j, the variance is minimized exactly when the integers differ by at most one, by convexity of squares. If their mean is outside [0,1], replacing all of them by the nearer boundary integer (0 or 1) both moves the mean closer to θ and sets variance to zero. Thus only h upper and k−h lower bracketing reads can win. Their normalized cost is

    (h/k−θ)²+η(h/k)(1−h/k).

This is a strictly convex quadratic in h. The consecutive ties are exactly θ_h=η/2+(1−η)(h+1/2)/k for 0≤h<k, so the mixed phases have total length (1−η)(1−1/k). As in the three-read result, uniform convergence on the bounded candidates off the finitely many boundaries transfers this comparison to the exact grid.

For completeness 1/√a is irrational at every optimal quota, not just at B=3. Every candidate above has k/l≤5, so a>1/3. If a=p²/q² for coprime positive integers p,q, the reduced ratio k/l is q⁴(q²−2p²)/p⁶, so B≥p⁶≥q⁶/27. The share Φ(x)=(1−2x)/(x³+1−2x) has |Φ'|>1/2 on [1/3,1/2], since the numerator is x²(3−4x)≥1/9 and the denominator is at most (1/3+1/8)². The irreducible polynomial x²+2x−1 gives |a−(√2−1)|>1/(3q⁴). Therefore |k−B/√2|>q²/162, contradicting the two-quota condition if q≥13. For q≤12, the reduced possibilities (p,q) in the stated range are (2,3),(3,5),(5,8),(7,10),(7,11),(7,12); substituting their reduced k,l fails 2(k−1)²<B²<2(k+1)² in every case. Multiplying both quotas cannot help. This proves irrationality. Equidistribution and the O(N^(-1)) replacement of the phase with {N/√a} now give the claimed densities.
