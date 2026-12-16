# Project 03 count-six Skolem branch: use the conjugate place in the height budget

[Reading-edition #999](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/pull/999) follows the five computable parameters of the count-six normal form but leaves the inequalities producing them to the archive. The normalized dominant phase in that branch rules out a real embedding. Counting its complex-conjugate embedding in the norm gives a strictly stronger computable parameter package for the **same** downstream theorem.

Let M=algebraicDataBound(k,H)+1, D=k!, e=ceil(D/2), v=e−1. The sharper package in order (a,b,c,g,κ) is
```
a=M^e,   b=c=2M^e,   g=5^v M^(2e),   κ=3^v M^e.
```
The archive uses M^(D+1), 2M^(D+1) twice, (5M)^(2(D+1)), and (3M)^(D+1). All new formulas are natural-valued and computable; no cast of a real-valued numerical search bound is required. In the nonvacuous branch D≥2 and is even, so e=D/2 exactly. Outside it the same natural formulas can remain defined.

## Original/reading-edition call ledger

Original pinned [M51448, w752710 and w967092](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M51448.lean#L99-L183): use a common number field K of degree d≤D and embedding σ, with the named roots, D₀≠0 and coefficient numerators algebraic integral and house ≤M. Coefficients read σ(numerator)/σ(D₀). (D₀ is the archive's denominator called D, distinct from our integer D=k!.) The house-and-integrality data are the two parts of w091271. The existing generic ratio helper calls [w479892](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M05402.lean#L35-L44), which spends the full field degree without counting the structure of the distinguished embedding.

The load-bearing branch theorem is [M70155, w853229](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M70155.lean#L117-L136): the normalized phase l=β_j/ρ has norm one and no positive power equal to one. Since l=σ(t/p) from the same field, a real image would make l=±1, impossible. Thus σ and complex-conjugation composed with σ are distinct embeddings. This is a condition supplied by the actual named branch, not by supposing the field is Galois or that all dominant phases are nonreal.

Reading revision [047631f8](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/047631f8f9d7279aa479579e60ac30e918137ed5): [CriticalClassParameterBounds](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/047631f8f9d7279aa479579e60ac30e918137ed5/Edition/P/Roth/C/CriticalClassParameterBounds.lean#L104-L339). The final computational wrapper is [original w634150](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M51448.lean#L308-L334). The natural operation e=(D+1) div 2 and truncated e−1 are computable just as the existing sums, powers and products are.

## Norm gain and all five plugs

For a nonzero algebraic integer x with house ≤X, X≥1, the absolute field norm is a positive integer. At the two distinct embeddings σ and conjugate-σ its contribution is |σx|²; at the others the factors are ≤X. Therefore |σx|≥X^(−(d−2)/2)≥X^(−v). If x,y are integral of houses at most X,Y and nonzero, then also
```
X^(−v)/Y ≤ |σ(x)/σ(y)| ≤ X Y^v.
```
Use nonzero numerators only where the corresponding target is not zero. A zero numerator never obstructs the upper bound.

* For a coefficient with nonzero numerator, X=Y=M gives M^(−e)≤|coefficient|≤M^e. The normal form has A=2|[z]Q_j|, and the other two coefficients are real/imaginary parts of 2c₀, with |c₀|=|Q_j(0)| because |z|=1. Thus a=M^e and b=c=2M^e satisfy every requirement (with the definition's harmless a+1).
* In [M51448 lines 208–261](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M51448.lean#L208-L261) the numerator for l^q−1 is t^q−p^q and its denominator is p^q; houses are ≤2M^q and M^q. The lower bound is 2^(−v)M^(−eq)≥(3^v M^e)^(−q) for q≥1. The numerator for l^m−z has house ≤3M^(m+1), denominator ≤M^(m+1). At nonzero difference this gives 3^(−v)M^(−e(m+1))≥(3^v M^e)^(−(m+1)). One κ works for both; the constant 3 need not be raised to a power growing with m before taking norms.
* The negative g₀ branch uses the ratio at [M51448 lines 262–306](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M51448.lean#L262-L306): numerator a sum of one product and four signed products, hence house ≤5M², denominator D₀a₁ of house ≤M². This yields −g₀≥5^(−v)M^(−2e), giving g. The branch g₀=0 with 7A≤|B| is unchanged.

These inequalities prove the exact parameter predicate [M38139 lines 10–24](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M38139.lean#L10-L24) without replacing its representation witnesses. [M38139 lines 59–98](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M38139.lean#L59-L98) accepts any computable package satisfying that predicate. Its explicit analytic arm [w034952](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M43685.lean#L9-L10) is monotone in each positive input; plugging in gives a smaller certified bound for that arm with the other inputs unchanged. The overall maximum may still be controlled by the different stable arm. As a scale example, for k=6 the main house exponent drops from 721 to 360 and the g exponent of M from 1442 to 720.

Scope: exact paper inequalities checked against the pinned declarations. No fresh Lean compilation, no new Skolem decision theorem, and no construction of absolute shtuka or global gluing. The extracted principle is narrower: the local phase can certify which archimedean norm factors must be counted together, and that named place is needed to save the factor of two.
