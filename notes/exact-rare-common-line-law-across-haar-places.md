# Exact rare-event law for a common short line across Haar places

Extend the [same-depth common-line bound](https://github.com/eliottcassidy2000/math/blob/49cb9017e88b6b27c89fc28a9b1ecbcb34fd31f9/research/heraclitus_simultaneous_haar_height_runs_different_lines_20261215.md) to an asymptotic with an explicit constant. This is a benchmark for independently Haar-drawn slopes, one fixed draw per place. It is not an arithmetic claim about a logarithm ratio. It is also not the [joint-index short-lattice event](https://github.com/eliottcassidy2000/math/blob/83b2ec90057b0ddbdfc2278d80f753857d012e0f/research/absolute_shtuka_joint_prime_depth_diamonds_20261215.md): here one primitive line must satisfy each site's own length bound, with each allowed its own prime-power multiple.

For each prime p choose 0<ε_p<p^(-1/4), a starting depth t_p≥1 and a block increment ℓ_p≥0. A line must serve at every depth from t_p to t_p+ℓ_p. Set R_p=ε_p p^(t_p/2), R=min_p R_p, K_p=ε_p p^(-(t_p+ℓ_p)/2), and let F_p(v)=p^(-{v}) where braces denote fractional part. For a primitive unoriented line w=(x,y) of norm H let all p be coprime to y. The exact probability of a common line is
`
(∏ K_p) · Σ_(H≤R, gcd(y,∏p)=1) H^(-|S|) ∏ F_p(log_p(ε_p)+(t_p+ℓ_p)/2−log_p H).
`
Indeed, local shortness at all depths along a line is an interval, so endpoints suffice. If H≤R_p the right endpoint imposes valuation at least t_p+ℓ_p−floor(log_p(ε_p p^((t_p+ℓ_p)/2)/H)), which is also enough at the left endpoint. The threshold is positive since ε_p<1 and H≥1. A primitive line with p|y has unit x and cannot meet the valuation threshold. The resulting Haar cylinders are independent across primes. Distinct lines are disjoint as events: their potentially different multiples at the first local depth would give a nonzero determinant of absolute value <p^t in an index-p^t lattice. No resampling in time is used.

## Two places: the logarithmic factor and its coefficient

For distinct p,q and R→∞ the probability is asymptotic, uniformly in the block lengths and phases, to
`
C_pq K_p K_q log R,
C_pq = (6/π) · [(p−1)/((p+1)log p)] · [(q−1)/((q+1)log q)].
`
Logarithms not bearing a base subscript are natural. Count primitive unoriented vectors with y a unit at both primes. Their disk count is A(X)=δX²+O_(p,q)(X log(2X)), where δ=(3/π)pq/((p+1)(q+1)). In a disk the restrictions p,q∤y multiply the unconstrained local densities by (1−1/p)(1−1/q); Möbius inversion over common factors coprime to pq adds the product of (1−p^-2)^-1 and (1−q^-2)^-1 to 1/ζ(2). Divide by two to identify signs. On each dyadic shell partial summation replaces dA(h) by 2δh dh with error O((1+j)2^-j) for shell [2^j,2^(j+1)]: the weight h^-2 F_p F_q is O(2^-2j) and has total variation O_(p,q)(2^-2j), since only boundedly many jumps occur in that shell. Summing errors gives O(1), uniformly over phases. Substitution u=log h leaves 2δ times the integral of a product of two translated periodic factors over length log R. Their periods log p and log q have irrational ratio. The uniform time mean follows by [Weyl's criterion](https://doi.org/10.1007/BF01475864): each nonconstant product Fourier mode has nonzero frequency, hence an average tending to zero uniformly in phase; continuous upper and lower approximants give the same for the jumps. Each factor averages (1−1/p)/log p, yielding C_pq.

At three or more places the sum is absolutely convergent as R→∞; it is bounded below by the line (0,1), above by an absolutely summable lattice weight. For fixed ε_p and fixed parities of t_p+ℓ_p it tends to a strictly positive constant given by the infinite sum. Thus two is exactly the number of places where a logarithmic multiplicity of common lines survives, arising from the borderline shell weight H^-2. In either case the result is about common directions, not just simultaneous shortness, and imposes no deterministic bound on genuine consecutive primes or global Frobenius transport.

Direct enumeration at p=2, q=3 with both ε=1/2 and ℓ=0 gave $(4,432),(28,5184),(196,186624),(606,2239488)$ as (qualifying slope pairs, all pairs) at depths (4,3), (6,4), (8,6), (10,7). One may compute each local line map by testing 4 H² p^(2 max(t−v_p(x+cy),0))≤p^t on all slopes modulo p^t and counting matching nonempty labels across the two maps.

## Archive transfers

- [Adaptive mosaic tiles](https://github.com/eliottcassidy2000/math/blob/f707378e44b8ac0fc951459abba8537752978188/04-computation/tic/mosaic_v4.py): distinguish a decoding plan that first tests for one coherent global description from one built by independently choosing local block encodings.
- [Exact versus near resonance in the LRC atlas](https://github.com/eliottcassidy2000/math/blob/52ef0a81545c288e1e2a40c2ae8521b6f0da8c71/07-reflections/near-resonance-count-through-mertens-and-hadwiger-kps-S93.md): split the genuine zero-frequency contribution from the rest, rather than interpreting all plausible modes as synchronized.
- [Petersen × triangle and the facet/homology audit](https://github.com/eliottcassidy2000/math/blob/dc78b938ba5d7db9562a9e95a8018b49fb8c3ebd/01-canon/theorems/THM-4535-petersen-times-triangle-is-not-polytopal.md): two individually satisfiable necessary tests need not have a joint witness. Here the common primitive line is the joint witness.
