# A one-four-cycle probe repairs the alternating-group parity seam

The [all-depth S_n rank proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4983cdf3704518952325d219b9eac98bd25adae8/research/erh-full-depth-power-bank-symmetric-group-cycle-rank.md) uses marked p-cycle multiplicities. Simply copying its columns to A_n fails: the one-transposition column is odd, and the simplest replacement (two transpositions) is also the marked output for a source with a 4-cycle. The following conditional replacement gives an exact all-n theorem.

**Theorem.** The full power bank on A_n has rank exactly the number of its distinct realized element orders. A realized order d=∏p^a_p corresponds exactly to a selection of at most one power per prime with cost
```
Σ_{p|d} p^a_p + 2·1_(2|d) ≤ n.
```
This counts power moments of arbitrary class functions, not just order-only reports, and does not change the squarefree bank used for Möbius inversion.

## The corrected mark

The general upper bound and the direct-sum projectors Π_S from the S_n proof apply to A_n. It suffices to find triangular columns for each active support S. The columns below read an entire cycle type, so they are genuine functions on A_n, regardless of whether a particular S_n class splits in A_n.

For a fixed odd-prime exponent profile, use the same selected output cycles for each active odd p: p^(a_p−1) cycles of length p. This forces a'_p≤a_p for a hit by a row of exponent a'_p just as for S_n. If 2 is inactive this already gives the required columns. If it is active, use these options:

* At a_2≥2 use 2^(a_2−1) transpositions. They have even parity. A diagonal preimage is a 2^a_2-cycle and an extra 2-cycle; powering by the marked 2^(a_2−1) kills the extra 2-cycle and splits the first as wanted. A row with a'_2>a_2 cannot hit: it produces transpositions in multiples of 2^(a'_2−1).
* At a_2=1, if the same odd profile does **not** allow a_2=2, use two transpositions. There is no row with a'_2≥2 at the same odd profile (realized orders are divisor-closed). The diagonal preimage is itself on the two-primary part.
* At a_2=1 when the odd profile **does** allow a_2=2, replace the two transpositions by one 4-cycle and one 2-cycle. Their six-slot cost fits by hypothesis. This has a diagonal preimage with those same even cycles. No a'_2≥2 row reaches this column: an exponent divisible by two produces 4-cycles in even multiplicity, whereas the mark requests exactly one.

In every case the odd prime-power cycles supply the other diagonal source cycles; remaining vertices are fixed. Terms of Π_S that remove an active prime cannot hit the output, because that output has an actual cycle divisible by the prime. Inactive-prime powering is harmless on the diagonal witness. Thus lexicographic sorting on the odd exponent profiles and then increasing a_2 makes the evaluation matrix triangular with positive diagonal in each support block. The corrected column is used only when the competing row exists, so the parity repair does not impose an unnecessary slot cost.

## Exact order cost

For odd d the usual disjoint prime-power cycle witness is even. For even d it needs the extra transposition to make the sign positive, giving the stated cost as an upper bound on the needed slots. Conversely take any even permutation of even order. It contains an even number of even cycles, hence at least two. Assign each required prime power to a cycle divisible by it, assigning the maximal 2-power to an even cycle, and charge a further factor 2 to another even cycle. In any one cycle the charged factors are pairwise coprime, except that no cycle receives both 2-power charges (they went to different cycles); the sum of charged factors is at most their product and hence the cycle length. This proves the lower bound. The odd-order proof uses the same charge without a second even cycle.

The diagonal-block proof uses the [rooted observation atlas](https://github.com/eliottcassidy2000/math/commit/4a4913a5531c24b8aa9029a97034142a98e39cfb) idea of keeping a separate physical read for two locally identical reports, [the odd/even parity chart](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/effective-count-reflection-balancing-convex-parity-charts.md) idea of paying only when parity is active, and [the phase-cut comparison](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/nemenyi-pentagon-global-pressure-and-scale-monodromy.md) idea of replacing an ambiguous local optimum by a sharable mark. Finite group theory only; no analytic zero assertion.
