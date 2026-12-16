# Project 11: a binary polynomial shift can remove the arithmetic shift charge

The [rational constant shift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7b225f3a48b033c46c7b35fe5c8fa9dae9b7dbb1/sources/mordell-denominator-rational-height-shift-budget.md) reduces the height of the chosen constant. The downstream interface permits more: the shift is a homogeneous polynomial of degree a−1, not necessarily a constant times U^(a−1). A binary-coefficient polynomial avoids every bad sheet away from t=0, with **zero** contribution from those coefficients to the arithmetic height sum.

**Source comparison, not a Lean rebuild.** In [the reading edition's WeightedCurveData and weightedCurveHeightBound](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/27f503132a1e1376bd250e5b37119efe12c8e033/Edition/P/Arithmetic/N/NumberFieldCurveHeightStatementsPart2.lean#L18-L56), λ is a binary polynomial over K, with λ homogeneous of degree a−1. The height ledger charges the *sum of the heights of its coefficients*. In [NormDenominatorToPolynomialData](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/27f503132a1e1376bd250e5b37119efe12c8e033/Edition/P/ExplicitBounds/N/NormDenominatorToPolynomialData.lean#L312-L439), the actual route puts α=0, β=−1, λ=lU^(a−1). The evaluation identity and common-divisor proof work verbatim algebraically with λ(1,t) replacing l. The formal theorem currently takes the constant l, so this generalization needs to be made in Lean before claiming a revised formal proof.

## Avoid the unramified residues with binary coefficients

Use the [exact cancellation formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d9a925972a93f646447ca820f0b1b550252ce9d3/sources/heraclitus_mordell_norm_exact_ramification_shift_tariff_20261216.md). Let U_* count unramified points over nonzero actual finite branch values b. For U_*>0 take m=U_*², and for U_*=0 take m=0. Specialize the source degree a=28δ⁹. The source gives at most 2δ³ branch values and N≤δ, so m≤4δ⁸<a. Use
```
ℓ(t)=c+ε₁t+⋯+ε_m t^m,    ε_j∈{0,1},
λ(U,V)=c U^(a−1)+ Σ ε_j U^(a−1−j)V^j.
```
At any nonzero b, all m weights b^j are nonzero. For independent uniform bits ε_j and any prescribed forbidden residue r in the algebraic closure,
```
Pr[ℓ(b)=r] ≤ binom(m, floor(m/2))/2^m ≤ 1/√(m+1).
```
For the first inequality, embed the coefficients in C and choose a real linear projection nonzero on all weights. Complement the bits of weights with negative projection. The subsets giving a fixed value now form an antichain: adding any weight increases the projection strictly. The permutation-chain count bounds an antichain by the middle binomial coefficient. For the second inequality, at even m=2n the normalized central coefficient has successive ratio (2n−1)/(2n), which inductively gives at most (2n+1)^(-1/2); at odd m the normalized central coefficient equals that at the next even m. The union bound costs U_*/√(U_*²+1)<1. Therefore some one set of bits avoids *all* nonzero-branch cancellations simultaneously. No distributional claim about the curve is used.

At t=0 the binary coefficients do not help. Choose c among 0,…,u₀, where u₀≤N−2 is the number of unramified points at that branch, or use the reduced rationals of the companion result. Then the full degree 2g−2+2N is retained. If t=0 is not a branch, take c=0. Even if it is a branch, c=0 suffices for the source's strict degree target whenever its possible loss R₀≤2g−3. So in those cases the entire arithmetic shift charge is exactly zero. In general the charge is h(c), costing at most log(max(1,N−2)) for integers or ½ log(max(1,N−2))+O(1) using rationals.

## Why there is no norm denominator surcharge in this ledger

For the norm comparison use H=−F_V+λF_Z directly over K. At (1,t,s) this equals F_Z(∂s+ℓ(t)). A polynomial shift is regular at each finite point of the cover, so it preserves all negative ramified orders; at every safe unramified point it introduces no zero. A possible pole of the polynomial shift at infinity does not contribute a finite polynomial denominator. Thus the same degree proof gives the strict common-divisor field of WeightedCurveData, with nothing changed in F, a, N, α=0, or β=−1. Existing arithmetic statements quantify over coefficients in K and charge h(α)+h(β)+Σ h(λ-coefficients). The constant c may be used as a rational directly; forming b∂s+a to compare finite divisors is unnecessary. This argument does not claim that denominator primes disappear from all intermediate integral models. Rather, they are already represented by the standard height h(c) in the stated interface, not an additional L-dependent norm coefficient charge. Nor is there a claim that the huge final published bound changes after the existing absorption steps.

The structural point is to keep the data the source actually prices. A generic arithmetic line search spends coefficient height; a sufficiently long binary direction spends existing degree while the coefficient-height sum remains zero away from one exceptional chart point. This is a local improvement in the source argument, not a construction of an absolute shtuka.
