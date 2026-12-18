# Random primitive-lift boxes: surface-scale fluctuations come from coordinate axes

The [random-chart blocking tail](https://github.com/eliottcassidy2000/abstract-structures/blob/d687c540c32686d0b497d9eeebaf51da15edf271/abstract-concepts/marked-dyadic-primitive-lift-height-exact-tail.md) counts the rare event of no primitive lift. Typical surviving counts have a different structure: after surface-scale normalization, only one-coordinate Fourier modes can survive. Along lengths divisible by more and more fixed odd moduli the normalized variance vanishes. Along lengths congruent to 1 modulo those same moduli there is an explicit bounded, non-Gaussian limit.

Use the independent odd-prime limit of an admissible random dyadic chart in dimension d≥2. Independently for each odd prime p, choose X_p uniformly in F_p^d. An offset k in Z^d passes p when X_p+k is not zero in F_p^d. There is no 2-veto because the marked chart is already admissible at 2. Let N_L count survivors of the box {1,…,L}^d, set δ=∏_(p odd)(1−p^−d), and write

    A_L = (N_L−δ L^d)/L^(d−1).

## Fourier proof of dominance by coordinate axes

At one prime the survival function has constant Fourier coefficient 1−p^−d and coefficient −p^−d at each nonzero vector frequency. On the product group, a character supported on primes dividing odd squarefree q therefore has coefficient δ∏_(p|q)(−1/(p^d−1)). By CRT these characters are exp(2πi k·X/q), where k mod q is not identically zero mod any prime divisor of q. The formula is valid in L², either by directly factoring expectations or by first taking a finite product of local survival functions and then taking its L² limit.

For D_L(a/q)=Σ_(j=1)^L exp(2πi ja/q), summing offsets multiplies the character by ∏_i D_L(k_i/q). The squared coefficient of the survival function is O_d(q^−2d). The squared Dirichlet sum over a≠0 mod q is at most q² for q≤L: complete periods vanish, and Parseval bounds the residual sum by q times its length. Thus when q≤L the sum of squared box multipliers over nonzero vector frequencies is at most (L²+q²)^d−L^(2d), or O_d(L^(2d−2)q²), after ignoring the exact-conductor restriction for the upper bound. When q>L, Parseval gives total squared multiplier sum (qL)^d. Consequently the contribution to Var(A_L) from q>Q is bounded by

    O_d(Σ_(q>Q) q^(2−2d) + L^(1−d)),

uniformly for L≥Q. For any fixed q, a frequency with s≥2 nonzero coordinates has normalized multiplier O_q(L^(1−s)), hence vanishes in L². Taking Q large proves that the joint Fourier projection onto the d one-coordinate axes approximates A_L in L².

For clarity this is a surface-scale result, not a central limit theorem: the surviving leading modes are one-coordinate boundary terms, and their coefficients still depend on L mod q. If L runs through a sequence congruent to zero mod each fixed odd q eventually, all nonconstant multipliers at that conductor vanish. Hence A_L→0 in L² along that sequence.

## An explicit non-Gaussian subsequential limit

If instead L is eventually 1 mod each fixed odd q, D_L(a/q) tends to exp(2πi a/q) for a≠0, so the surviving one-axis Fourier coefficients are exactly the one-axis projection of a *single* survival site at coordinate offset 1. More explicitly, let Y_i=(X_(p,i))_p, the i-th coordinate of the random chart across odd primes, and define

    G(Y_i)=∏_(p odd) [1−p^(−(d−1)) · 1_(X_(p,i)+1=0 mod p)].

This is the probability of survival conditional on the first coordinate of a site, averaging over the other d−1 coordinates. The product is well defined almost surely: the expected sum of removed factors is Σ_p p^−d<∞. The random variables G(Y_i) are independent across coordinate axes and have mean δ. Coefficient convergence for each fixed q and the preceding uniform tail bound give

    A_L → Σ_(i=1)^d (G(Y_i)−δ)     in L² along L≡1,

with the natural coupling of all L to one random chart. This law is nondegenerate because G has nonzero projection even onto any single prime coordinate, and bounded because each G lies in [0,1]; hence it is not Gaussian. Its variance is exactly

    d [∏_(p odd)(1−2p^−d+p^(−(2d−1))) − δ²].

For a general sequence of L with an eventual residue modulo every fixed odd q, the same proof yields a limit in L², given by its one-axis characters with multipliers D_(L mod q)(a/q); the residue classes simply specify the retained boundary profile. Without a residue choice there is no universal, nondegenerate surface-scale limiting law.

This concerns counts in the independent-prime random-chart limit, not the rare empty-box probabilities or the height of fixed arithmetic sections. Its local-to-global mechanism is exact Fourier separation of axis marginals and genuinely mixed directions.
