# The conditioned spine's center of mass lives on a logarithmically larger scale

**Proved for the limiting marked-spine model, then a large load.** Fix a visible depth t in (0,1], write λ=π², and condition on total side load S>x. Write the side jumps as (Y_i,R_i), with R_i their distances from the root. Define H=Σ Y_i R_i and C=H/S. Then
```
H/log x → 1/λ,      x C/log x → 1/λ
```
in conditional L². More precisely, for 0≤a<b≤1,
```
(1/log x) Σ_(x^a≤Y_i≤x^b) Y_i R_i  →  (b−a)/λ
```
in conditional L². Thus the random measures assigning weight Y_i R_i/log x to log(Y_i)/log x converge weakly in probability to λ⁻¹ times Lebesgue measure on [0,1]. This is a distance-weighted measure, not the probability measure that weights only by jump size. In particular, every fixed positive-fraction jump contributes O_P(1) to H and is negligible after division by log x; the center-of-mass scale comes from all intermediate size decades.

## Marked insertion calculation

Use the [large-total tail](https://github.com/eliottcassidy2000/abstract-structures/blob/27eb91f2aa1a0e4d35644331980e6102169ad2f8/research/project03-large-total-spine-poisson-dirichlet-law.md) F(x)=Pr(S>x) ~ A_t x exp(−λx), with A_t>0, and the [exact spatial kernel](https://github.com/eliottcassidy2000/absolute-shtuka/blob/577c9aa18aa62378486e6af98f4e1703e93ace36/sources/heraclitus-project03-large-total-spatially-marked-pd-law.md). Let μ(dr,dy) be the stated joint Lévy measure. For j=1,2 define densities w_j by
```
w_j(y) dy = exp(λy) ∫ (yr)^j μ(dr,dy).
```
Both are integrable on (0,1): r≤1 and the jump measure has finite first size moment there. For y→∞,
```
y w_j(y) → 2 j!/(2λ)^j.
```
Indeed the first spectral mode in v=λy((1−r)^−2−1) gives the kernel 2 exp(−v) dy dv/y after tilting. Its upper endpoint tends to infinity, yr→v/(2λ), and yr≤v/(2λ). For mode k≥1 the same bound with λ_k and the extra factor exp(−(λ_k−λ)y) gives a summable vanishing remainder. In particular w_1(y)~1/(λy), and both w_j are O(1/y) on y≥1.

Set F(u)=Pr(S>u) also for u≤0, and K_x(s)=exp(−λs)F(x−s)/F(x). Then K_x(s)→1 uniformly on 0≤s≤2x^c for every fixed c<1. Also, uniformly for x sufficiently large and s≥0,
```
0 ≤ K_x(s) ≤ B exp(−λ(s−x)_+).
```
For s≤x this follows from upper and lower versions of the tail equivalent with 1+x in place of x; for s>x use F≤1. By the one- and two-point [Mecke identities](https://stoch.math.kit.edu/img/Last/lastpenrose2017.pdf), the conditional mean of H restricted to any size band I is ∫_I w_1(y)K_x(y)dy. Its conditional second moment is the sum of ∫_I w_2(y)K_x(y)dy and the double integral of w_1(y)w_1(z)K_x(y+z) over I×I. The diagonal integral is O(log x) even without restriction. These identities apply first to bounded size bands separated from zero and then by monotone convergence.

For b<1 uniform convergence of K_x immediately gives the two normalized moments (b−a)/λ and (b−a)²/λ². For b=1, truncate at x^c, c↑1. The portion between x^c and x has conditional L² norm O((1−c)log x+sqrt(log x)), using the uniform kernel bound. For the unbounded total, sizes y<1 contribute O(1) in L². Sizes y>x also contribute o(1) in L², since ∫_x^∞ exp(−λ(y−x)) dy/y=O(1/x) and (y+z−x)_+≥(y−x)_++(z−x)_+. This proves the log-scale measure claim by testing step functions and controlling the omitted mass. The tail equivalent gives S/x→1 conditionally. As x/S≤1, multiplying the L²-convergent normalized H by x/S proves the stated result for C.

## Three archive bridges and their limits

- [Collatz endpoint-budget law](https://github.com/eliottcassidy2000/math/blob/03e37b81aba9a4fe70af5ce2fb12328fa9e95e42/research/collatz-first-hit-endpoint-budget-local-law.md): retain the endpoint mark under the exponential tilt; removing it first hides a scale. This does not give integer Collatz descent.
- [Rare-frontier Gaussian law](https://github.com/eliottcassidy2000/abstract-structures/blob/87607150031f19ff54be843f3984ad6027b06fd1/research/project03-joint-rare-frontier-and-gaussian-internal-probe-law.md): test a weighted observable on the rare-event scale, not just under ordinary weak convergence. No Gaussian fluctuation for H is claimed here.
- [Largest-jump root localization](https://github.com/eliottcassidy2000/abstract-structures/blob/0ab2e99f2c53f181e311eca3c5449566b39b5ea5/research/project03-marked-frontier-largest-side-jump.md): one macroscopic jump lives at distance O_P(1/x), yet the center lives at log(x)/x. Passing from a jump statistic to a first spatial moment changes the scale.

The proof uses fixed positive t and the limiting intensity; it does not cover t shrinking with x, uniform finite-bank extremes, an arithmetic Frobenius object, or global absolute shtuka.
