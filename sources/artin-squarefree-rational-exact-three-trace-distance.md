# Exactly three discrepant rational Frobenius traces, at every squarefree order

Keep the rank trace and all named divisor traces of rational factors with order dividing squarefree m. Let P>Q be its two largest primes and r its smallest. With at least two prime factors, the first rank admitting a pair whose trace words differ in **exactly three** slots is
```
(m/(PQ)) · min{ P−1, (1−1/r)(P+Q−2) }.
```
Omit the second term when m has exactly two prime factors. With one prime factor, three discrepancies are impossible. Thus the exact-support answer is distinct from the [at-most-three fault budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ca4f88b6295efbda5ceff6350f82d3ab7b790d0e/sources/weil-rational-squarefree-arbitrary-trace-distance-exact.md), which is the at-most-two budget because no intermediate *minimum-distance* jump occurs.

Examples: m=30 gives 6, matching [the exact census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6823d58bd9c65a1d3692fb46eef7dac3b956fcba/sources/artin-rational-order-thirty-exact-distance-and-budget-profile.md). For m=105 the trusted-face term wins and gives 18; for the odd order m=195 the untrusted-face term wins and gives 32. The choice of face, not just 2-adic parity, changes the first rank.

## Three slots below half-rank must form a face corner

Use the [squarefree trace matrix](https://github.com/eliottcassidy2000/absolute-shtuka/blob/26cf223b54ee826c820054eb977331685d60db53/sources/artin-squarefree-rational-power-of-two-trace-distance-thresholds.md): at the p-axis the evaluation matrix for V₁,V_p is [[1,−1],[1,p−1]]. Modulo p those two evaluation rows coincide; hence any two entries on a p-edge of the divisor cube are congruent modulo p. If a support vertex is isolated in the induced cube graph, its nonzero trace difference is divisible by every p|m, hence at least m in absolute value. Traces of two rank-R factors can differ by at most 2R, so such a support cannot occur below R=m/2. Three vertices with no isolated vertex must form a two-edge path, i.e. three corners of one face spanned by two distinct primes p<q. The trusted-face construction below has rank (m/pq)(q−1)<m/2, so isolated configurations never improve the answer.

## Factor out the fixed outside bits

A trace function supported in that face factors as its bivariate trace table H(x_p,x_q) times the indicator of the fixed outside vertex. For a fixed outside bit 1 the primitive integral coefficient factor is V₁+V_l, of weighted ℓ¹ norm l. For a fixed outside bit 0 it is (l−1)V₁−V_l, of norm 2(l−1). The tensor of these factors is primitive: at the coefficient indexed by the full outside prime product the outside coefficient is ±1. Therefore, after this normalization, H has integral cyclotomic coefficients if and only if the full difference table does. The full weighted norm is the product of the outside norm and the bivariate norm. Because the rank read agrees, the minimum common rank for any signed difference is half of that norm, achieved by its two signed halves.

If every outside bit is 1, H must vanish at (1,1) and be nonzero elsewhere. Its rank cost is at least q−1: some coefficient on V_q or V_(pq) must be nonzero, and its block dimension is at least q−1 in one signed half. Equality uses
```
H = V_q − V_p − (q−p)V₁.
```
Evaluation shows the other corners have differences p−q, −q, p, all nonzero. This gives the trusted-face formula (m/pq)(q−1).

If some outside bit is 0, the trusted rank is already killed by that outside factor. For H=a V₁+b V_p+c V_q+d V_(pq), its norm with exactly one zero is at least p+q−2. If d=0 then both b,c are nonzero (otherwise support is repeated along an axis), giving the bound. If d≠0 and p≥3, the dimension (p−1)(q−1) itself is at least p+q−2. If p=2 that dimension is q−1, and at least one other coefficient is needed, since V_(pq) has no zero trace on this face. The bound is attained by H=V_p−V_q, vanishing just at (0,0). For fixed p,q choose the smallest outside prime l to have bit 0, and all others bit 1: each added zero multiplies the norm by 2(1−1/l)≥1. The resulting rank is (m/pq)(1−1/l)(p+q−2).

## Optimize the two choices of face

The trusted normalized price (q−1)/(pq) is minimized at p=Q,q=P. If p<Q, then q≥p+1 gives this price ≥1/(p+1)≥1/Q>(P−1)/(PQ). If p=Q the only larger choice is P.

When an outside axis exists, the untrusted normalized price has two factors: 1−1/l is minimized at l=r, and 1/p+1/q−2/(pq) is nonincreasing in each of p and q. Both minima are available together at Q,P outside r. This gives the claimed expression.

The [paired tournament Walsh card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/paired-tournament-walsh-vanishing-and-one-toothpick-repair.md) suggests testing supported corners rather than just total counts. The new obstruction here is genuinely integral: an isolated discrepancy in the trace cube has amplitude at least m, while a supported face factors into primitive cyclotomic blocks. This theorem is for local rational trace reconstruction, not global Artin realization or descent.
