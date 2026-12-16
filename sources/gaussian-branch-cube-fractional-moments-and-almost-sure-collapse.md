# Quantitative and almost-sure collapse of the Gaussian branch count

In the [Gaussian branch cube](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e77cdcb0154b6dbbdac0f65bd96e53bd6bbf7b7a/sources/gaussian-branch-cube-fourth-moment-and-degenerate-limit.md), the standardized centered count Z_d has variance one and converges to zero in probability. In its common Haar coupling there is an **exponential almost-sure upper bound**, and exponential decay of every absolute moment of order strictly between zero and two.

Take independent Haar coordinates x,y_1,y_2,… in the circle of period one, and let f be the centered indicator of the median half-interval. The same Fourier factorization gives
```
Z_d = 2 sum_{k≠0} fhat(k) exp(2πikx) prod_{j≤d} sqrt(2) cos(2πiky_j).
```
For 1<s<2, put t=s/(s−1)>2 and ρ_s=E|sqrt(2)cos(2πy)|^s. This number is strictly below one by strict concavity of x^(s/2) and the unit second moment. The inverse Hausdorff–Young inequality in x gives
```
||Z_d||_{L^t(dx)} ≤ 2 [sum_{k≠0}|fhat(k)|^s prod_{j≤d}|sqrt(2)cos(2πiky_j)|^s]^(1/s).
```
Here the Fourier coefficients of the interval are O(1/|k|), so they are in ell^s. One may apply the inequality to finite sums first, then pass to the actual function using its exact Fourier coefficients and L² convergence; the summable expectations even give an ell^s sequence for almost every y. Since normalized L^s is at most L^t on the circle, integrate over y to get
```
E|Z_d|^s ≤ 2^s [sum_{k≠0}|fhat(k)|^s] ρ_s^d.
```
For order between zero and one, monotonicity of probability-space norms gives exponential decay from any fixed s in (1,2). For any λ with ρ_s^(1/s)<λ<1, Markov gives a summable probability that |Z_d|>λ^d, so Borel–Cantelli gives the eventual bound almost surely in the same coupling. This does not contradict the exact second moment: the inequality loses its decay factor at s=2. It concerns jointly Haar limiting coordinates across prime branches, not a simultaneous effective bound on how rapidly the underlying arithmetic rung averages approach Haar as d increases.

This replaces a fixed Fourier cutoff by a fractional norm that prices the rare coherent part of the count. No statement about analytic zeta distributions or global shtuka heights follows.
