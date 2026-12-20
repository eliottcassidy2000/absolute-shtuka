# A finite-class deficit in the cactus logarithmic-mean bound

[Kaczynski's centered log-row proof](https://github.com/eliottcassidy2000/math/blob/a6aef310cf6a7f7e38a59b208e5d298523341ea1/research/project11-cactus-global-distortion-exact-logarithmic-mean.md) gives the unrestricted factor (K−1)/log K under pairwise cross-ratio bound K. With at most m distinct named cheapest edges and **arbitrary** class weights, the same proof gives a finite upper bound by optimal left-endpoint quadrature with m intervals. In particular, at fixed K>1 the finite-class supremum R_m(K) obeys
```
[(K−1)/2 − o(1)]/m ≥ (K−1)/log K − R_m(K)
                         ≥ [2(√K−1)²/log K − o(1)]/m   (m→∞).
```
This quantifies the finite-class loss, but does not identify the sharp unequal-weight value.

Take one centered row D_ij and sort its entries from largest to smallest. Write w_j for the class weights in that order and s_j=w_1+…+w_j. The prefix inequality from the cited proof reads
```
Σ_(j≤k) w_j D_ij ≤ s_k − s_k²/2 − (Σ_(j≤k)w_j²)/2 .
```
The right side is exactly Σ_(j≤k) w_j(1−s_j). Both compared quantile functions are step functions on the same intervals, so interpolation gives the inequality at every fractional prefix. Weak majorization now bounds the row's exponential mean by Σ w_j K^(1−s_j), a left-endpoint quadrature sum on [0,1] with interval widths w_j in reverse order. Undo the center by the same weighted sampling law as in the cited proof. Thus
```
R_m(K) ≤ sup_{0=x₀≤…≤x_m=1} Σ_(j=1)^m (x_j−x_(j−1)) K^x_(j−1).
```
This also gives the elementary uniform deficit at least (log K)/(2m): on each interval use derivative at least log K, then use Σ widths² ≥1/m.

For the sharper asymptotic write f(x)=K^x. The optimal quadrature deficit is O(1/m) by equal intervals. Since f' is bounded below, the largest interval of an optimizing partition has length O(m^(−1/2)). On any such partition the deficit is uniformly
```
(1+o(1))/2 · Σ_I [∫_I √f'(x) dx]²
 ≥ (1+o(1))/(2m) · [∫₀¹ √f'(x) dx]² .
```
This follows by the integral mean value estimate on each short interval; equality to leading order for the quadrature problem comes from equal increments of ∫√f'. The integral is 2(√K−1)/√log K. The other side of the displayed bracket follows by expanding the actual rotating m-class construction, whose deficit is (K−1)/(2m)+O_K(m⁻²).

The quadrature bound is for the priced cactus model, not integral descent. Optimizing the row relaxation independently may not be tight for all rows of the matrix simultaneously.

## Second-order term for the relaxed optimum

The optimal quadrature deficit itself has the expansion
```
J²/(2m) − J² log(K)/(12m²) + O_K(m⁻³),
J = 2(√K−1)/√log(K).
```
This refines [Cauchy's mesh bound](https://github.com/eliottcassidy2000/math/blob/db425385cedb986d0106e146e8e9bd0effc9afe5/research/cauchy-project11-cactus-unequal-weights-adaptive-quadrature-bound.md), not the unknown matrix optimum.

For a maximizing mesh all lengths h are positive (splitting a nonzero interval strictly improves the left sum). At an interior endpoint stationarity gives h_next=(1−exp(−t h))/t, t=log K. In particular h_next≥h exp(−t h), so the largest and smallest h differ by at most a factor K and h=O_K(1/m). Put y(x)=∫₀ˣ√f'/J and let δ be an interval length in the y coordinate. Consecutive δ differ by O_K(h³): after factoring out the same endpoint exp(tx/2), compare 1−exp(−th/2) with exp(t h_next/2)−1, whose linear and quadratic terms agree. Thus every δ=1/m+O_K(m⁻²).

Write g=dx/dy. A short interval starting at y has quadrature error f' h²/2+f''h³/6+O_K(h⁴). With h=gδ+g'δ²/2+O_K(δ³) and f'g²=J², this becomes
```
J²δ²/2 − f''g³δ³/12 + O_K(δ⁴).
```
Sum the squares using Σδ=1, giving Σδ²=1/m+O_K(m⁻³). In the cubic term replace δ³ by δ/m² with total O_K(m⁻³) error, then use a Riemann sum. The resulting integral is ∫₀¹ f''g³ dy = J²∫₀¹(f''/f')dx = J²t. This proves the expansion.
