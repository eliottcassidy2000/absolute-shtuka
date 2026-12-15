# The powered-root denominator is already determined by one impulse sequence

[The Cramer descent](https://github.com/eliottcassidy2000/math/blob/543fed38e5244066b321714ae81f779940f37df2/research/ramanujan_project03_powered_field_denominator_descent.md) makes the grouped Project 03 packet integral over the field of the active powered roots by scaling by the old determinant again. A separate exact question is how much rational scaling is actually needed once that powered-root polynomial is known. The answer does not require the original determinant.

## The source supplies an integer sequence, not just an abstract packet

In the rational recurrence wrapper, [M24575 in the original archive](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M24575.lean) interpolates a common nonzero multiplier D, and [M50225](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M50225.lean#L59-L71) uses that same D when passing to a residue subsequence. Strip D in the mathematical argument. Write the integer subsequence as `u_j = Σ_b q_b(j)b^j` with distinct nonzero active powered roots. Let
```
P(Z) = product_b (Z−b)^(m_b),  m_b = 1+deg q_b.
```
The normalized packet is Galois-equivariant by uniqueness of the distinct-base expansion; hence the active roots and their multiplicities are stable. They are algebraic integers in the recurrence interface, so P is monic in Z[Z]. Its splitting field is the active field F. This step uses the recurrence wrapper; the abstract class lemma does not provide integrality of the unscaled sequence.

## Sharp universal scale for any given powered-root polynomial

For a fixed monic P of degree n with nonzero constant term, take the **impulse sequence** v defined by
```
sum_(j>=0) v_j Z^(−j−1) = 1/P(Z).
```
It is an integer sequence and its first n−1 entries vanish. Let C be the smallest positive rational **integer** making every ordinary polynomial coefficient in the exponential-polynomial expansion of v integral over F. Then C is also the **least uniform rational integer** that works for *all* integer sequences annihilated by P.

Indeed any such sequence has generating series R(Z)/P(Z) with R in Z[Z], deg R<n: multiply its Laurent series by the monic recurrence polynomial and all negative-power coefficients vanish. The series Z^h/P for 0≤h<n consists entirely of negative powers and is precisely the h-shift of the impulse, since v_0,…,v_(h−1) are zero. Thus every integer sequence in this recurrence space is an integer combination of those n shifts. Shifting an exponential-polynomial summand by h replaces q_b(j) by b^h q_b(j+h), which preserves ordinary coefficient integrality once it holds because b is integral. Hence the impulse suffices; it is itself one of the sequences, making the scale necessary.

### Squarefree case and valuation formula

For simple roots, partial fractions give the impulse coefficient exactly 1/P′(b). Therefore the least uniform positive rational integer is
```
C = product over rational primes p of p^a_p,
a_p = max over b and primes v above p of ceil(v(P′(b)) / e_v),
e_v = v(p) for integer-normalized v.
```
The actual class replaces 1/P′(b) by R(b)/P′(b) and may need a still smaller multiplier. In particular:
- The even subsequence of u_(k+2)=2u_k, u_0=1,u_1=0 has P=Z−2, so C=1, not the coefficient 8 produced by the safe Cramer rescaling. The constructions answer different questions: the old one provides a global height allowance; this one gives the intrinsic denominator.
- For P=(Z−1)(Z−3), the least scale is 2, whereas the discriminant is 4.
- For P=Φ_p with p odd prime, C=p: P′(b)=p b^(p−1)/(b−1), the local order of the derivative at the cyclotomic prime is p−2, and e_v=p−1. The discriminant magnitude is p^(p−2). This is a denominator calculation, not a nondegenerate Skolem class using ungrouped roots of unity.

### Repeated roots and a marked derivative lattice

For multiplicity m=m_b set S_b(Z)=P(Z)/(Z−b)^m. The coefficients of (Z−b)^(−j−1), 0≤j<m, in 1/P are the Taylor coefficients of 1/S_b(b+T) in degrees m−j−1. If these are λ_(b,j), the impulse polynomial is
```
q_b(X) = sum_(0<=j<m) λ_(b,j) b^(−j) binom(X,j).
```
This finite computation gives C even with repeated roots: take the maximum valuation deficit of these *ordinary polynomial coefficients* at each prime, then divide by the corresponding ramification index and round up. For (Z−b)^m with b a nonzero rational integer, q_b(X)=b^(−m+1) binom(X,m−1), so C=|b|^(m−1)(m−1)! exactly from its top coefficient. Both the factorial and the b factor can matter; clearing just the pairwise root differences misses them.

This is a denominator refinement and a source crosswalk, not a Lean build or a uniform improvement of the numeric Skolem height bound. The denominator price, the heights of the re-normalized coefficients, and the original field needed for the period or root-bound branch are separate obligations. The [marked Newton lattice](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) is the appropriate transfer: use the same integer shifts before deciding which denominators are intrinsic.
