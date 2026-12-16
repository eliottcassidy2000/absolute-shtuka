# Exact absolute-moment rates for the common Gaussian branch count

The [Gaussian branch-cube count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e77cdcb0154b6dbbdac0f65bd96e53bd6bbf7b7a/sources/gaussian-branch-cube-fourth-moment-and-degenerate-limit.md) converges to zero in probability after division by its standard deviation, even though its fourth moment grows. The [all-pass law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4c602c8c384b82aa54e772e0a5a8ef047951d365/sources/gaussian-branch-hypercube-all-pass-and-fourth-moment.md) identifies one extreme event. Here is the exponential rate for *every* absolute moment of order q≥1.

Let \(Z_d=(K-2^{d-1})/(2^{d/2}/2)\) for the number K of Gaussian branches passing the median. For each fixed real \(1\le q<\infty\),
\[
\lim_{d\to\infty}(\mathbb E|Z_d|^q)^{1/d}
= C(q):=\mathbb E|\sqrt2\cos(2\pi y)|^q
=2^{q/2}\frac{\Gamma((q+1)/2)}{\sqrt{\pi}\,\Gamma((q+2)/2)} .
\]
In particular the mean absolute standardized deviation decays at rate \(2\sqrt2/\pi\); for q=2 the rate is 1, and for q=4 it is 3/2, in agreement with the exact rectangle count. At q=1 a sharper statement on the prefactor is \(c C(1)^d\le \mathbb E|Z_d|\le C'(d+1) C(1)^d\). The same polynomial-in-d factor bound is valid for the q-norm with C(q)^(d/q) in place of C(1)^d.

## Proof

Write f for the centered median interval indicator on the circle. Conditional on the d input angles y_j, the k-th Fourier coefficient of Z_d as a function of the common angle x is
\[
2\widehat f(k)\prod_{j=1}^d \sqrt2\cos(2\pi k y_j).
\]
Take k=1. Its absolute value is bounded by the L^q norm over x for every q≥1. Integrating its q-th power over the independent y_j gives the claimed lower rate with constant |2 f-hat(1)|^q.

For the upper bound replace f by its Rth Fejér mean. The resulting normalized cube sum is a finite sum of Fourier modes. By Minkowski, its L^q norm is bounded by \(O(\log(2R)) C(q)^{d/q}\): the Fourier coefficients of f are O(1/|k|), and every nonzero mode has the same q-norm for its product of cosine factors.

Let E_R denote the difference from the full cube sum. Orthogonality in x and the unit second moment of each cosine factor give \(\|E_R\|_2=O(R^{-1/2})\). Fejér positivity gives \(\|E_R\|_\infty\le 2\cdot2^{d/2}\). For q≤2 use the L² bound; for q>2 interpolate to get \(O(2^{d(1-2/q)/2}R^{-1/q})\). Choosing R=ceil(exp(c_q d)) with c_q sufficiently large makes the error smaller than C(q)^(d/q) and keeps the prefactor O_q(d+1). Taking dth roots proves the result.

The estimate is for the Haar law obtained from the synchronized Gaussian rungs at each fixed d. It does not exchange this angular limit with a finite sample over a growing number of primes.
