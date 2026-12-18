# Feedback and fixed checks tie for one wrong determinant bit and one erasure

Take the [bounded-support determinant squareclass register](https://github.com/eliottcassidy2000/absolute-shtuka/blob/414ca985a365402b3a62c7be2efa7a6de9fafb9d/sources/split-witt-determinant-squareclass-optimal-fault-checks.md) with n native bits (sign and named valuation parities), and use fresh odd-prime unit probes as binary parity checks. Write k for the least integer with 2^k>=n+k+1. For one wrong answer and e flagged erasures, the exact **adaptive** additional budget is k+e for every e>=0. With one flagged erasure, the exact **fixed** additional budget is the least r with
```
n+r <= 2^(r-1).
```
Thus for exactly one erasure the optimal fixed bank ties feedback for every n.

## Feedback

Use the optimal single-error systematic code. If a native flag is erased, recover that same bit via a fresh prime whose row is its coordinate functional. If a prime read is erased, ask for the same parity at a different fresh prime. Existence of all these prime rows follows from quadratic reciprocity, CRT, and Dirichlet's theorem as in the bounded-support construction. After discarding erased answers, the original codeword has at most one wrong answer. Every erasure consumes exactly one further probe.

For the lower bound, an adversary can flag erasures at the first e attempted positions, independent of their contents. Afterward any strategy with r further-prime slots has at most n+r−e nonerased binary positions; count the transcript with no lie and the transcripts with a single lie in each position for each of the 2^n possible inputs. This forces n+r−e >= n+k. Padding shorter transcripts by genuine parity questions does not weaken the counting bound.

## Fixed bank when e=1

Correcting one error plus one erasure is equivalent to minimum distance at least four. With n systematic bits and r fixed prime checks, a binary parity-check matrix has r rows. Its columns must be distinct, nonzero, and contain no triple summing to zero. Denote the column set by T. For any t in T, the sets T and T+t are disjoint (including the cases giving zero), so |T|<=2^(r−1). Conversely choose columns in an affine hyperplane not containing zero, for instance first coordinate equal to one. This hyperplane contains r independent vectors, which can be made into the systematic parity columns by an invertible change of basis. Add any other required columns from that hyperplane and realize the resulting check rows by fresh primes. This proves the exact fixed budget.

Finally when r=k+1 the fixed inequality reads n+k+1<=2^k, which holds by the definition of k. The least r is k+1, since any smaller r would contradict the adaptive lower bound. The dimensions n=2^k−k−1 are the cases of equality in the fixed cap n+k+1=2^k, where the fixed bank must use every column of the affine hyperplane. In those cases the bank is an extended Hamming code up to row and coordinate equivalence.

This recovers the global squareclass under the bounded-support and global-consistency hypotheses, not the full frame or cross-prime gluing.
