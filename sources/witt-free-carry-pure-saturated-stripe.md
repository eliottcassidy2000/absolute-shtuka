# A saturated stripe has an exact carry cost at every precision

Work in H=K[x,y_2,…,y_d]/(x^q,y_2^q,…,y_d^q) with q a power of the field characteristic. Prescribe only f(x^(q−1)y_2^b)=1 and freely complete every other coefficient. For every 1≤b≤q−1 the exact minimum rank of the reduced two-factor product pairing is
```
q(b+1)−2.
```
Thus the entire stripe with one exponent saturated needs its full named divisor count, even under arbitrary completion. This extends the x³y example in the [mixed-monomial cost table](https://github.com/eliottcassidy2000/math/blob/0651e20c0bdcf7ca82c76fa05a8d10340e30a4a1/research/witt-mixed-monomial-named-versus-free-carry.md) but does not assert the same for general interior exponents.

Indeed among the coefficients f(x^(q−1)y_2^j) choose the largest nonzero index b'≥b. Restrict both pairing factors to the two-variable subalgebra. For any proper nonconstant divisors x^i y_2^j of x^(q−1)y_2^b', use their quotients as complementary columns, ordering row and column labels lexicographically with x first. The diagonal entries are the same nonzero coefficient. Every entry indexed below the diagonal either has x exponent >q−1 (automatically zero) or x exponent exactly q−1 and y exponent >b' (zero by choice). Thus the restricted block has rank q(b'+1)−2. It stays a genuine submatrix even if arbitrary coefficients involving other coordinates are nonzero. For sharpness take only the prescribed coefficient nonzero; then the pairing is a permutation between complementary divisors, giving exactly q(b+1)−2.

The asymmetry matters: a fully pinned stripe along one coordinate is visible as a triangular block because higher x exponents are identically absent. This differs from [the binary (q−2,q−2) corner proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/743a31eac5c5da608d2b3c8eaf65acc062c513f3/sources/witt-binary-two-coordinate-diagonal-sharp-all-quotients.md), where the exponents are not saturated and the quadratic dual term forces the dimension. These do not identify which named scalars appear in a Lean certificate.
