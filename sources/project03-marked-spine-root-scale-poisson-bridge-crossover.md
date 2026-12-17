# The root-scale crossover for a large marked-spine load

The [fixed-depth large-total law](https://github.com/eliottcassidy2000/abstract-structures/blob/27eb91f2aa1a0e4d35644331980e6102169ad2f8/research/project03-large-total-spine-poisson-dirichlet-law.md) gives PD(0,2) proportions, and the [single extreme jump law](https://github.com/eliottcassidy2000/abstract-structures/blob/0ab2e99f2c53f181e311eca3c5449566b39b5ea5/research/project03-marked-frontier-largest-side-jump.md) places the extreme at depth of order 1/x. Here let the mark depth t_x itself shrink with x t_x→τ∈(0,∞), after taking the marked-spine scaling limit. Let λ=π² and c=2λτ. Then
```
P(S_(t_x)>x) ~ [(2c+c²)/(λ x)] exp(−λ x).
```
Conditional on this event, the relative load is a finite random partition, with spatial marks. If a=y/x is the scaled jump size and ρ=x r its scaled position, take a Poisson process on 0<a≤1, 0≤ρ≤τ, with intensity
```
4λ exp(−2λaρ) da dρ
```
and condition on total size exactly one by density disintegration. This gives the joint limiting law of the lowest-mode points. All higher modes together have vanishing relative mass. In particular the chance of exactly one positive component in the limiting partition is
```
2(1−exp(−c))/(2c+c²).
```
The conditional overshoot S−x has independent limiting Exp(λ) law.

## Lowest-mode Janossy density and its normalization

The [spine intensity](https://github.com/eliottcassidy2000/abstract-structures/blob/main/research/project03-marked-frontier-immigration-and-independent-gaussian.md) at r is 4 (1−r)^(-3) Σ_h λ_h exp(−λ_h y/(1−r)^2), λ_h=π²(2h+1)². Split h=0 from the others, writing G and W for the corresponding totals. The h=0 process has Poisson mean 2 log((1−t_x)^(-2))=O(1/x). In scaled coordinates (a,ρ), its density multiplied by exp(λxa) converges uniformly on bounded a and ρ to 4λ exp(−2λaρ); the Jacobian of the scaling is one. The position-integrated density therefore converges to H_c(a)=2(1−exp(−ca))/a, including at a=0. These tilted densities are uniformly bounded on the positive size axis for large x: the spatial integral is over ρ≤x t_x, and after tilting the exponential is at most one.

In the Poisson density for m unordered points use 1/m!, and separate the total s=Σ a_i from the remaining m−1 size coordinates (the last size is s minus their sum). The common exponential is exp(−λxs). On bounded total intervals, the integrated tilted m-point densities at s are bounded by B^m s^(m−1)/[(m−1)!m!] with fixed B, so one may sum and take limits. Changing s=1+v/x supplies exp(−λx) exp(−λv)dv/x. The tilted density normalization at s=1 is
```
Z_c(1), where Z_c(s)=Σ_(m≥1) H_c^{*m}(s)/m! = 2c+c²s (s>0).
```
Indeed the Laplace transform of δ_0+Z_c(s)ds is exp(∫ exp(−za) H_c(a) da)=(1+c/z)^2 for z>0; integrate the logarithm by differentiating in c. The truncation to a≤1 does not change the disintegration at total one. This is a finite conditional-jump law in the sense of [Pitman's Poisson–Kingman construction](https://arxiv.org/abs/math/0210396), with spatial marks retained. The m=1 contribution to Z_c(1) is H_c(1), giving the stated probability.

For a tail check independent of Janossy domination, put z_x=(1−t_x)^2. The exact first-mode survival is exp(−λy)[1−z_x²+λy(1−z_x)^2], y>0, from its mixture of zero, exponential and shape-two gamma. This supplies an exponential bound outside any bounded overshoot range and gives the same constant from x(1−z_x)→2τ.

The higher modes have E exp(ηW)=1+O(t_x) at any fixed λ<η<9λ, by integrating their Lévy densities and using Σ λ_h^(-1)<∞. In fact take η>2λ so W>x/2 is exponentially smaller than the target tail. On W≤x/2 the explicit first-mode survival ratio at threshold x−W is bounded by a constant times exp(λW). The tilted law of W concentrates at zero. Conditioning first on bounded W and then using this bound in the tail proves the same Janossy limit for G+W, and W→0 in probability under the conditional law. The factor exp(−λv) after the total-size change of variables proves both the overshoot law and independence.

## The two sides of the crossover

As c↓0, the one-component probability tends to one. As c→∞ the ranked fractions tend to PD(0,2), recovering the fixed-positive-depth endpoint as a limit of the crossover family. For the latter assertion, insert j size-biased named points into the conditional Poisson law, and write A_i=a_1+⋯+a_i, A_0=0. On the open simplex the density of the first j unconditional mass fractions is
```
[Z_c(1−A_j)/Z_c(1)] ∏_(i=1)^j [a_i H_c(a_i)/(1−A_(i−1))].
```
There may also be a boundary contribution if fewer than j other choices remain, via the atom δ_0 in the residual measure. On compact interiors the displayed densities converge to 2^j(1−A_j)/∏_(i=0)^(j−1)(1−A_i). This integrates to one (change to fractions of remaining mass); hence the boundary contributes nothing in the limit. The fraction left after j steps then has limiting mean (2/3)^j. This justifies passage to the ranked partition. None of these limits takes x large at a finite original tree depth.

The [Collatz marked endpoint budget](https://github.com/eliottcassidy2000/math/blob/03e37b81aba9a4fe70af5ce2fb12328fa9e95e42/research/collatz-first-hit-endpoint-budget-local-law.md) likewise keeps the endpoint through an exponential tilt and a convolution, rather than reading only an unmarked tail. Its proof regroups small parts around one dominant log atom in a different first-hit model. In the root-scale spine, the convolution has nontrivial finite multiplicity, so replacing it by the largest piece loses information even at leading order. This is a random-read-bank limit, not a proof of an arithmetic rotation or of Collatz descent.
