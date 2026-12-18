# At maximum arity, the mixed Witt carry measures Frobenius span

Combine the [multifactor single-direction rank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e79d6dab7050a5def62f973075de3328adb15d14/sources/witt-higher-precision-multifactor-carry-exact-tensor-rank.md) with the [mixed direction calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1a2254866ebdd92d505cf3968cf2bb2fbd1b241e/sources/hardy-witt-mixed-direction-carry-perfect-imperfect-ranks.md). Put m=p^r and prescribe a nonzero new digit vector c. Among lifts f=sum c_i D_(m e_i)+g with old-box correction g, the minimum rank of the m-factor all-positive product carry, over **any** field K of characteristic p, is
```
d_m = dim over K^m of span{c_1,…,c_d}.
```
The same sharp minimum holds for the m-factor component in which each input probe is linear. For example (1,t) over F₂(t) costs two at m=8 although one pure direction or any mixture after perfect closure costs one. This does not require any interpolation nodes or a field-size assumption.

## Lower bound by the diagonal of a symmetric multilinear form

Restrict every factor to the vector space V of linear probes. Write T(v_1,…,v_m)=f(v_1···v_m); this is symmetric because probe multiplication is ordinary commutative multiplication. Let q be the rank of its first-mode flattening. The radical N of its first input is the radical in every input, so T factors in all inputs through V/N, which has dimension q. Any tensor decomposition has at least q terms, since each of its rank-one summands adds at most one to that flattening rank.

On equal inputs the binomial theorem in characteristic p gives exactly
```
T(v,…,v) = f((Σ x_i y_i)^m) = Σ c_i x_i^m.
```
Now express each original y_i in a basis of V/N. For a symmetric m-linear form on that quotient, evaluation on the diagonal has only pure mth powers: a mixed term has multinomial coefficient divisible by p because m is a p-power. Thus each c_i is a K^m-linear combination of the q diagonal basis values. Consequently q≥d_m, and this lower bound on the linear component also bounds the full positive-leg component. This argument does not require the correction to be homogeneous.

## Upper bound by d_m probe lines

Choose a K^m-basis b_j of the coefficient span and express c_i=Σ_j b_j λ_(j,i)^m. For each j use the pullback of the degree-m functional along the probe substitution y_i→λ_(j,i) t_j into K[t_j]/(t_j^(pm)). Weight it by b_j. The sum of these functionals has the required pure degree-m coefficients, and every other monomial of total degree m is in the old box. It is therefore an allowed correction.

Each pullback contributes at most one rank-one summand to the m-factor all-positive tensor: each of its m inputs must have positive degree, and their degrees sum to m only if every degree is 1. This gives rank at most d_m and proves equality. For m=2 this recovers the symmetric diagonal formula in the previous note.

On an infinite perfect field the same line construction, combined with the single-direction lower bound on a pure-coordinate subspace, gives sharp corrected rank (t−1)(m−t)+1 at any arity 2≤t≤m. Over a general infinite field, summing d_m probe lines supplies that formula times d_m as an upper bound, not an assertion of optimality for intermediate arities. The endpoint result is about one chosen mixture at a time; it does not provide a linear selection of optimal corrections, a coalgebra retraction, or a comparison of the actual Lean source.

## Binary linear selections still pay d at every precision

In characteristic two, the [linear-choice obstruction at the first digit](https://github.com/eliottcassidy2000/abstract-structures/blob/f4a22b4ff690559f26243d99c04d35e21db5334b/abstract-concepts/witt-first-mixed-carry-pointwise-versus-linear-lifts.md) persists at maximum arity for every r. Fix any K-linear selection of old corrections on d named directions, and restrict its inputs c to the Boolean cube. Group the m=2^r tensor legs into two lists of size m/2. Restrict each grouped input to the d pure tensors y_i^(⊗m/2). The resulting symmetric matrix has entries f(y_i^(m/2) y_j^(m/2)), diagonal c_i, and off-diagonal entries linear in c. Its rank is a lower bound for the rank before grouping.

As a multilinear polynomial function on the Boolean cube, its determinant has top monomial c_1···c_d with coefficient one. Indeed, permutation terms pair with their inverses by symmetry. For the remaining involutions, every transposition contributes a square of a linear form, which is still linear on the Boolean cube in characteristic two. A term with a transposition therefore has degree less than d. Hence some Boolean input gives full rank d. The bare section, with zero old correction, costs only the number of nonzero named coefficients at maximum arity; its worst cost is d. So the minimax linear-selection cost is exactly d for every m=2^r, even though each Boolean input separately has an attainable rank-one corrected lift.

