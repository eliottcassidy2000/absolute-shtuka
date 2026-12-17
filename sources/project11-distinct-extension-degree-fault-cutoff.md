# Exact largest-degree cutoff with distinct fault-tolerant extension reads

This extends the [fixed binomial read budgets](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f2d5067704252bccbffd2b750b0dd0737c7b6d2d/sources/project11-binomial-frobenius-sharp-extension-read-budgets.md), keeping the additional requirement that each physical extension degree can be queried only once. The target is the affine Frobenius cycle class. With e wrong counts and f known erasures, write m=2e+f+1. Let M be the maximum possible first-root degree. For each prime coordinate q and consecutive attainable exponents E<E' define
`
B=(M/q^v_q(M)) q^E,  Q=q^(E'−E).
`
Then the smallest possible **largest physical degree** of any fixed fault-tolerant bank is exactly
`
max_(q,E,E') B · [m+floor((m−1)/(Q−1))].
`
The optimum is attained simultaneously with the minimum query count m times the number of thresholds.

For each threshold test the critical adjacent pair with all other exponents maximal. Its distinguishing degrees are precisely B·u with positive u not divisible by Q. They are disjoint from every other critical pair's distinguishing degrees. The m-th smallest such u is m+floor((m−1)/(Q−1)), by counting the allowed points block by block, so the formula is necessary. Using just those first m degrees at each threshold gives the required distance; the numbers may also ask a stricter extension at other primes, but their divisibility bits on the allowable profiles depend only on the targeted q-coordinate. Full counts never help, because every nonzero count at a given degree is known a priori. If reusing extension degrees is allowed, the cap drops to max B.

For t=900 at p=1801 with one wrong count, m=3. The six thresholds require 18 distinct degrees and the binding cap is 2,250: to separate 450 from 900, the first three admissible degrees are 450, 1,350 and 2,250. Thus the zero-fault bound 450 does not survive physical distinctness at fixed maximum degree.

This result is a fixed-query theorem; adaptive observers with faults, and non-binomial wings, are not covered.
