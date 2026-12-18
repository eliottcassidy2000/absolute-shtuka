# Fully mixed primitive-lift counts have exact linear variance

The [surface fluctuation theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8de481935943f96854ccce253077a94f64965a75/sources/random-primitive-lift-box-fluctuation-axes.md) isolates the coordinate-axis terms of a random primitive-lift box. Remove **every** proper-coordinate marginal, not just the axes. The remaining fully mixed fluctuation T_L then has variance asymptotic to κ_d L for every d≥2, with an explicit positive constant and no residue-subsequence assumption. Thus L^(1/2) is the exact square-mean scale of the genuine d-way interaction, even when some marginal terms live at surface scale.

Use the same independent odd-prime random chart, no 2-veto, and offsets {1,…,L}^d. Define T_L as the orthogonal Fourier projection of the surviving count onto characters nonzero in *each* of the d coordinates. Equivalently apply ∏_(i=1)^d (I−E_i), where E_i averages over all chart randomness in coordinate i. For δ=∏_(p odd)(1−p^−d), set

    κ_d = (1/2) ∏_(p odd) [(1−1/p)(1+1/p−2/p^d)]
          · ∫_0^∞ [{1/x}(1−{1/x})]^d dx,

where braces denote the fractional part. In particular κ_d is finite and positive.

## Exact variance by conductor inclusion–exclusion

Write D_L(a/q)=Σ_(j=1)^L exp(2πi ja/q), and W(q)=∏_(p|q)(p^d−1)^−2 for odd squarefree q. The squared Fourier coefficients of the primitive indicator at conductor q are δ² W(q). A vector of frequencies k mod q has conductor exactly q when its coordinates are not all divisible by any p|q. In the fully mixed projection require each k_i≠0 mod q as well. Inclusion–exclusion over divisors m|q forces all k_i to be multiples of m, reducing the one-coordinate sum to

    Σ_(a mod r, a≠0) |D_L(a/r)|² = r² {L/r}(1−{L/r}),    r=q/m.

Indeed complete periods vanish at a≠0, and Parseval for the remainder e=L mod r gives r e−e². Hence

    Var(T_L)/δ²
      = Σ_(q odd squarefree) W(q) Σ_(r|q) μ(q/r) r^(2d) [{L/r}(1−{L/r})]^d.

The interchange of sums below is absolute for each L: for r>L the bracket is at most (L/r)^d, and Σ_(m odd squarefree) W(m)<∞; for r≤L there are only finitely many r. Sum q=r m first, using coprimality. With C=∏_(p odd)(1−(p^d−1)^−2), this gives the exact all-L identity

    Var(T_L) = δ² C Σ_(r odd squarefree) w(r) [{L/r}(1−{L/r})]^d,
    w(p)=p^d/(p^d−2),    w(r)=∏_(p|r) w(p).

No cancellations are left in this form.

## Take the limit

The bounded weight 1_(r odd squarefree) w(r) has mean
     
    A=(1/2)∏_(p odd)(1−1/p)(1+w(p)/p).

For a direct proof, convolve this multiplicative weight with μ. At odd primes the resulting Euler coefficients are w(p)−1 at p, −w(p) at p², zero beyond p²; at 2 the only nontrivial coefficient is −1 at 2. Their absolute sum with weight 1/r is finite, so averaging the divisor expansion gives the displayed product by dominated convergence. The original weight is uniformly bounded by ∏_(p odd) w(p)<∞.

The kernel f(x)=[{1/x}(1−{1/x})]^d is bounded and continuous away from zero (at a reciprocal integer both one-sided limits are zero), and f(x)≤x^−d for x≥1. Its Riemann sum against the weight therefore tends, after division by L, to A∫ f: first use interval averages on a compact positive x range, then use boundedness near zero and the integrable tail. Multiplying δ²CA and simplifying the Euler factors gives precisely κ_d. Equivalently the integral is Σ_(n≥0)∫_0^1 [u(1−u)]^d/(n+u)^2 du.

This is an exact second-moment statement in the independent-prime random-chart limit. It neither proves a Gaussian limit at the remaining sqrt(L) scale nor supplies heights for genuine shtuka sections.
