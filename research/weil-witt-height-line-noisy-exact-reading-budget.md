# Exact noisy height-read budget for a one-dimensional kernel

The [marked-complement budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d44c4c81f3e4ec766c4bd229980a5d04436878d4/research/riemann-witt-height-codimension-reading-budget.md) and [unmarked adaptive budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3bc590f44bfd3bc56e4cd7293ed9af4eeacdc031/research/euclid-witt-height-unmarked-codimension-exact-budget.md) allow an exact extension for a line kernel and **any** adversarial budget t of wrong yes/no height reports, with repeated reads permitted. If there are q admissible lines, the sharp worst-case number of reads is
```
q(t+1)−1,
```
both fixed and adaptive. With a marked complementary hyperplane in dimension d, q=p^(d−1); without that mark, q=(p^d−1)/(p−1). The formula holds for q≥2; a single known candidate needs zero reads.

Indeed, any query at a nonzero vector asks whether its unique span is the unknown line. If this span is ruled out by the complementary mark already, it is a constant query, like the zero-vector question. Constant queries with truthful answers cannot help on the lower-bound branches. All the line kernels can be realized at fixed ambient type by the same elementary-subgroup construction as in the marked-complement theorem.

## Fixed upper bound

Take one named vector from each candidate line, read one of them t times and all others t+1 times. The truthful answer strings for any two candidates differ precisely in the reads for those candidates; their Hamming distance is at least 2t+1. Hence at most one candidate is at distance at most t from the received string.

## Adaptive lower bound: the last negative report is not safe

Reply no to candidate queries until just one candidate y remains feasible; reply truthfully on any constant queries. Feasibility of a candidate on this branch means it has been queried at most t times. At the last elimination, a query for x removes x by giving its (t+1)-st no, while y has already received s≤t no reports. Thus there have been at least (q−1)(t+1)+s reads. If s=t this already gives the claimed bound.

If s<t, change that last no to yes. Then x is feasible with no remaining lie allowance and y is feasible with t−s−1 lies remaining. For any further t−s−1 reads, answer as x truthfully would. These same answers can still come from y, since at most one lie is needed per read. Exact recovery therefore requires at least t−s more reads on this branch. The total is at least (q−1)(t+1)+t=q(t+1)−1. The all-no branch by itself would miss the final t reads; preserving the two remaining named candidates is essential.

An independent minimax replay checked q=2,…,5 and t=0,…,3. Represent each candidate by its remaining error allowance. On a query for candidate i, a no subtracts one from i's allowance, and a yes subtracts one from every other candidate's allowance; discard negative allowances. Branch until only one candidate remains. In higher-dimensional graph domains, individual queries can cover many parameter vectors. Separate coordinate banks still attain (d−r)[p^r(t+1)−1] with a marked complement, but this note does not claim that upper bound is sharp there. This is a finite named-read result, not a global shtuka construction.
