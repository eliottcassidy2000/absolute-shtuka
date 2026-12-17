# Every optimal replicated scalar design is exactly saturated

The [extra-site theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9d9a27f11e9cac1ed789fba315c505b5535065c6/research/artin-replicated-gaussian-extra-sites-no-third-order-gain.md) shows that splitting frequency clusters cannot improve the B⁻³ quota coefficient. There is an exact, non-asymptotic statement: **for every B≥n, every optimal B-read design for the leading coefficient has exactly n positive sites, including 1.** This holds for every p>0 in the limiting polynomial experiment with regressors f(x)=x^(p/2)(1,x,...,x^(n−1)), and arbitrary independent equal-variance errors. It concerns the exact scalar design, after the high-frequency limit, not the pinned Artin arithmetic grid.

## The differentiated dual certificate limits the site count

Let M=Σ f(x_j) f(x_j)^T be the information matrix, let e select the last coefficient, and put v=M^(-1)e. A finite optimum exists on [0,1]^B: the extended loss is the lower semicontinuous supremum over w of 2e^Tw−w^TMw. A design with fewer than n distinct positive sites cannot estimate the leading coefficient, since a monic polynomial of degree n−1 can vanish at all those sites. Thus it has infinite extended loss, while any n-site full-rank design has finite loss.

No observation can have v^T f(x_j)=0 at an optimum. To see this, remove that read and write M'=M−f(x_j)f(x_j)^T. Then M'v=e still holds; consequently e lies in the range of M'. By the same monic-polynomial argument M' must be full rank. Removing the read has not changed the variance e^Tv. Add a read at some y with v^Tf(y)≠0, and the rank-one inverse identity decreases the variance strictly. This also rules out x_j=0.

Let P(x)=Σ_(i=0)^(n−1) v_i x^i. Its leading coefficient is v_(n−1)=e^Tv>0. Differentiating the variance with respect to *one physical read* at any interior site gives
```
∂_(x_j) [e^T M^(-1)e] = −d/dx [x^p P(x)^2] at x=x_j.
```
Indeed ∂M=f'f^T+ff'^T, and the inverse derivative supplies the displayed sign. The interior derivative vanishes at an optimizer. Since we have excluded P(x_j)=0, every distinct interior site is a root of the polynomial pP+2xP', of degree exactly n−1. There are at most n−1 of them. With the possible endpoint 1 this gives at most n positive sites. Full estimability forces equality throughout and makes 1 obligatory. No separation assumption, integer relaxations or asymptotics are used.

## What remains finite: quotas, not extra positions

For each count vector k_i≥1 with sum B, the saturated variance is Σ_i w_i²/k_i with the signed interpolation weights from the [replicated design](https://github.com/eliottcassidy2000/absolute-shtuka/blob/494a0ccbb5ee1f323aeb8c04ade38c12466d3366/research/artin-replicated-gaussian-frequency-design-and-tick-law.md). For that quota the ordered sites with x_n=1 have a unique optimum: each form w_i²/k_i is log-convex on the ordered chamber, their sum is strictly convex (the negative logarithm in each own coordinate supplies all free directions), and zero or collisions have infinite cost. The full problem is therefore the minimum over integer quotas of these unique continuous optima. In particular the nearest-lattice B⁻³ law from the earlier work is the exact unrestricted asymptotic, and no extra sites can retune any higher-order term either.

For **two sites**, there are at most two adjacent integer quotas to test, for every B≥2. Write k for the quota at the lower site x, leaving B−k at 1. For a fixed k the unique x∈(0,1) solves
```
2 k/(B−k) · x^(p+1) + (p+2)x − p = 0 .
```
The value being minimized is (x^(−p)/k+1/(B−k))/(1−x)². It is jointly convex in (x,k) on 0<x<1 and 0<k<B: each summand has a convex logarithm. Hence its infimum over x is a convex profile of k. The unique real quota minimum is B times the Chebyshev proportional allocation from the earlier continuous solution. Therefore the integer minimum is among its floor and ceiling, restricted to 1≤k≤B−1. For sine these are the neighbors of 2B/3, and for cosine the neighbors of B/sqrt(2). At a tested quota the displayed monotone equation sets the exact site; rounding the site first is not required.

Three archive transfers: [boundary versus shape in the optimal bin mesh](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4201f4dbec5ef2392d8268cae82c1bce92607d24/research/artin-adaptive-bin-envelope-third-order-optimal-mesh.md), [the sharp quota correction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/494a0ccbb5ee1f323aeb8c04ade38c12466d3366/research/artin-replicated-gaussian-frequency-design-and-tick-law.md), and the [same-address observable](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) (A09). The decisive close is a marked no-waste test: discarding a zero-response observation cannot destroy the target's estimability, and then one low-degree derivative polynomial controls every non-endpoint site.