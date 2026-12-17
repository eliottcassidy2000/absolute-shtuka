# Project 13 product bounds and an exact opposed-Taylor cancellation

## Source ledger

The upstream reading-edition main is still [b6040c98](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/b6040c98eccabf26088d5d03974e504d9521325a). On the next independent dependency of the same estimate bundle, original [M29457:213–261](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M29457.lean#L213-L261) `w946434` is [weighted_polynomial_bound_mul2](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/b6040c98eccabf26088d5d03974e504d9521325a/Edition/P/NumberFields/W/WeightedPolynomialCoefficientBounds.lean#L219-L268). It charges exp(kr) for the coefficient product of two input boxes with uniform degree caps k and k'. Its proof bounds the whole convolution antidiagonal by the support size of the first input. The product lemma and Taylor lemma are separate components of the same [w327221 bundle](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M29457.lean#L324-L329). Source inspection, not a new Lean build. The [previous Taylor trace](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d80c230310d9674c79a95c0796f1b244a4f26430/sources/heraclitus-project13-weighted-taylor-sharp-jet-rows.md) now explicitly distinguishes its inclusive order parameter from original w521189, which uses the strict inequality degree < m.

## Exact multiplication and common-shift rows

For input cap vectors k_i,k'_i and weighted coefficient bounds B,B', the weighted coefficient of product at ν has bound BB' times
```
∏_i max(0, min(k_i,ν_i) − max(0,ν_i−k'_i) + 1).
```
This is the intersection size of both box conditions on the named antidiagonal. The exact uniform constant is ∏(min(k_i,k'_i)+1). Both are sharp at unit weight over the integers with full positive boxes, so a zero-degree second factor introduces no penalty at all.

If both inputs are translated by the same vector with coordinate house at most the radius, their common-shift product has exact uniform bound on the weighted coefficient at multi-index ν equal to BB' times a product of one-dimensional factors
```
Σ_(0≤a≤k,0≤b≤k') binom(a+b,ν)
 = binom(k+k'+2,ν+2) − binom(k+1,ν+2) − binom(k'+1,ν+2).
```
Expand the product first and use the house bound termwise, then use two hockey-stick sums. Full positive boxes at weight one, shift one, attain all rows simultaneously. This keeps both input cutoff marks before contracting.

## Opposite shifts: a sharp signed contraction, not a product of cost bounds

Take one variable, unit weight, equal caps n−1, and integer input coefficients |P_a|,|Q_b|≤1. The exact maximum of the absolute coefficient of X in `P(X+1) Q(X−1)` is
```
n floor(n²/4).
```
After absorbing the column sign (−1)^b, the bilinear matrix is a−b. Its extrema on the coefficient boxes occur on signs. For a sign vector x let A=Σ x_i, D=Σ(i−(n−1)/2)x_i. Given |A|=u, the extreme |D| is (n²−u²)/4, by putting all positive signs on one end. For the other vector use |A'|=v. Independent sign changes and reflection let the two contributions add, giving the maximum at fixed u,v as (u+v)(n²−uv)/4. If u+v≤n, this is at most n³/4. If u+v≥n, use uv≥n(u+v−n) to get the sharper upper bound n[n²−(u+v−n)²]/4. For odd n, u,v are odd and their sum is even, so the two regimes actually give upper bound n(n²−1)/4. Taking u=n and v=0 when n is even, or v=1 when odd, attains the claim. Independent exhaustive sign optimization checked all n≤14.

Keeping only the positive Taylor row bounds and applying the triangle inequality would give n²(n−1), asymptotically four times the true constant. This is an exact boundary case where even *sharp separate* absolute estimates do not give the sharp composition cost. The signs of the shared coefficient index matter. It is an arithmetic tensor comparison, not an identification of the sign with geometric Frobenius transport or a proof of global shtuka descent.
