# Mixing Witt digit directions: sharp tensor-carry rank over perfect and imperfect fields

The [single-coordinate carry theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/585e57c6be2006213c30032574eabcb60a2293ea/sources/heraclitus-witt-higher-precision-exact-tensor-carry.md) shows that one new degree-m coefficient, m=p^r, has mixed tensor rank m−1 even after an old correction. For a linear combination of new directions, those individual costs do **not** generally add. Over a perfect field every nonzero combination still needs only m−1 channels, attainable simultaneously with the prescribed new coefficients. Over an imperfect field the first binary digit already sees a genuine field invariant.

## Setup and the lower bound

Use probe algebra H_(r+1)=K[y_1,…,y_d]/(y_i^(pm)) and box dual A_(r+1), with A_r embedded by the old exponent box. A corrected lift of nonzero c=(c_1,…,c_d) is
```
f = sum_i c_i D_(m e_i) + g,   g in A_r.
```
Rank means matrix tensor rank of the reduced product coproduct: apply the projection that removes the constant probe coefficient on each leg. This coproduct is dual to ordinary probe multiplication, not Witt operator composition.

Choose an i with c_i nonzero. Project both legs onto pure positive degrees 1 through m−1 in coordinate i. Those entries on degree sum m equal c_i, those above are zero, regardless of g. Reversing the column order gives a triangular minor, so rank is at least m−1 for every field.

## The sharp collapse along one line

If c_i=c_* λ_i^m for some nonzero c_* and λ_i∈K (automatic over a perfect K), substitute y_i=λ_i t into the one-variable truncated probe algebra K[t]/t^(pm). Multiply the pullback of its degree-m coefficient functional by c_*.

This is one of the allowed lifts: it is homogeneous of ordinary degree m, its pure coefficients have exactly the specified values, and every other monomial of degree m is inside the old box. The substitution is surjective since some λ_i is nonzero. Dual to a multiplication homomorphism, its pullback preserves the product coproduct. The resulting reduced carry is the pullback of precisely the m−1 splits t^j⊗t^(m−j), j=1,…,m−1. Hence the lower bound is attained. This conclusion concerns one chosen linear combination at a time, not a single correction making all new generators coalgebra-compatible.

## Exact first binary digit over an imperfect field

Let p=2 and r=1, so m=2. Write d_2 for the dimension over K² of the span of the specified coefficients c_i. Then
```
min_g rank(reduced coproduct of f) = d_2.
```
For the lower bound, project the two legs onto the degree-one coefficients of all coordinates. Their matrix B is symmetric and has diagonal c_i. If B has rank q, quotient its bilinear space by the radical. In any basis of that q-dimensional space, the diagonal value B(v,v) is a sum of q diagonal entries weighted by squares: characteristic two kills all cross terms. The c_i therefore span a K²-space of dimension at most q.

Conversely choose a K²-basis b_1,…,b_(d_2) of the coefficient span. Write c_i=sum_j b_j λ_(j,i)². The sum of the corresponding line-pullbacks in the previous construction has the prescribed coefficients and a reduced coproduct that is a sum of d_2 rank-one tensors. It differs from the prescribed pure lift only on old mixed indices e_i+e_j. This gives equality. Equivalently, the diagonal defines a quasilinear quadratic form, and the dimension of the subspace it represents is the exact carry cost.

For example c=(1,t) over F₂(t) requires two channels since t is not a square. After the purely inseparable extension adding sqrt(t), the rank falls to one. For c=(1,1) it is one already: the old correction D_(e_1+e_2) turns the carry into (D_(e_1)+D_(e_2))⊗(D_(e_1)+D_(e_2)). These are statements about graded finite coefficient models, not an identification of the actual Lean witness or a cross-prime transport.
