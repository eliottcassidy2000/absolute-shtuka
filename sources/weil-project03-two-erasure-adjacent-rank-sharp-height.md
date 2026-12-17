# Two erasures on adjacent ranks: one doubled CRT cell is necessary and sufficient

In the [shared root-coset clock](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6b1993bdec409767ea1f73699f3a2b784944f390/sources/project03-root-coset-shared-physical-time-fault-budget.md), suppose the local ranks are M and M−1. Additional ranks dividing at least one of these are harmless. Allow two flagged erasures, no wrong values, distinct nonnegative times, and queries out of order. Then the optimal read count is M+2. For every M≥4, at **that count** the exact minimum of the largest physical time is

    H = M(M−1).

Thus the small adjacent-rank heights 12,20,30 in the [finite minimax census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f6c875e2121e847ae87001823c19e9931c8f59dc/sources/project03-two-erasures-shared-clock-small-sharp-heights.md) are the start of a general formula for this pair of ranks. If additional ranks do not divide either rank, the same lower bound holds but this proof gives no upper bound for the joint list. The values at M=2,3 from the census are 5,8, not the displayed formula.

## Lower bound: leave two rows, then erase a missing column

Column means time mod M−1, and row means time mod M. At most M+2 queries must suffice. On a branch with two erasures, all M successful queries have to lie in distinct rows. More generally no optimal policy can query a row already successful: allow that read to succeed and spend all remaining erasures on later queries, leaving fewer than M different successful rows under the budget. The missing-class signatures from the shared root-coset model make this true on a transcript of zero replies, regardless of value-adaptive decisions.

Let the first M−2 queries all succeed. Some column is still unobserved because there are M−1 columns. Only two unfilled rows remain. At H<M(M−1), CRT gives **at most one physical time** in each row/column cell. Erase every query in the missing column, at most one in each of the two still-usable rows. The column then cannot be observed under the count budget. This defeats arbitrary successful transversals, not only strategies seeking consecutive success windows.

## Upper bound: reserve row zero until the end

At H=M(M−1) the physical pool is the full M by (M−1) rectangle with its (0,0) cell doubled (times 0 and M(M−1)). Work on erasure flags only.

1. Cover columns 1 through M−2 in order, using distinct nonzero rows. For the current column, try its cells in still-unused nonzero rows until a query succeeds. Before the last of these columns there are at least three such rows, so two erasures cannot stop this step.
2. At the last nonzero column there are two unused nonzero rows. If both queries erase, the erasure budget is exhausted. Use row zero for that column. The two nonzero rows still lack successes: take column zero in one, then any available time in the other.
3. Otherwise all nonzero columns are covered, and the unfilled rows are row zero and one nonzero row. Across them there are three available physical times in column zero: two in row zero and one in the other row. None has been queried yet. Test until one succeeds.
4. Fill the remaining unfilled row anywhere. It has at least M−1≥3 physical times and at most two have been erased. There has been no preceding successful query in that row, so one fresh successful choice exists.

This uses exactly M successes, at most two erasures, and covers the nonzero columns and column zero, regardless of the correct sample values. Divisor ranks are covered by projection. If the successful times were required to form one interval, the construction would not apply. The advantage is to reserve *one physical cell* twice, not to find a full common period.

The [one-erasure consecutive-window strategy](https://github.com/eliottcassidy2000/absolute-shtuka/blob/067ff284447dde4584e5120fd6c46a51ce1d7e04/sources/project03-one-erasure-shared-clock-sharp-physical-height.md) and the [single-matroid erasure pool](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8a15810241de7b846b62b94db182765619cd973b/sources/project03-odd-p-plus-one-optimal-adaptive-erasure-height.md) explain the two distinctions: consecutive success is no longer necessary, and a product of coverage constraints can have a sharp height gap at the optimal count. This is an exact finite sampling result, not a claim about the Lean theorem or absolute arithmetic gluing.
