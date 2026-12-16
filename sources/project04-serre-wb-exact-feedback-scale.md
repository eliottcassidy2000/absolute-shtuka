# Project 04: isolate the genuinely p-dependent feedback in the real cutoff

The [uniform two-scale cutoff](https://github.com/eliottcassidy2000/absolute-shtuka/blob/21e938a2c410f8a0edc3a02560aea0257e9676f3/sources/project04-serre-wb-fixed-degree-uniform-two-scale-cutoff.md) bounds the feedback by a uniform remainder. Retain the exact terms independent of p except for x=log p, and remove only the terms involving the decaying factors p^(-1/4) and (p+1)^(-1). The resulting quadratic height has a cutoff whose error can be evaluated separately.

Use x=log p, A≥10³⁰, 1≤d≤(A/10³⁰)^(1/7). In the [decoded five-inequality interface](https://github.com/eliottcassidy2000/math/blob/debfed9c4da4c753bea2782ea55ecb6b39b9791e/research/absolute-shtuka-project04-exact-uniform-real-exponent.md), put
```
K₀(x) = 3600 x [1+A(1+d log 6+80d²+d² log d+(d+2d³)x)]−1,
S₀(x) = d+K₀(x),
a_J(x) = 3600·10³³ A d⁷ x exp(−x/4),
a_L(x) = 7200 A d² x/(exp(x)+1),       a=a_J+a_L.
F₀(x) = x−700 log 10−120 log S₀(x).
```
Let x₀ be the zero of F₀ above 120 log A, and x_* the exact log cutoff with feedback restored. The exact correction to S₀ is
```
(S(x)−S₀(x))/S₀(x)
 = [a(x)K₀(x)+a_J(x)x³]/[(1−a(x))S₀(x)].
```
The term a_J x³ is the original J contribution to K; this identity uses the actual denominator and does not discard 1/A terms from K₀.

Uniformly over all permitted d, as t=log A tends to infinity,
```
x_*−x₀
 = 120 / F₀'(x₀) · [a(x₀)K₀(x₀)+a_J(x₀)x₀³] / S₀(x₀) + O(a(x₀)²)
 ∼ 120 a_J(x₀).
```
In particular, with w₀(d)=1+1/(2d²) and c=432000·10^(−142)·7200^(−30), the uniform form is
```
x_*−x₀ ∼ c·A^(−29)·d^(−83)·x₀^(−59)·w₀(d)^(−30).
```
At fixed d this has A-power −29; at the maximal-degree frontier the A-power is −286/7. Both have logarithmic power −59. This is the correction after subtracting the full quadratic-height model, not the much larger difference from the leading Lambert model.

## Boundary and error control

Above 120t, S₀ is a positive quadratic with nonnegative coefficients (the constant is d−1), so S₀'/S₀≤2/x and F₀'≥1−240/x>1/2. The value at 120t is negative by the factor 10^700 and the leading quadratic height, and the function tends to positive infinity. Thus x₀ exists uniquely. On that range both a terms decrease and are exponentially small uniformly. By the exact identity, the relative correction is O(a(x₀)) for x≥x₀, since K₀/S₀≤1 and x³/S₀=O(x/(A d³)) near the root. The full boundary is still strictly monotone by the normalization in the original real proof; it follows that x_*=x₀+O(a(x₀)). Equivalently one can bracket it in [x₀,x₀+C a(x₀)] directly, where x∼t and all of those estimates hold.

The first derivative of the displayed relative correction on that bracket is O(a(x₀)): the logarithmic derivatives of a_J and a_L are bounded there, and those of K₀ and S₀ are O(1/x). Expand log(1+correction) and F₀ at x₀, obtaining the error O(a(x₀)²). The leading terms have a_L/a_J=o(1), x₀³/S₀=o(1), K₀/S₀→1 and F₀'(x₀)→1, all uniformly. Finally e^(−x₀/4)=10^(−175)S₀(x₀)^(−30) exactly, and S₀(x₀)∼7200 A d³ x₀² w₀(d) uniformly. Substitution yields the asserted closed scale and constant.

This is an audit of the real interface of the released [P.M72190](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M72190.lean). No arithmetic premise, Lean build, or definition of absolute shtuka is changed.
