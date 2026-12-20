# When finite Witt translation cutoffs retain a perfect multiplication pairing

The [finite-field presentation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8b8b10dfbf3ea4c90656a9a81ffeee639aee4118/research/hardy-project11-finite-field-witt-translation-algebra.md) separates loss of universal coefficients from faithfulness of the finite group-algebra read. There is a third, independent boundary: existence of a perfect pairing given by multiplication followed by one linear functional.

Write the image algebra as A=k[g_i]/(g_i^b_i, monomials of weight >=N), where generator i has positive weight w_i, with b_i=p^(d_l) for a generator on lane l. Keep only w_i<N (equivalently include the other variables with maximum exponent zero). For each generator put
```text
u_i = max { j : 0 <= j < b_i, j w_i < N }.
```
Then **A admits such a perfect pairing exactly when sum_i w_i u_i < N**. If it does, the surviving exponent set is the full box [0,u_i], and the pairing is the coefficient of its unique top monomial. This is a statement about the finite algebra supplied by Witt substitution, not integral descent.

## Proof and an exact count of socle directions

The socle is the kernel of simultaneous multiplication by all generators; in monomial coordinates it is spanned by the surviving monomials maximal under componentwise order. No cancellation can create additional socle elements: for each fixed generator, distinct surviving products are distinct basis monomials. If a perfect multiplication pairing (a,b)↦L(ab) exists, the socle must have dimension at most one, because products of a socle element with all positive-degree elements vanish and L maps the socle to a one-dimensional space. Conversely a finite downset with just one maximal element contains its whole lower coordinate box and nothing outside it. Each axis realizes exponent u_i, so that unique maximal element must be u. It occurs if and only if its total weight is below the cutoff. Then complementary exponents give an exact dual basis for the top-coefficient pairing.

For the full socle census, order generators by increasing weight. If i is the first unsaturated generator in a surviving exponent vector e (that is e_i<b_i−1), then its monomial belongs to the socle exactly when
```text
N − w_i <= sum_j w_j e_j < N.
```
All earlier exponents are b_j−1, so this partitions the census into disjoint boundary slices. Add the vector with every exponent saturated if it survives. The augmentation nilpotency index, separately, is one plus the largest unweighted total degree in the surviving box-truncation. That largest degree is obtained by filling the cheapest generator to capacity before using the next: exchanging a unit of an expensive slot for an unused cheaper one retains degree and cannot increase weight.

## Two illustrations

* **One depth-one lane, q=p^f.** For integer cutoff 1<=N<=q, the bounded powers represent the integers 0,...,N−1 in base p. For N>1 let s=floor(log_p(N−1)). The coordinatewise maximum has weight (floor((N−1)/p^s)+1)p^s−1. Hence a perfect pairing exists exactly when N has one nonzero base-p digit, including N=1 and N=q. Every N>=q reads the full box.
* **Binary depth two over F4.** For integer cutoffs 1 through 5 the ranks are 2,6,10,14,16, but the socle dimensions are **1,2,2,2,1**. Write generator weights as (1/2,1) and exponent cap 4 on each. At cutoffs 2,3,4 the socle exponents are respectively (3,0),(1,1); (3,1),(1,2); (3,2),(1,3). The faithful rank-16 read recovers a perfect pairing, even though the partially folded reads in between do not.

The monomial proof also applies when some generator weights coincide (the first-unsaturated rule then uses an arbitrary fixed order among equal weights).
