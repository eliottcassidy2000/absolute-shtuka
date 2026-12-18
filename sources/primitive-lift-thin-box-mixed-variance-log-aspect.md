# A logarithmic aspect-ratio law for mixed primitive-lift variance

In the independent odd-prime chart, let T(A,B) be the fully mixed projection of the surviving count in the d-dimensional box with side lengths A,B,…,B (d≥2, 1≤A≤B). "Fully mixed" means every proper-coordinate marginal has been removed. In the elongated range the short side controls the scale, but there is an aspect-ratio logarithm:

    Var T(A,B) = K_d Beta(d,d) A log(B/A) + O_d(A + B/sqrt(A)),
    K_d = (1/2) ∏_{p odd} (1−1/p)(1+1/p−2/p^d).

In particular the leading term is asymptotically exact if B/A→∞ and B≤A^(3/2). For pairs the coefficient is K_2/6. This is not a Gaussian limit or a bound on genuine auxiliary sections. Extremely unequal sides are outside the error range: the arithmetic residues of B might then matter.

## The rectangular conductor formula

Let g(u)={u}(1−{u}), δ=∏_(p odd)(1−p^−d), and C=∏_(p odd)(1−(p^d−1)^−2). The [fully mixed square-box calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f5b21762b3b65b75b559b6d8ddc70668d45c9a78/sources/random-primitive-lift-fully-mixed-variance.md) extends before the conductor inclusion–exclusion: one coordinate contributes r²g(A/r) and each of the others contributes r²g(B/r). Thus with a(r)=1_(r odd squarefree)∏_(p|r) p^d/(p^d−2),

    Var T(A,B) = δ² C Σ_(r≥1) a(r) g(A/r) g(B/r)^(d−1).

In fact this formula works for arbitrary side lengths by replacing the last factors with the product over coordinates. Absolute convergence follows from the reciprocal power tail at r larger than all side lengths.

We need an effective mean. Write b(r)=1_(r odd squarefree), w(p)=p^d/(p^d−2), and express a=b*h by Dirichlet convolution. Its local generating series at odd p is (1+w(p)z)/(1+z), so h(p^j)=(−1)^(j−1)(w(p)−1) for j≥1, and h(2^j)=0. Thus Σ |h(n)|/sqrt(n)<∞ by d≥2. The squarefree divisor expansion b(n)=1_(n odd) Σ_(j²|n) μ(j) gives Σ_(n≤x) b(n)=c_b x+O(sqrt(x)): count odd multiples after each odd square divisor, using O(1) error per j≤sqrt(x), then extend the absolutely convergent series for c_b. Convolution gives

    Σ_(r≤x) a(r) = c_a x + O_d(sqrt(x)),
    c_a=(1/2) ∏_(p odd)(1−1/p)(1+w(p)/p).

In the convolution the tail of the main sum beyond x costs O(sqrt(x)) by the same absolute sum. Multiplying c_a by δ² C gives K_d.

## The bridge from one scale to the other

Put F(x)=g(A/x)g(B/x)^(d−1). In the range x<A, the sum and integral are each O_d(A), since a and F are bounded. For x≥A, g(A/x)≤A/x, and the periodic g is Lipschitz, so almost everywhere

    |F'(x)| ≪_d A/x² + AB/x³.

Partial summation from A to infinity therefore replaces the weighted sum by c_a times the integral with error O_d(A + B/sqrt(A)); the boundary at A vanishes and the boundary at infinity tends to zero. In the integral x>B contributes O_d(A). For A≤x≤B the first g(A/x) can be replaced by A/x with total error O_d(A). Substituting u=B/x leaves

    A ∫_1^(B/A) g(u)^(d−1) du/u.

The integrand's periodic factor has mean ∫_0^1 [t(1−t)]^(d−1)dt=Beta(d,d). Its centered primitive is bounded, so integration by parts leaves that mean times A log(B/A), plus O_d(A).

For fixed ratios l_i>0 and side lengths floor(l_i L), the same conductor formula and ordinary Riemann sums give the limiting variance divided by L as K_d∫_0^∞ ∏_i g(l_i/x) dx. This generalizes the cube constant. The thin-box logarithm comes from the interval of conductor sizes between the two sides: each logarithmic band contributes at the short-side scale, even after every surface term has been removed.
