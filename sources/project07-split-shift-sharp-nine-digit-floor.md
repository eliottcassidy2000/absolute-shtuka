# Project 07: the marked split shift has a sharp nine-digit denominator floor

This sharpens [Hadamard's 11-versus-12 split calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fa4c250454cbec5922e629f9764553e46f77644d/sources/project07-split-shift-weighted-jet-denominator.md). Keep the translating point, the degree-eight part and the entire degree-seven part fixed. Allow *any integral polynomial of total degree at most six* as a perturbation; simultaneous conjugation symmetry may be imposed but is not needed for the lower bound. Then the exact possible denominator costs are **9, 10, 11, 12**.

## The single second coefficient every lower term misses

At the chosen split prime over 2, suppose rho and its conjugate rho' have valuations 0 and 1. Keep
```
G₀=(UV)^4 + rho U^3 V^4 + rho' U^4 V^3.
b=−rho/4,  b'=−rho'/4.
d=2, e=1, M=12,
theta₁=−rho,  theta₂=−rho'/2.
```
The two theta values are units. In Hadamard's weighted chart the core is
```
H₀=U^4V^4 − 4 theta₁ U^3V^4 − 4 theta₂ U^4V^3 .
G₀(U+b,V+b') = 2^(−12) H₀(4U+theta₁,2V+theta₂).
```
Look at the coefficient of V² with U-degree zero. Before the final substitution's factor 2² it is
```
[6−4·6−4·3] theta₁^4 theta₂² = −30 theta₁^4 theta₂².
```
So it has valuation 1 before that factor and valuation 3 after it. Any integral added monomial U^iV^j that can affect this coefficient has j≥2 and i+j≤6; its original weight is 2i+j≤10. Its coefficient in H therefore has valuation at least 2, and translation at unit theta cannot lower that. Thus the marked V² term **always** keeps valuation 3 in the substituted H, giving denominator ≥12−3=9. This rules out all deeper cancellations in this fixed sector, even when the constant is made arbitrarily divisible.

## All four costs occur with one symmetric knob

Use the perturbation a(U⁶+V⁶) for a∈Z. Its contribution to H is aU⁶+64aV⁶, and the constant after the marked substitution satisfies
```
H(theta₁,theta₂) ≡ −7+a (mod 8).
```
Odd fourth and sixth powers are 1 mod 8. Every nonconstant term of H(4U+theta₁,2V+theta₂) has valuation at least 3 in this family: weight 1 occurs only at V and its derivative from the core has valuation 3; weight 2 occurs only at U and V², whose unscaled coefficients have valuation at least 1. Terms of weight ≥3 need no further argument. Consequently a=0,1,3,7 gives exact denominator 12,11,10,9 respectively, the last by the protected V² term. The translating point is unchanged because the degree-seven coefficients are unchanged, and this family retains conjugation symmetry.

## Complete two-read classifier for arbitrary lower perturbations

Let c be the coefficient of U⁵V in the lower perturbation. Write C=H(theta₁,theta₂) for its actual marked constant, including the core. To tell all four costs it is enough to know **C mod 8 and c mod 2**. Indeed the only nonconstant coordinate of weight below 3 that can be nonzero modulo 8 *after substitution* is V. The U coordinate comes with factor 4 and its unscaled derivative is even (only the weight-12 term U⁶ is added at valuation zero). The V² coordinate is divisible by 8 as already proved. For V, the only added term of valuation below 2 in H that can contribute to its unscaled derivative is U⁵V, contributing 2c theta₁⁵. The core derivative is divisible by 8. Thus the substituted V coefficient is 4c theta₁⁵ mod 8, and the exact saving from 12 has value
```
min(3, v₂(C), 2+v₂(c)).
```
This hidden mixed bit is needed even if C is known to vanish modulo 8. For either parity of c, an independent U⁶ coefficient can set C to any specified residue modulo 8 (its coefficient in the constant is a unit). This remains true under conjugation-swap symmetry, since its forced V⁶ companion has weight 6, hence contributes zero mod 8, and the conjugate of U⁵V has weight 7. If the coefficient c and the U⁶ knob are independently uniform modulo 2 and 8, the costs (12,11,10,9) have exact probabilities (1/2,1/4,3/16,1/16). These frequencies describe the explicitly stated residue law, not a claim of probabilistic independence for general arithmetic families.

This is a sharp scope test for an integral chart: the first face and even the marked constant to arbitrary depth can miss the final denominator cost. One marked second coefficient isolates an unavoidable defect, in the same frame. It neither asserts existence of an absolute shtuka nor proves a global height bound.
