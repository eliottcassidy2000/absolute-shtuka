# A sharp finite-extension failure horizon for Project 04 pointwise compression

The [finite coefficient register](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b0983db4e125c897b2e1c1d6f244b938e0340d99/sources/heraclitus-project04-finite-coefficient-descent-profile-20261215.md) preserves base-field equations before scalar extension. The [norm-packing tradeoff](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d65ffb531e062d6e9805faf0c648fd572876b7d9/notes/project04-norm-packed-descent-equations-and-scalar-extension.md) can instead use fewer nonlinear tests on the base points, but a norm block may become nonfaithful after extending scalars. Here is a sharp horizon for **arbitrary homogeneous compression**, rather than just a single norm block.

Let m<r, and let m positive-degree homogeneous forms in r variables over F_q have degrees d_1,…,d_m (zero equations may be discarded). If they purport to cut out only the origin over every extension, one of the extensions of degree at most
```
d_1 ··· d_m
```
already contains a nonzero common solution. In particular D^m extension degrees suffice as a finite test of failure under a uniform degree cap D. This is testing degrees 1 through D^m, not one extension of degree D^m: a closed point of degree b contributes in extension degrees divisible by b.

## Bézout descent without assuming the base is large

Start with the integral projective space P^(r−1) over F_q. On a selected integral F_q-subvariety, skip an equation that vanishes identically there. Otherwise intersect with its hypersurface. As long as the dimension is positive, the intersection is nonempty of dimension one less. Choose an F_q-irreducible component; its degree is bounded by the old degree times d_i, by the hypersurface degree computation (subtract the Hilbert polynomial shifted by d_i). At every genuine intersection before the last of the m forms the dimension is positive since m<r. Once all forms vanish, cut further by coordinate hyperplanes not containing the chosen component. Such a coordinate hyperplane always exists because all the coordinate hyperplanes have empty common projective intersection. Each cut maintains nonemptiness while not increasing the degree. The resulting integral zero-dimensional F_q-variety is a closed point of degree at most the product, and supplies the claimed nonzero vector. A generic linear slice over a large extension is not needed.

## Sharp even for quadratic tests

For every m≥1 work over F_5 with m quadratics in m+1 variables:
```
X_1² = 2 X_0²,
X_i² = X_(i−1) X_0       (2≤i≤m).
```
At infinity the equations force all X_i=0, so every projective solution has X_0≠0. Put X_0=1; all coordinates are powers of the last one t, and t^(2^m)=2. Since 2 has multiplicative order four, each possible t has order 2^(m+2). The order of 5 modulo 2^(m+2) is exactly 2^m, by v_2(5^(2^j)−1)=j+2 and the odd multiplier case. Thus a nonzero vector exists in F_(5^b) exactly when 2^m divides b. In particular the first 2^m−1 extension degrees all pass the origin-only test, yet the next fails. This is sharp for the full profile of m quadratic equations, not just a numerical degree-cap bound.

More generally let P=product d_i, choose q with all prime factors of P dividing q−1, and require q≡1 mod 4 when P is even. Replace the first right side by g X_0^(d_1) for g a generator of F_q^*, and each later equation by X_i^(d_i)=X_(i−1) X_0^(d_i−1). The affine chart is t^P=g. Each t has order P(q−1); the elementary valuation formula for q^b−1 then gives first extension degree P. Hence the product horizon is sharp for the specified degrees over suitable finite base fields.

The finite extension test certifies failure of semantically faithful origin detection over the algebraic closure. It does not recover the original linear coefficient equations over integral rings or replace the source's universal functor. The point is that passing many comparison fields can still miss a genuine failure, even with only degree-two equations.
