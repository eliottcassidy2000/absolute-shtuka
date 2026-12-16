# Exact Frobenius-trace ambiguity when losses lie on one prime chain

This extends the [single lost divisor trace threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0ddb61ddcac6814ff04133ca9a2490833ef8ee38/sources/heraclitus_artin_dedekind_missing_divisor_trace_exact_rank_20261216.md), with the same source interfaces for the inertia-invariant and induced trivial character routes. It concerns permutation Frobenius of order dividing m with rank known, not arbitrary representations or a recovered absolute shtuka.

Write m=p^J M with p prime and p not dividing M. Fix d|M. Only the traces at distinct d p^j for j in E⊆{0,…,J} are erased; T(m) is always retained, so J∉E if d=M. Write K=d rad(M/d) and k=ω(M/d).

Split E into maximal intervals [a,b] of integers. Assign each interval the following cost:
- **Closed** b<J: K p^(a+1) 2^k.
- **Terminal** b=J: K p^a 2^(k−1), which can occur only for k≥1.

The first possible common rank at which the retained traces fail to distinguish two Euler factors is the **minimum interval cost**. If E is empty there is no ambiguity. Every larger rank is attained by adding common fixed points. In particular a terminal run can make jointly erased traces much more valuable than they are individually. At m=12 with T(2) and T(4) both erased, the first ambiguous rank is **6**, not 12 or 24: three 2-cycles and one 6-cycle are indistinguishable at the remaining divisors 1,3,6,12.

## Möbius coordinates and a sharp rank bound

Let A_j be the difference of the two traces at d p^j, setting A_{−1}=0 and A_j=0 at every retained read. Put δ_j=A_j−A_{j−1}. By divisor Möbius inversion, the difference in cycle masses at e=d p^j s is δ_j μ(s) for squarefree s|M/d, and all other coordinates are zero. Indeed the p-part of a Möbius factor is zero beyond one exponent and contributes a first difference. Integrality at every s is equivalent to K p^j dividing δ_j. Conversely any such difference sequence gives integral signed cycle counts and, by taking positive and negative parts, a pair of valid Euler factors. The counts have equal total mass because T(m) is retained. The minimum common rank for this difference is half the sum of absolute cycle masses, i.e.
```
  2^(k−1) Σ_j |δ_j|.
```
This formula also applies for k=0 by the equal-rank condition.

For a closed erased run starting at a, the increments on that run plus its first retained return sum to zero. If that run is nonzero, at least two increments are nonzero, with the last at j≥a+1. The last alone has magnitude at least K p^(a+1), and the other increments have total absolute magnitude at least as large. Equality is achieved by placing a jump of K p^(a+1) at a and its opposite at a+1, erasing only the trace at a inside the run.

A terminal run doesn't need to return. The cheapest nonzero increment costs K p^a, attained by holding A_j fixed from a through J. (The known rank is still untouched since d<M.) Increment supports from different maximal intervals are disjoint. This proves the minimum formula rather than merely a family of low-rank examples.

For m=12, p=2, M=3, d=1, E={1,2}, the terminal construction gives δ₁=6 and δ₂=0. It has positive mass 6 at length 2 and negative mass 6 at length 6. Keeping either of the lost reads makes this witness impossible. The cited single-loss result is recovered by taking E={a}, with a=J interpreted by the terminal branch. This calculation identifies exactly when a local chain of unread powers compounds a loss.
