# A minimal many-way pullback defect in a binary matrix

[Heraclitus's Lean crosswalk](https://github.com/eliottcassidy2000/absolute-shtuka/blob/18d65a0e933f45d0b58beb355f20d1e77306f599/sources/heraclitus-project-zeros-split-pullback-denominator-budget.md) tracks the integral compatibility identity that makes pullback commute with reduction. Here is a family showing why an arbitrarily large proper-subfamily test cannot replace that identity, even in a binary matrix. It is a lattice model, not a new assertion about the pinned Lean theorem.

For n>=3 impose the n linear conditions on Z^n that every *punctured* row sum is zero:
```
sum_(j != i) x_j = 0,   i=1,...,n.
```
The matrix is J−I. Every **proper** subfamily is split surjective over Z: extend that subfamily to n−1 rows by omitting one row i, and omit a column j distinct from i. The resulting maximal minor is ±1. One way to see this is det(J−I)=(-1)^(n−1)(n−1), and its inverse is −I+J/(n−1), whose off-diagonal cofactors after multiplication by the determinant are ±1. A right inverse for the n−1 rows gives one for the chosen smaller subset by projecting onto it. Hence for all proper subfamilies the integral kernel reduces onto the kernel modulo every modulus.

The full system has integral kernel zero. Over any ring, subtracting two equations gives x_i=x_j. The modular kernel therefore consists of constant rows x_i=t with (n−1)t=0. The Smith factors are 1 repeated n−1 times and n−1 once. At p^k the number of spurious lifts is exactly p^min(k,v_p(n−1)); all are on the one named constant line. Taking n=p^e+1 realizes every one-prime exponent e with 0/1 entries and no proper-subfamily warning.

If arity and denominator must be set independently, take n−1 coordinate rows and the final row (1,...,1,D), with D>=2. Again every proper system has a unit maximal minor (use the omitted coordinate for the last row), while the full defect is the cyclic group of order D. Thus no test of bounded width can certify integral pullback compatibility even when the obstruction has only one generator.

The binary example is literally the sum of the two strict triangular staircase matrices, i.e. the two directions of all off-diagonal pairs. It is not a tournament adjacency matrix by itself. The complementary bridge is the [split-order Hamming-star construction](https://github.com/eliottcassidy2000/math/blob/1cc2a2cf7c508ae80404b1f845d271969d8e52c1/research/split-frobenius-hamming-stars-unbounded-compatibility-obstructions.md): there proper subfamilies pass a choice-of-lifts test, whereas here they pass the stronger linear splitting test. These are different finite models for failure of gluing, not arithmetic shtuka descent.
