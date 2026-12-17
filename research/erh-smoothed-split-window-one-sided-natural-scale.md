# A smoothed one-sided split-prime test at the natural GRH scale

The [hard-window criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8770d9eaef60b51f071ff1c7b452db6c1ac6e81a/research/erh-split-prime-critical-window-one-sided-grh-perfect-squares.md) can use a smaller correction after averaging the two endpoints together. Let L/Q be fixed Galois of degree n, fix λ>1, write a=log x, and center the split-prime reciprocal sum as r(a) with r(a)→0. Put
```
R(a)=∫₀¹ r(a+u) du,
W(a)=R(λa)−R(a).
```
Equivalently W(a) is the average of the centered reciprocal mass from exp(a+u) to exp(λa+u), with its exact density main term subtracted at each u. Then Dedekind GRH is equivalent to
```
W(log x) ≥ −C/(sqrt(x) log x)
```
at all sufficiently large perfect squares x, for some fixed C. Under GRH the absolute value obeys the same bound. The shorter correction is for this smoothed window only, not for the original hard window.

## GRH bound by one integrated explicit formula

Let θ_split(t)=Σ_(p≤t,split) log p and E(t)=θ_split(t)−t/n. The integrated prime-ideal explicit formula, under GRH, gives
```
∫₁ˣ(ψ_L(t)−t)dt = O_L(x^(3/2)).
```
Indeed the nontrivial-zero terms in the once-integrated formula are −x^(ρ+1)/(ρ(ρ+1)); the sum of their coefficients is absolutely convergent by the fixed-field zero count, and the remaining pole and trivial-zero terms are O_L(x log²x). One can obtain this version directly by Perron integration of −ζ'_L/ζ_L against x^(s+1)/(s(s+1)). The contribution of non-degree-one prime ideals and of all prime powers in ψ_L is O_L(sqrt(t)) for a fixed field, by the elementary rational-prime Chebyshev bound (the remaining integer norm exponents ≥3 contribute O_L(t^(1/3) log t)). Thus P(x)=∫₁ˣE(t)dt=O_L(x^(3/2)).

With w(t)=1/(t log t), partial summation and the Mertens constant give
```
r(log x)=w(x) E(x)+∫_x^∞ E(t) w′(t)dt.
```
Integrate the second term by parts using P; both its boundary term and its integral are O_L(x^(-1/2)/log x). The log-coordinate average of the first term is ∫_x^(ex) E(t) w(t) dt/t; integration by parts with the same P gives the same bound. This proves |R(log x)|=O_L(x^(-1/2)/log x) and hence the claim for W.

## Converse and the mesh

The ordinary fixed-field prime ideal theorem with its classical fixed-field remainder gives r(a)=O_L(1/a), equivalently the hard-window uniform endpoint estimate used in the [preceding criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8770d9eaef60b51f071ff1c7b452db6c1ac6e81a/research/erh-split-prime-critical-window-one-sided-grh-perfect-squares.md). Hence R′(a)=r(a+1)−r(a)=O_L(1/a) almost everywhere, and likewise W′(a)=O_L,λ(1/a). Rounding x to a neighboring square moves a by O(x^(-1/2)); it costs only the stated correction, without a short-interval sieve. The resulting real-endpoint lower bound telescopes to R(a)≤C′e^(−a/2)/a.

For a tail Laplace transform, replacing r(a) by ∫₀¹r(a+u)du multiplies the transform by (e^z−1)/z, up to an entire cutoff term. That multiplier is nonzero for Re z<0, is positive on the real axis there, and is 1 at zero. Thus the Euler-product logarithm from the preceding criterion still has its off-line zero singularities. At a real zero giving an abscissa in (−1/2,0), the smoothed transform still diverges to **positive** infinity from the right: the logarithm diverges negatively, the factor 1/z is negative, and the averaging multiplier is positive. Apply the same Landau argument to the eventually nonnegative function C′e^(−a/2)/a−R(a). A real abscissa at such a zero would force its Laplace transform to diverge negatively, impossible; elsewhere in that interval the transform continues locally. A zero off the line would force an abscissa in that interval or at zero, and zero is regular as in the hard-window proof. This gives GRH by the functional equation.

The useful archive distinction is [same-mark comparison and boundary data](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md): the endpoint displacement, damping of high ordinates, and sign of a putative real singularity must be checked in the same filter. No conjecture is proved here.
