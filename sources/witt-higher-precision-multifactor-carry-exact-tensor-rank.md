# Exact rank of a Witt precision carry on any number of factors

The [two-factor calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/585e57c6be2006213c30032574eabcb60a2293ea/sources/heraclitus-witt-higher-precision-exact-tensor-carry.md) finds rank m−1 when the coefficient at degree m=p^r first enters. Applying the same operator to more than two factors yields a multiplication tensor of a local algebra, and its full tensor rank is generally larger than a flattening rank.

Fix one coordinate v and take a normalized lift f=D_(m e_v)+g with g at the old precision, as in the two-factor note. Apply the iterated operator coproduct to t≥2 legs. In each leg keep only the nonconstant pure-v coefficient reads of degrees 1,…,m−1. The resulting coefficient at (i_1,…,i_t) is f(y_v^(sum i_a)): the operator coproduct is dual to ordinary multiplication of the probe monomials. For t>m this is zero. For 2≤t≤m its tensor rank over an infinite field is exactly
```
(t−1)(m−t)+1.
```
This is true for **every** old correction g, not merely an achievable minimum. It is also true over any base field with at least that many distinct elements. In particular at m≥3 the three-factor carry has rank 2m−5, even though each one-leg flattening has rank only m−2.

## Reduction to a truncated multiplication tensor

Put n=m−t+1. No leg can have degree above n in a nonzero term, because the other t−1 legs have positive degrees. Reindex 1,…,n as powers 0,…,n−1 in B=k[z]/(z^n). The tensor is the multilinear form
```
(b_1,…,b_t) -> lambda(b_1 ··· b_t),
lambda(z^j) = f(y_v^(j+t)),   0≤j<n.
```
It is a form on B because degrees above m vanish in the projected tensor: the new coefficient is supported exactly at m in v, while the correction is below m. The top value lambda(z^(n−1)) is 1. Pairing via lambda is perfect (the monomial matrix is anti-triangular with unit anti-diagonal). Relative to pure top extraction, lambda is multiplication by a unit with constant term 1, so changing the old correction amounts to an invertible linear change on one leg.

## Why rank is exact, rather than a flattening estimate

The two-leg trace form has rank n. For t≥3 consider any rank decomposition. Its linear functionals on the first leg must span B*, because contraction on a nonzero input is nonzero (set all but the last other factors to 1 and use perfectness). Choose n−1 of those functionals whose images form a basis modulo the constant-term functional. There is an input b of constant term 1 annihilating those n−1 functionals. It is a unit. Contracting against it removes at least n−1 terms and leaves a (t−1)-leg tensor equivalent to the original trace form of order t−1: absorb multiplication by b into another leg. Induction gives the lower bound n+(t−2)(n−1).

For the matching upper bound, multiply polynomial representatives of the first t−1 inputs before reduction; the product has degree at most (t−1)(n−1). Interpolate it from (t−1)(n−1)+1 scalar evaluations, multiply by the last input and apply lambda. Each interpolation node contributes one product of t linear functionals, giving the desired rank decomposition.

This prices the simultaneously mixed component, not the terms in which some legs have degree zero. The pure lift has no other positive-leg coordinate entries, so the same number is a sharp minimum for a transport that retains all the t-way positive-leg terms. It does not put these ranks into the actual bounded Lean witness or produce a cross-prime Frobenius transport; see the [pinned operator declarations](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M62172.lean#L94-L108) and the distinction between composition and product action in the source note.

At t=2 the formula gives m−1; at t=m only the all-ones degree tuple survives and the rank is 1. At m=8 the ranks for t=2,…,8 are 7,11,13,13,11,7,1. Thus a bound based solely on two-leg projections misses the larger fixed-coordinate carry for several tensor factors.
