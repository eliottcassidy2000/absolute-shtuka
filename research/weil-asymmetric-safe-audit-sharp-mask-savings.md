# The sharp number of forbidden cells needed for one asymmetric audit read

The [safe unequal-deadline contraction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/19f5d2932b0309d2211430d0ded463a9d20f5518/research/hadamard-asymmetric-safe-pullback-audit-interval-contraction.md) shows that a sparse write mask can turn several symmetric tests into one safe unequal-deadline query. There is a sharp cost in missing comparison cells: **if one safe unequal-deadline query replaces k necessary symmetric reads, at least binom(k,2) cells must be forbidden.** The bound is attainable, with no other forbidden cells. In particular a full mask cannot gain anything if it can be audited in a single safe query.

## Proof

The symmetric hitting number k equals the largest number of pairwise disjoint allowed closed intervals [min(a_i,b_j),max(a_i,b_j)] by the usual earliest-right-endpoint greedy proof. Take a packing of k intervals in increasing order; write their named source and target endpoints as a_i,b_i. Disjointness gives distinct source labels and distinct target labels, even if other entries outside the packing have repeated depths.

A decreasing query gives no advantage over a symmetric one by the contraction theorem, so take x<y. Every one of the k disjoint intervals must meet [x,y]. For i<j, all endpoints in interval i are strictly before all endpoints in interval j. In particular a_i<b_j, a_i<y, and b_j>x. The last two follow because interval j meets a depth at most y and interval i meets a depth at least x. If the comparison cell (a_i,b_j) were allowed, this upward pair would make the query unsafe. Thus each ordered pair i<j forces a distinct forbidden cross-cell. These are the claimed binom(k,2) cells.

For equality, put a_i=b_i=t_i with t₁<⋯<t_k, and allow exactly the diagonal and the pairs with source index ≥ target index. No allowed pair is upward, so [t₁,t_k] gives a single safe query hitting all intervals. The k diagonal singleton intervals force k symmetric queries. The forbidden mask is exactly the strict upper triangle, of size binom(k,2).

## Several safe queries: a universal lower bound

More generally if s safe queries suffice and a symmetric packing has k intervals, assign each packed interval to one query that detects it. Let k_j be the group sizes. The same argument within each group of size ≥2 forces binom(k_j,2) forbidden cross-cells; the groups use disjoint named endpoints so no cross-cells are counted twice. If k=s u+v with 0≤v<s, convexity yields the necessary bound
```
# forbidden cells ≥ (s−v) binom(u,2) + v binom(u+1,2).
```
No general sharpness for s>1 is asserted. This quantifies a distinct limitation from the [rank-one edit bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/017ebd44441321a24a15c02355adaab0ef9a28fa/research/weil-pullback-one-digit-edit-depth-bound.md). The [marked observer atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md) and [boundary catalog](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md) distinguish a genuinely safe query from an unsafe read whose false positives must later be interpreted. No claim concerns the latter or global Frobenius descent.
