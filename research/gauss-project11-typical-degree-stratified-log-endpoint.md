# A logarithmic window at the weight-stratified endpoint

Use the [weight-stratified repair test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9c84925c11ca5a53bbef015d08762992c910cd93/research/shannon-project11-typical-degree-weight-stratified-window.md) for the binary radial two-lane model at odd clock length m. Let ρ=2H₂^{-1}(1/2)=0.2200557288…, h=H₂'(ρ/2)=3.0158912…, and C_*=(2/h−1/2)/h=0.0540980…. For every fixed C>C_* the exact typical fraction 2^(−2d_s) holds jointly for all

    s ≤ floor(ρm − C log₂ m),

where d_s is the invariant scalar test dimension. This reaches logarithmic distance from the new linear endpoint, and still does not locate the actual degree threshold.

## Split at a logarithmic support band

Write s=floor(ρm+c log₂ m), with c=−C, and group nonzero tests by weight (2^(−ell−1),2^(−ell)]. The cited witness packing gives per-test failure at most exp(−c₀ 2^(m−ell)/m), with absolute c₀>0. Use separate counts on the two sides of ell=A log₂m, A=2/h.

For the denser half use the dimension of the invariant degree space, not the count of all low-degree polynomials. In normal-basis coordinates, invariants before quotienting have one coefficient per orbit of monomials. Every nonidentity cyclic rotation at odd m fixes at most 2^(2m/3) squarefree masks in the two lanes, as it has at most 2m/3 cycles. The quotient subspace embeds into the full space by pullback, so the number of scalar invariant tests has logarithm at most

    B(2m,s)/m + O(2^(2m/3)) = O(2^m m^(hc−3/2)) + O(2^(2m/3)).

The exponent here uses Stirling's square-root factor and the bounded ratio of successive binomial terms at s/(2m) near ρ/2. The witness failure exponent in this half is at least a constant times 2^m m^(−1−A). The former is little-o of the latter when hc<1/2−A.

For the sparser half use the O(m)-derivative-majority description from the cited stratified proof. For ell≤εm with fixed small ε>0, the count has logarithm O(m B(2m,s−ell+2)). Concavity gives 2m H₂((s−ell+2)/(2m))≤m+h(c log₂m−ell+2); Stirling is uniform here. Hence the ratio of the log count to the witness exponent is

    O(m^(hc+3/2) 2^(−(h−1)ell))
    ≤ O(m^(hc+3/2−(h−1)A)).

This tends to zero whenever hc<(h−1)A−3/2. For ell≥εm the original stratified entropy gap is exponential, since t+2H₂((ρ−t)/2) strictly decreases for 0≤t≤ρ. The same gap absorbs the logarithmic perturbation of s. With A=2/h the two strict inequalities coincide. There are O(m) bands and each admissible failure exponent is still exponentially large, so a union bound works; conditioning on admissible palettes preserves high probability by their positive limiting probability. The all-distinct cosets then span the test moments as in the original argument.

This calculation combines [the invariant orbit count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bb6193bf5f6a03b43107a3cd4560486136a17455/research/hardy-project11-radial-repair-invariant-degree-series.md) with the sparse derivative count. Neither bound should be charged on every support band; their crossing fixes the stated log margin.
