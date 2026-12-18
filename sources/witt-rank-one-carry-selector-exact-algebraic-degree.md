# Exact algebraic degree of choosing a rank-one Witt carry

The [linear-choice obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4e8c8a3ffa25d111e0eee8b5629374e31b8ec8bc/sources/hardy-witt-maximal-arity-carry-frobenius-span.md) rules out a linear selector at every binary precision, even though each individual mark admits a rank-one lift. For the all-factor carry one can price the nonlinear choice exactly. Over an infinite perfect field, even a *rational* selector is impossible.

Fix n≥2 named coordinates, m=p^r with r≥1, and the m-leg positive-degree carry of a lift with new values c=(c_1,…,c_n). Require rank one at every nonzero c and rank zero at c=0. Rank one is always possible pointwise over a perfect field by the [one-line lift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fed3bd4c17827cc0f039b11ab285b5e033e6b011/sources/witt-mixed-all-factor-carry-purely-inseparable-rank.md). The old correction is allowed to vary with c.

## The mixed coefficients are forced

Restrict every leg to linear probes y_1,…,y_n. The resulting symmetric m-linear tensor still has rank one because its diagonal is not zero. The factors of a nonzero symmetric rank-one tensor are all proportional (compare their one-dimensional flattening images). Write it as a w^(⊗m). Since K is perfect, absorb the nonzero scalar a by taking its mth root. The diagonal now forces w_i=c_i^(1/m), with unique roots. Thus for **every** multidegree e with total m the coefficient of a rank-one selector is forced to be
```
f_c(y^e) = product_i (c_i^(1/m))^e_i.
```
Every mixed such e is in the old box. The line lift uses these values, sets all other old corrections to zero, and attains rank one for the entire component, not just its restriction.

## Sharp polynomial cost over a finite field

For c∈F_p^n the roots in the formula above are just c_i. The unique polynomial representation of a function on the field grid uses exponents from 0 to p−1 in every variable, by univariate interpolation in each coordinate. A positive exponent e_i reduces to 1+((e_i−1) mod (p−1)). The least possible maximum total degree among all component functions for the old correction is exactly
```
min(m, (n−1)(p−1)+1).
```
Indeed the reduced total is at most m, at most n(p−1), and congruent to m≡1 mod (p−1). If m≤n(p−1), distribute m among indices with exponents at most p−1 (there must be at least two nonzero indices). Otherwise start with n−1 exponents p−1 and the last exponent 1, and add the requisite multiple of p−1 to the last. In both cases this is a mixed old-box monomial whose forced coefficient has the displayed degree. The line lift attains the bound on all other coefficients. In particular the sharp Boolean degree is min(n,2^r), not just “greater than one.”

Over F_Q with Q=p^a choose s=p^b with b≡−r mod a and 0≤b<a. The same argument gives an exact formula: maximize over the mixed e of total m the sum of 1+((s e_i−1) mod (Q−1)) on its positive entries. For example over F_16 with r=1,p=2, the mixed coefficient c_1^8 c_2^8 is forced, so degree 16 is necessary and sufficient, although m=2. This counts ordinary polynomial degree of a selector, not the rank of each selected tensor.

## Rational impossibility over an infinite perfect field

If some rational functions of the c_i gave a rank-one selector on a nonempty Zariski-open subset, its coefficient at e=(m−1,1,0,…,0) would have to be a rational function R with
```
R^m = c_1^(m−1)c_2
```
as an identity: the formula holds pointwise on a dense set over the infinite field. But the valuation at the prime divisor c_2=0 is one on the right and a multiple of m on the left. Thus there is no rational choice on any dense open subset. The pointwise rank-one lift uses inverse Frobenius as a function on K-points, not a rational map. This does not prohibit a comparison retaining the full carry, or determine the actual Lean witness.
