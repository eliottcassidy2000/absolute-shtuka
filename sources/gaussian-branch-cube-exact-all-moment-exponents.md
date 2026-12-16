# Exact moment exponents for the Gaussian branch cube

The [Gaussian branch-cube calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e77cdcb0154b6dbbdac0f65bd96e53bd6bbf7b7a/sources/gaussian-branch-cube-fourth-moment-and-degenerate-limit.md) found variance one, convergence to zero in probability, and fourth moment of order (3/2)^d. There is an exact exponent for **every real moment q≥1**. Write Z_d for the same variance-one count, and put
```
μ_q = E |√2 cos(2πY)|^q
    = 2^(q/2) Γ((q+1)/2)/(√π Γ((q+2)/2)),   Y uniform.
```
Then
```
lim_{d→∞} (E|Z_d|^q)^(1/d) = μ_q.
```
For every fixed q>1 the ratio E|Z_d|^q / μ_q^d stays between positive constants. At q=1 it stays between a positive constant and O(d+1). In particular the mean absolute deviation of the standardized count has exponential base 2√2/π≈0.900316, and every moment strictly between one and two decays exponentially. Every fixed moment above two instead grows exponentially. The absolute first moment and the variance therefore see different scales, not merely different limiting constants.

## Fourier coefficient lower bound

Write the Fourier coefficients in the independent center angle X as
```
c_k = 2 fhat(k) ∏_{j=1}^d √2 cos(2πk Y_j),  k≠0,
```
where f is the centered median half-interval on a circle. Its nonzero coefficients are O(1/|k|), with fhat(1)≠0. Conditional on the branch angles, Hölder gives |c_1|≤||Z_d||_{L^q(X)} for q≥1. Independence of the Y_j and uniformity of kY_j give the lower bound |2 fhat(1)|^q μ_q^d.

## Matching upper bounds

For 1<q≤2, conditional Parseval and the probability-space monotonicity of norms give ||Z_d||_q^q≤(Σ|c_k|²)^(q/2)≤Σ|c_k|^q in X. Integrate the final sum in the independent Y_j; it is μ_q^d Σ|2 fhat(k)|^q, finite for q>1.

For 2≤q<∞, put q'=q/(q−1). Inverse Hausdorff–Young gives ||Z_d||_{L^q(X)}≤||c||_{ℓ^{q'}} for finite Fourier sums. Taking L^q in the branch angles and using the triangle inequality in L^(q/q') gives
```
||Z_d||_q ≤ (Σ ||c_k||_{L^q(Y)}^(q'))^(1/q')
          = μ_q^(d/q) (Σ |2 fhat(k)|^(q'))^(1/q').
```
Because q'>1 this also controls the Fourier tail, so the same bound passes to the full series. At q=1 split at |k|≤N: the low modes have L¹ sum O(μ_1^d log(2N)); the high modes have global L² norm O(N^(−1/2)) by orthogonality and μ_2=1. Taking N=ceil(μ_1^(−2d)) proves the stated polynomial prefactor. Finally strict monotonicity of L^q norms for the nonconstant cosine magnitude places μ_q below one for q<2 and above one for q>2. At q=4 this gives μ_4=3/2, matching the rectangle census.

The law uses the jointly Haar angles at each fixed branch dimension (available along every fixed positive-step synchronous progression in the linked model), then takes d to infinity. It does not assert independence of all branches or a general shtuka descent result.
