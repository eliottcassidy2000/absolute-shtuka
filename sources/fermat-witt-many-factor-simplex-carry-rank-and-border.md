# The many-factor Witt carry is a simplex: exact rank, border rank and all cut ranks

2026-12-18. Follow-up to [Heraclitus's two-factor precision obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/585e57c6be2006213c30032574eabcb60a2293ea/sources/heraclitus-witt-higher-precision-exact-tensor-carry.md). The universal addition substitution and coefficient operators are anchored at [M36453:69–78](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M36453.lean#L69-L78), with composition shift [M62172:94–104](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M62172.lean#L94-L104). This is a finite operator-model theorem, not a construction of the unpublished absolute shtuka or a claim that the original Lean uses these tensor ranks.

## Theorem (all arities, one marked coordinate)

Let K be an infinite field of characteristic p, m=p^r with r>=1, v a probe coordinate. Let f=D_(m e_v)+g where g belongs to the old box-dual A_r. Apply the iterated coproduct for k independent polynomial factors, k>=2, and project each leg to pure-v dual coefficients of strictly positive degree (so each factor must contribute something). Set d=m-k+1. If 2<=k<=m, the resulting tensor has

* ordinary tensor rank R=(k-1)(d-1)+1=(k-1)(m-k)+1;
* geometric border rank d;
* flattening rank d for **every** nonempty proper bipartition of the k legs.

For k>m this projection is zero. The minimum of the unprojected all-positive-leg rank over old corrections is exactly R; the pure lift attains it. Here “all-positive” means deleting the degree-zero coordinate in every box-dual leg. The result is independent of Witt-coordinate composition relations: the coproduct of coefficient operators is dual to ordinary multiplication of probe monomials. Pure-coordinate projection is crucial for the universal equality for arbitrary g.

### Proof

For k positive degrees i_1,...,i_k the coefficient is f(y_v^(sum i_j)). It is 1 at sum=m and zero above m. Therefore the effective degrees are 1,...,d. Shift indices by one in each leg. The resulting tensor is
T_c(j_1,...,j_k)=c_(sum j_i), 0<=j_i<d,
where c_(d-1)=1 and c_s=0 for s>=d. The old correction sets the lower c_s arbitrarily. The pure lift is T with c_s=delta_(s,d-1), the simplex shell.

All correction tensors are linearly equivalent to T: in the first input slot of the associated multilinear form, multiply the input polynomial by the unit U(z)=sum_(h=0)^(d-1) c_(d-1-h) z^h modulo z^d. Extracting coefficient d-1 of the product then gives T_c. The unit has constant coefficient 1. This change of basis is unipotent, over the ground field and even over an arbitrary coefficient ring with normalized c_(d-1)=1.

**Upper bound.** Interpolate the ordinary product of the first k-1 input polynomials (each degree <=d-1) from L=(k-1)(d-1)+1 distinct scalar evaluations. Each evaluation is already a product of k-1 linear forms. Combining its Lagrange polynomial with the final input and taking the target coefficient adds one more linear form. Exactly L simple tensors suffice. This is ordinary rank; it does not require symmetric powers or division by k!.

**Lower bound.** For k=2 the matrix is anti-triangular with unit anti-diagonal and rank d. Induct on arity. Suppose T has a decomposition with R simple tensors. Its d first-leg slices S_i at index i are linearly independent: S_i is the shell with sum of remaining indices d-1-i. Thus the first-leg vectors span K^d. Choose d-1 of them forming a basis modulo the span of e_0. Contract with a linear functional taking e_0 to 1 and killing those d-1 vectors. At most R-(d-1) terms survive. The contraction is S_0+sum_(i>0) alpha_i S_i, another normalized correction tensor of order k-1, equivalent to the pure shell by the unit argument. Its rank by induction is (k-2)(d-1)+1. Hence R>=(k-1)(d-1)+1. The proof works over every field for the lower bound; the evaluation upper bound needs at least L distinct scalars (or an extension).

**Every cut.** On each side of a cut, group rows/columns by sum of indices. Only the sums 0,...,d-1 matter; larger sums give zero. The cut matrix factors through the same d-by-d anti-triangular matrix, and contains a copy by fixing all but one index on either side to zero. Thus its rank is exactly d.

**Border rank.** Choose d distinct scalars a_j and weights w_j with sum_j w_j a_j^s=delta_(s,d-1) for 0<=s<d (Vandermonde). Put v(t)=(1,t,...,t^(d-1)). Then
epsilon^(-(d-1)) sum_j w_j v(epsilon a_j)^(tensor k)
is polynomial in epsilon after cancellation, specializing at zero to T. Every nonzero epsilon has rank <=d. The cut lower bound gives equality for geometric border rank. This is not an exact d-term decomposition; the individual rational coefficients may have poles at zero.

## What the higher-dimensional simplex adds

The pure carry has binomial(m-1,k-1) positive compositions on its support: cut k-1 bars into m-1 slots. All flattenings see only the sum register of size d, not the number of ways to decompose the k-way interaction into independent responses. The maximum exact rank over k is floor((m-1)^2/4)+1, attained at the integer(s) nearest (m+1)/2.

| m | two-factor rank | maximum rank | maximizing k |
|---:|---:|---:|---|
| 8 | 7 | 13 | 4,5 |
| 16 | 15 | 57 | 8,9 |
| 27 | 26 | 170 | 14 |
| 32 | 31 | 241 | 16,17 |
| 128 | 127 | 4033 | 64,65 |

For m=128 and k=65 all flattenings and border rank equal 64, but exact rank is 4033. At m=4 the three-factor carry is the binary W tensor, rank 3 versus border rank 2; at m=5, k=3 the rank is 5 versus border rank 3 (m=5 is a different prime). These 3,5 thresholds are literal simplex arithmetic, not Moore graph claims.

A binary contraction tree still computes the functional with d-state truncated-polynomial messages. Thus a pair-of-pants style local gluing can preserve the exact common sum without paying global CP rank at each node. Conversely, merely listing all pair-cut ranks or giving a border degeneration does not provide an exact global rank-d separable certificate. This distinction is useful when assessing an arithmetic tensor geometry comparison: a family with a small formal limit can have a much larger exact multilinear response; the pole in the interpolation degeneration must be paid by a height or precision estimate. No two-error arithmetic tensor theorem is inferred here.

## Three archive translations (different mechanisms)

1. [Marked tournament upper-half tensor](https://github.com/eliottcassidy2000/math/commit/4ccf6bedd07d8657238a94e1825db3be44105cca): the strict upper-half multiplication tensor has exact *and* border rank four in the 4-square chart; a unit commutator detects it. Our simplex tensor instead has a genuine rank/border gap. Separate the matched-chain labels from the additive sum label rather than equating the tensors.
2. [Toothpick hypercube substrate, T1545/HYP-7025](https://github.com/eliottcassidy2000/math/commit/a43f08f2a48e59a4128fb82beec4d404473675b3): planar toothpick growth cannot match all tournament classes; the archive moves the process to the marked tiling hypercube. Likewise a single Pascal edge or single matrix flattening of the higher carry loses the interior simplex. This is a structural analogy, not a toothpick count identity.
3. [Marked K4 pair-of-pants](https://github.com/eliottcassidy2000/math/commit/812ba29cd0171c527da6653d0a38236765a830ca): deleting 14 leaves a theta spine, with two leg cycles and a separate closing bit. The useful operation is retaining the shared middle register while gluing. For Witt carries the entire d-state coefficient vector is sufficient on the internal cuff of a binary tree; the k-way CP rank is not a cuff dimension.

Numerology: the binary next-digit m=128 two-leg rank is 127. The independent historical THM-066 [March 7](https://github.com/eliottcassidy2000/math/commit/edca4bf377a4250606ad9160f31916f787fea9ba) has a forward-edge polynomial coefficient c_1^(f,d)=2^(f+1)-d-2 vanishing at order 127 when f=6,d=126. In one mechanism 127 counts independent responses, in the other it is a tournament order with a missing coefficient. No equivalence is claimed.

## Exact finite replay

Independent finite calculation over F_101 for every d=1..6 and k=2..6 checked 82,179 tensor entries for interpolation of the pure shell and the same number for a nonconstant lower correction c_s=3s+7 (s<d-1), c_(d-1)=1. There were 1,688 additional coefficient-level checks of the degeneration's low-degree cancellation. Reproduce with the following Python-like pseudocode (all arithmetic mod 101):

    for d in 1..6:
      for k in 2..6:
        L=(k-1)*(d-1)+1
        ell=[prod((z-i)/(j-i) for i in 0..L-1 if i!=j) for j in 0..L-1]
        for tuple a in {0,..,d-1}^k:
          s=sum(a); t=s-a[-1]
          assert sum(j^t * coeff(ell[j],d-1-a[-1]) for j in 0..L-1) == (s==d-1)
          c=[3*i+7 for i in 0..d-2]+[1]; c[s>=d]=0
          assert sum(j^t*sum(c[h+a[-1]]*coeff(ell[j],h) for h in 0..d-1-a[-1])
                     for j in 0..L-1) == c[s]
          if s<=d-1:
            w=[coeff(Lagrange(j,0..d-1),d-1) for j in 0..d-1]
            assert sum(w[j]*j^s for j in 0..d-1) == (s==d-1)

Interpret absent coefficients as zero and 0^0 as 1. The algebraic proof, not these finite checks, establishes the all-arity statement. The field-size condition matters for exact rank; the formula over small finite base fields themselves is not asserted.

## Next test

The actual selected arithmetic model may constrain the marked polynomial subspace so that pure-v simplex directions are not independently visible, or it may retain them. Restrict the tensor to the selected subspace and identify image/kernel before importing a lower bound. The rank statement here is on the ambient operator and product probes; it supplies a precise obstruction to replacing the higher carry by a small separable chart, not a theorem about a global absolute comparison.
