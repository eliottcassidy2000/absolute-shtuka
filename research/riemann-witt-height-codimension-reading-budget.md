# Exact named height-read budget in arbitrary codimension

Extend [Littlewood’s hyperplane budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8c8526f6182712a074de4bc70dd7f5650bd6d95b/research/littlewood-witt-height-hyperplane-exact-reading-budget.md). Let a marked F_p-vector space split as U⊕V, with dim U=d−r, dim V=r. The unknown height-one kernel K has codimension r and the known V is transverse to K. A read at a single vector answers just whether it lies in K. Then fixed and adaptive worst-case budgets both equal
```
(d−r)(p^r−1).
```

Write K as the graph of an unknown F_p-linear map L:U→V. Fix a basis of U and identify the additive space V with F_q, q=p^r. The unknown map is an arbitrary tuple λ of d−r field elements giving its values on the basis. Querying (u,v) now asks one equation Σ u_i λ_i=v over F_q (the coefficients u_i happen to lie in F_p). For the upper bound, query each basis vector against q−1 possible values in V; the remaining value is forced if all answers are negative.

For the lower bound, answer no whenever at least one viable parameter remains outside the queried hyperplane, and yes otherwise. A yes read does not shrink the candidate set. At a successful leaf the no hyperplanes must cover every point of F_q^(d−r) except the one surviving parameter. Their defining affine factors have product nonzero exactly at the survivor. On the finite grid, reduce all variable degrees to at most q−1 by x_i^q=x_i; total degree does not increase. The unique reduced point-indicator polynomial, up to a nonzero factor, is Π_i(1−(x_i−λ_i)^(q−1)), whose total degree is (d−r)(q−1). Each no read adds one factor, so even adaptive testing needs that many in the worst case. This counts individual yes/no kernel tests, not an observation that returns an entire quotient vector at once.

The auxiliary extension field only packages the r output coordinates; the original named height space and queries remain over F_p. This is a local finite read budget, not a global shtuka statement.
