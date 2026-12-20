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
