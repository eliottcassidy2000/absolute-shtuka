# A larger typical degree window for nearest radial repairs

The [typical nearest-repair theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bff20f2d8231b28331bc84ece30910eac4dcb32e/research/shannon-project11-typical-nearest-repair-degree-window.md) uses the minimum support of a Boolean polynomial for every test. The support stratification below shows that the exact fraction law holds with high probability simultaneously through

    s ≤ floor(ρm),       ρ < 2 H₂^(-1)(1/2) = 0.2200557288…,

where the inverse is on [0,1/2]. This raises the leading guaranteed slope from about 0.1679465, which the [previous entropy-endpoint calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f95a283295b9ea6435731708c5eb44b853a375c8/research/heraclitus-project11-typical-degree-entropy-endpoint.md) supplemented by a logarithmic term. The central-window [counting ceiling](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f1b240181a82d18328772222d3d3a9d206ee2aee/research/cauchy-project11-typical-degree-entropy-ceiling.md) is not reached.

The model is unchanged: odd m, q=2^m, quotient dimension n=2m−2, uniformly chosen admissible pinned radial palette. At each such s the fraction of nearest pinned Frobenius-compatible repairs whose quotient-correction degree is ≤n−s−1 is exactly 2^(−2 d_s), where d_s counts invariant scalar Boolean tests through degree s (see [degree series](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bb6193bf5f6a03b43107a3cd4560486136a17455/research/hardy-project11-radial-repair-invariant-degree-series.md)).

## Count sparse low-degree tests using lower-degree differences

Write B(n,u)=Σ_(j≤u) binom(n,j). The number of Boolean functions f of degree ≤s on F₂^n and relative support ≤2^(-ℓ) is at most

    2^[ C(n+1) B(n,s−max(0,ℓ−2)) ]

for 0≤ℓ≤s and an absolute C. This bound does not require invariance. Put t=max(0,ℓ−2). For independent uniform directions h₁,…,h_t, their iterated additive difference is

    Δ_(h₁)…Δ_(h_t) f(x) = Σ_(J⊆[t]) f(x+Σ_(j∈J) h_j).

For each nonempty J the argument of f is uniform. The union bound gives probability at most (2^t−1)2^(-ℓ)≤1/4 that any nonempty-J term is nonzero. Thus at each fixed x the difference agrees with f(x) with probability ≥3/4; the t=0 case is exact. Take T=O(n+1) independent directional tuples, with T odd and the constant large. A binomial tail estimate and a union bound over the 2^n points show that some T such differences have pointwise majority exactly f. Each difference has degree ≤s−t, including when its directions are dependent. Counting lists of T lower-degree polynomials gives the bound, without encoding the directions or making any simultaneous independence claim about their different spatial evaluations.

## Charge each weight layer its own failure probability

First choose the palette colors independently on the nonfixed Frobenius orbits. Parity conditioning has probability at least 4^(-4) by Shannon's reserved-orbit argument. Partition the nonzero degree-≤s tests into relative weight bands (2^(-ℓ−1),2^(-ℓ)], 0≤ℓ≤s; smaller weights are impossible by the Boolean minimum-weight bound. For one test in this band, its support meets at least a constant times q²2^(-ℓ) clean nonpin squares: the O(mq) exceptional squares are uniformly negligible. Greedily extract disjoint projective orbit supports as in Shannon, each choice excluding O(mq) other squares. The number of independent clean trials is Ω(q2^(-ℓ)/m), each with an all-distinct list with probability 3/32. Therefore the chance that a given test misses all the free two-bit orbits is at most

    exp(−c 2^(m−ℓ)/m)

for an absolute c>0. This stays true for invariant tests, although the upper bound on their number used above counts all tests.

For s≤ρm and u=ℓ/m, the logarithm of the sparse-test count is at most

    poly(m) · 2^[ 2m H₂((ρ−u)/2) ].

The +2 degree slack and the −2 in n cost at most a polynomial factor, uniformly through the endpoint u=ρ (alternatively use the binomial sum for bounded residual degree). The margin

    1−u−2H₂((ρ−u)/2)

is increasing on 0≤u≤ρ for the stated ρ, since H₂'(x)>1 on 0<x<1/3. Its minimum is 1−2H₂(ρ/2)>0. Thus in every band the failure exponent dominates the logarithm of the number of tests by an exponential in m. Summing over at most m+1 bands gives failure probability o(1); the fixed positive parity-conditioning probability does not change this. Prove this at the largest s to get simultaneous injectivity at all smaller s.

Finally, evaluation on all-distinct square orbits is now injective for the invariant scalar test space. The dual test maps are onto for each correction bit, independently, because both bits are free there. The degree condition therefore cuts an exact fraction 2^(−2d_s) out of the affine nearest-repair family, just as in the original proof. This is a typical finite point-translation theorem, not a worst-case threshold, endpoint statement, or an assertion about integral Frobenius descent.
