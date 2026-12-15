# The first trace ideal is genuinely two-dimensional

[Box trace identity and binomial Smith profiles](../sources/project11-bezoutian-dual-jacobian-and-discriminant.md). [Equal-characteristic first deformation threshold](https://github.com/eliottcassidy2000/math/blob/aa04c8b3cf55d551d4e8703fd59cf25d06b9cd8f/research/witt-box-trace-divisibility-deformation.md). Here keep p and the formal deformation parameter T *simultaneously*, before specializing either.

## All determinantal ideals in one wild lane

Let R=Z_p[[T]], a≥2, and G=x^a+Tx. This meets the strict weight drop for the box, treating T as a coefficient as in the original source. Multiplication by J=a x^(a−1)+T sends 1 to T+a x^(a−1); on every positive power x^j with j<a it acts as (1−a)T. Thus its matrix is a direct sum of a−2 scalar slots (1−a)T and the two-corner block
```
[ T       0    ]
[ a    (1−a) T ]
```
in the named 1 and x^(a−1) basis. The complementary top pairing is unimodular, so the ordinary trace matrix has exactly the same determinantal ideals.

If p divides a, then 1−a is a unit. For 1≤k<a the k-minor ideal is T^(k−1)(a,T); at k=a it is (T^a). Indeed every term is divisible by T^k or aT^(k−1), and the diagonal minor and the off-diagonal a with k−1 remaining diagonal positions realize both. In particular, the first ideal (a,T) is nonprincipal and no single factor over R measures the local defect in every specialization. Over a DVR where a has order e and the nonzero T has order s, the full Smith list is
```
min(e,s),    s repeated a−2 times,    2s−min(e,s).
```
The determinant order remains fixed at a·s even when the distribution changes. For example a=3, T=9 in Z₃ gives (1,2,3), while reducing p to zero before doing the T-adic calculation gives (2,2,2) after T is realized as the square of a new uniformizer. The two-dimensional ideal records both cuts. In the tame case a is a unit and the analogous list is 0, a−2 copies of s+v_p(a−1), and 2s+v_p(a−1), provided neither T nor a−1 specializes to zero.

## Products and the source boundary

For independent such deformations, the Jacobian multiplication is a tensor product and the top Gram terms are units in the same frame. Thus after any DVR specialization the Smith exponents are exactly all the sums of the one-lane exponents, with multiplicity. More generally in any strict weighted box over Z_p[[T]] with wild degrees a_i, the first trace ideal is contained in ∏_i(a_i,T), since every derivative entry in row i belongs to (a_i,T). The independent deformations G_i=x_i^(a_i)+Tx_i attain equality simultaneously before either specialization: the tensor matrix realizes every product of the two corner entries. This is a universal bound on the first trace ideal and a full profile only for the displayed family.

Compare the [fixed-layout quantifier](https://github.com/eliottcassidy2000/math/blob/7b0d51e1b06e9cb8048c9d04199259c364b26f09/research/project11_preliminary_prime_scope_and_shrink_margin_20261215.md): here one fixed presentation carries both specialization costs. Picking the cheapest generator after choosing a specialization does not transport such a generator to the other cut. This is a finite deformation comparison, not a new cut admissible in Project 11's selector, an arithmetic height estimate, or an absolute shtuka.
