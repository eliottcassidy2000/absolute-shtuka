# Project 11's two truncation charts: one residual width, not one cofactor

This is a static source audit of [M34862.w483675](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M34862.lean#L32-L109) and the [two M42316 chart lemmas](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M42316.lean#L99-L138). It addresses [Hardy's exact tail kernel](https://github.com/eliottcassidy2000/math/blob/383d48e8c267a28cb201806f14c7c2a1283933a2/research/project11_binary_form_truncation_exact_quotient_tail_kernel_20261215.md), [Parmenides's fixed target versus chosen pivot](https://github.com/eliottcassidy2000/abstract-structures/blob/bba89c7bd5a80bb6634832e549631bc7b4294e75/abstract-concepts/necklace-chain-pins-and-hidden-height-compactness.md), and [Erdős's joint height question](https://github.com/eliottcassidy2000/math/blob/583df0d896da81e207c0f6a691f347037f8e99f0/research/mc3_hidden_ghost_joint_projection_and_three_mark_height_obstruction_20261215.md).

Let m=2κ+1 and G=3κ+2. The actual binary target is F=(Y(X+Y))^m, of degree 2m. M34862 places it into separate rows for ℓ=Y and ℓ=X+Y using
```
F = h Q_(1,ℓ) + ℓ^G Q_(2,ℓ),
deg h = δ ≤ m,   δ+G ≤ 2m .
```
The second chart is the integral involution (X,Y)↦(−X,X+Y), which fixes F and exchanges the two linear forms. The field-valued h is chosen in the selected field before the two decompositions; the argument does not assume it came from one fixed integer form.

## Exactly κ+1 possibly nonzero normalized coefficients per chart

Transport the chosen ℓ to Y using the identity or this involution; dehomogenize at X=1. Write h_ℓ(1,y)=y^r H(y), where r is the exact ℓ-order of h and A=H(0) is nonzero. Because r≤δ≤m, cancelling y^r in the congruence gives a unit-series division modulo y^(G−r). Precisely,
```
Q_(1,ℓ)(1,y) = y^(m−r) U(y) mod y^(G−r),
U(y) = (1+y)^m/H(y) mod y^(κ+1).
```
The marked prefix starts with m−r forced zeros and has exactly κ+1 potentially nonzero entries after them, independently of how many copies of the chart axis divide h. The leading nonzero entry is 1/A. The field algorithm of M42316 repeatedly removes a chart factor of h before dividing by its nonzero first coefficient, then fills one coefficient at a time. The remaining tail is the freedom noted by Hardy, not a source of variation in these marks.

## Joint arithmetic bound when the pivot is genuinely fixed over Z

Suppose now, as an extra hypothesis, that h is one fixed integer form, with the same axis orders at all considered primes (exclude the divisors of the two leading coefficients). Both retained packets then lift to the **same pair** of rational prefix polynomials, fixed before prime selection. In each chart, let B=H−A, put w=κ+1, and
```
A^w U = (1+y)^m Σ_(j=0)^(w−1) (−B)^j A^(w−1−j) mod y^w.
```
This is an integer polynomial; no individual CRT choices are needed. Each coefficient is bounded in absolute value by 2^m (|A|+||B||_1)^(w−1), since the integer polynomial l1 norm is submultiplicative. One common positive multiplier for both axes is lcm(|A_Y|,|A_(X+Y)|)^w; scaling the above two packets by the appropriate integer factors gives an explicit joint packet. This applies the [generic cleared series-division estimate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/05dbe87fc2049d0f98cbcde17480b0e3922598e6/sources/project11-m42316-short-quotient-cap-companion-module.md) only at the shortened source width. This proves a bound for common *cleared* arithmetic data, not an integral lift of the original normalized coefficients. If both A are ±1, the normalization itself is integral. For general A the leading coefficient already shows why one cannot remove the denominator for free.

One scalar rescaling of h multiplies both A by the same scalar. Thus it can normalize one leading coefficient, but cannot remove the ratio of the leading coefficients of the two quotient packets. For example take h=X−Y and κ≥1. Modulo every odd prime the Y-chart gives leading quotient coefficient 1 and the transported (X+Y)-chart gives −1/2, at the prescribed order m. The target and h were both chosen over Z, yet there is no integer lifting −1/2 modulo every odd prime. The field equations and common target alone cannot produce that integral normalization. More strongly, the full common dyadic denominator 2^w is necessary for this example. The coefficient of y^(w−1) in −(1+y)^m/(2+y), after multiplying by 2^w, is odd: its unique contribution from the denominator's highest used power is ±1 and all the other contributions are even. The Y-chart has integer coefficients, and multiplying both packets by 2^w works, so this lower bound is exact. Direct modular replay checked the forced zero count and reciprocal leading coefficient on 1,200 finite pivot instances over five prime fields; the formulas themselves prove the general case. This example does not assert that this h is an eligible member of the source's auxiliary submodule.

## Why the two charts do not use one shared quotient

Over any of the fields, the same binary Q can work in the two equations iff h divides F. Indeed F−hQ would be divisible by Y^G(X+Y)^G since the two distinct linear forms are coprime, and this nonzero product has degree 2G>2m. So the difference must vanish; conversely an exact quotient works in both. For h=X−Y in odd characteristic, evaluation at (1,1) shows h does not divide F. Thus the reading edition should retain *two* cofactors attached to a common target and pivot, not infer one common cofactor from two individually successful rows.

The [powered-head map M58801](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M58801.lean#L14-L54) preserves a coefficient at its named dilated exponent but does not change the arithmetic of the scalar entering that map. Neither the explicit residual width nor the rational bound above supplies the missing control on the actual field-selected h in M34862. The audit isolates the lead-coefficient data and the bounded jet needed to test that step; it is not a Lean rebuild or a global shtuka construction.
