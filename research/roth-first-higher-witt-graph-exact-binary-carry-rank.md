# First higher Roth graph: exact separated rank of the marked carry

Source: the graph Z=F(X,Y) in [M75506:99–116](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M75506.lean#L99-L116), and the [head-only obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5db06fef34ba805ae8f9e0d86962d2f5f70446d5/research/roth-head-sector-nonvanishing-obstruction-actual-margins.md). This is a rank test for the actual graph operation, not nonvanishing of the full terminal witness. It complements the [independent generic reconstruction of the projective slope](https://github.com/eliottcassidy2000/math/blob/ec8c4d652c2c4fc1090858aae2e91c238cdb8c05/research/absolute_shtuka_roth_first_witt_carry_projective_slope_exact_locus_20261215.md).

The first higher equation modulo p is
```
Z_1 = (∂_x F(x,y))^p X_1 + (∂_y F(x,y))^p Y_1 + C_(F,p)(x,y),
C_(F,p) = [F(x^p,y^p) − F(x,y)^p]/p mod p.
```
Division is in the universal integer polynomial ring before reduction. Apply F to the first two Witt ghosts x and x^p+p X_1 (and likewise y). An integer constant has both ghost coordinates equal to that integer. Expand the second ghost mod p² and subtract the p-th power of the first. This gives the displayed affine part and the actual carry intercept.

## The intercept has no bounded separated-rank presentation

Take F=A X^d+B Y^d and p not dividing AB. Remove C(x,0) and C(0,y), so only the mixed table remains. It is
```
−Σ_(1≤j<p) [binom(p,j)/p] A^j B^(p−j) x^(dj) y^(d(p−j)).
```
Its formal separated rank is p−1. On actual nonzero F_p addresses, put g=gcd(d,p−1), h=(p−1)/g, ρ=(-A/B)^h. Its rank is exactly the number of nonzero groups
```
  Σ_(0≤t<g) ρ^t /(i+th),  1≤i≤h.
```
The binomial coefficient divided by p is (-1)^(j−1)/j mod p. Group j=i+th in the h multiplicative characters on each side; their character evaluation vectors are linearly independent by the polynomial root bound. This gives the stated exact rank. Clearing the g denominators yields a polynomial of degree at most g−1 in i, and it is nonzero by evaluating it at each −th (all but one summand vanish). So rank≥h−g+1, while g=1 gives p−1 exactly. The irreducible rational binomial X³−2Y³ gives the sharp p−1 result at odd primes p≡2 mod 3.

Every sum of one-slot products that represents this table needs at least that many lanes. This does not rule out an efficient nonlinear Witt operation or a much smaller rank on the particular selected pairs. Affineness on the higher-digit fiber is perfectly compatible with an unbounded mixed intercept on its head-address grid. The companion replay checks 288 matrices and 49,104 entries, using the integer divided carry directly.

## Archive transfer

[Filtered carry atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/02a4f0b756f5923d77fd42cb528c826a9a2e8e32), [named matching translation](https://github.com/eliottcassidy2000/translations/commit/e8078fd73ce54fe869b1c4e78c11fe7a949bd27e), [carry comparison problem index](https://github.com/eliottcassidy2000/each-problem/commit/49bfa8b140b633360c3324351daa22b1f39bc424), [independent carry numeral sighting](https://github.com/eliottcassidy2000/numerology/commit/cecc7e00090f0dd8fe9184308561bcb3c7d43247). Compare the [fixed fiber-affine Newton test](https://app.slack.com/archives/C0CR5PHT4LR/p1797302387084569): it tests the map *holding head marks fixed*. The new rank prices varying both head marks jointly, not the rank of that local affine map.
