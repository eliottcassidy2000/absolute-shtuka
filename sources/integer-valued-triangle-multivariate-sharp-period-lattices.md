# Multivariate triangle periods are derivative lattices at high precision

Join the [sharp cyclic digit budget](integer-valued-triangle-sharp-digit-budget-newton.md) to the [coupled lattice carry criterion](integer-valued-triangle-lattice-multi-carry-normal-form.md). For an integer-valued polynomial h in r variables of total degree <=d, the same worst-case bounds k+floor(log_p d) and k+floor(log_p(d−1)) suffice simultaneously in every coordinate for the phase and triangle respectively. More precisely for each fixed h, the entire period lattices are eventually exact inverse images under two rational gradient matrices, allowing tilted as well as coordinate charts.

Expand h in the product binomial basis. A shift by p^j along coordinate a changes coefficients by sums with factors binom(p^j,l); for a nonconstant output basis index, l<=d−1, while a constant index can have l=d. The cyclic valuation proof therefore applies verbatim. Periods along the coordinate generators give the whole rectangular lattice by composition. The univariate binomial examples embedded as h(x_1) show sharpness for every r and output precision.

## Exact tilted period lattices

Let M be the finite matrix with one column per coordinate derivative of h and one row per product-binomial coefficient; let M' omit the constant row. Allow vectors in Z_p^r by continuity of integer-valued polynomials. Define candidate lattices
```
L_k = {v: Mv ∈ p^k Z_p^rows},   L'_k = {v: M'v ∈ p^k Z_p^rows}.
```
For all sufficiently large k, these are exactly the phase and triangle input-period lattices modulo p^k, respectively.

Here is a proof that also handles rank deficiency. Put Phi(v)=h(x+v)−h(x) in the space of rational polynomials in x; for the triangle use Phi modulo constants. Let E be the Q_p-kernel of the associated derivative map M or M'. For any e in E the directional derivative is zero (or constant in the triangle case), so h(x+e)−h(x) is zero (or constant) by the polynomial Taylor identity. Thus Phi factors through Z_p^r/(E∩Z_p^r), a finite-rank free Z_p module since the sublattice is saturated. Choose an integral complement. On that complement the derivative matrix is injective over Q_p. If v has minimum coordinate valuation j in the complement, the valuation of its coefficient vector Mv is at most j+C for a fixed C (use a rational left inverse). The Taylor remainder has valuation at least 2j−B for a fixed B, after passing to the product-binomial basis. For j>B+C the exact coefficient valuation of Phi(v) therefore equals that of Mv.

No other vectors can persist as periods at large k: the polynomial map Phi has zero set exactly E. Indeed if a nonzero direction gives a constant increment, iterating that increment over integer multiples shows the polynomial on each affine line in that direction is linear with the same slope; the analogous assertion for zero increments is immediate. Compactness of the given complement outside the small ball now bounds the valuation of Phi there. The same compact argument, or the left inverse, excludes those vectors from the derivative lattices at large k. This proves equality of the entire lattices eventually, not just a coordinate bound.

The finite Smith factors of M and M' give the two eventual period indices. On the triangle period lattice the true carry is the restriction of h(v) mod p^k; for directions in the kernel of M' the increment equals the constant directional derivative exactly. In general the question whether one ambient linear correction pays every period is then the full lattice-extension problem of the coupled carry note, not a coordinatewise test in an arbitrary frame.

These are exact integral polynomial transport statements inside this model. They do not construct a general absolute shtuka.
