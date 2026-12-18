# The normalized split Witt product has a cross-ratio height bound

The [height-free upper bound](https://github.com/eliottcassidy2000/math/blob/83e8d0d23d3a3e9aeafce7fd9994f8dafe110a14/research/frobenius-witt-graphic-forest-factor-uniform-euler-upper.md) can be strengthened to decay in a projective height. For g=3d/2>=6 labelled distinct rational nodes, let H be the maximum multiplicative height of any ordered cross-ratio, and let U be the normalized residual product. Put delta=(g-3)/(3(g-1)), the minimum positive clade charge. For every epsilon>0 with epsilon<delta,
```
U <= C_(d,epsilon) H^(-delta+epsilon).
```
Conversely the [homogeneous lower bound](https://github.com/eliottcassidy2000/math/blob/68df836df221a83329564c1792b2587a55949e40/research/frobenius-witt-residual-euler-product-homogeneous-height-bound.md) gives U >= c_(d,epsilon) H^(-g(g-3)(beta+epsilon)). In particular only finitely many labelled rational configurations modulo PGL2(Q) have residual product at least any fixed positive number.

## Local charged depth controls rational cross-ratios

Work at each p in an integral affine chart (a uniform rational rescaling suffices locally). Let L_p be the sum of the depths of all clades with sizes between 2 and g-2. Write a cross-ratio as [ab][cd]/([ac][bd]) in homogeneous brackets. For one clade, its valuation contribution per unit depth is the difference between the number of its fully included pairs in the two matchings (ab,cd) and (ac,bd). If the clade contains zero, one, three, or four of the named points, the difference is zero. If it contains exactly two, the difference is 0 or ±1. In particular clades of sizes g, g-1 and 1 cost nothing. Thus the absolute valuation of each cross-ratio is at most L_p. Globally, writing a rational fraction in lowest terms, both the numerator and denominator are at most prod_p p^L_p, giving H<=prod_p p^L_p.

By the forest estimate, U_p <= C_d prod_C(1+l_C) p^(-delta L_p), with the product restricted to charged clades; the displayed delta is minimal because h(g-h) is concave and both endpoints of [2,g-2] give the same charge. At large enough primes the elementary (1+l)<=2^l absorbs the polynomial and C_d within p^(epsilon L_p) whenever L_p>=1. If L_p=0 the large-prime local ratio equals one by projective separation. At the finitely many small primes the exponential p^(-epsilon L_p) absorbs the polynomial uniformly at all depths, leaving one finite constant per prime. Multiply to prove the upper bound.

For the lower bound, normalize three named points to infinity, zero and one. The remaining g-3 coordinates are cross-ratios, so their primitive pairs have heights <=H. The homogeneous bracket product is at most C_d H^[2 binom(g-3,2)+3(g-3)] = C_d H^[ (g-1)(g-3) ], since each bracket internal to the last g-3 costs at most 2H² and each bracket to a fixed point at most 2H. The quoted homogeneous lower bound in particular implies the weaker displayed bound. Bounded rational height leaves only finitely many rational numbers per remaining slot, proving the finiteness statement.

This is a height comparison for the normalized split invariant and only for its projective moduli, not an absolute-shtuka height inequality.
