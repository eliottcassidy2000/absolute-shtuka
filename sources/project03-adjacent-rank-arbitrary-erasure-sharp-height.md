# Adjacent ranks at optimal read count: the exact deadline for every erasure budget

In the [shared root-coset model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6b1993bdec409767ea1f73699f3a2b784944f390/sources/project03-root-coset-shared-physical-time-fault-budget.md), take adjacent ranks M,M−1 with M≥4. Divisor ranks may also be included. At the optimal M+h adaptive queries for h flagged erasures and no wrong values, the exact latest physical time for h≥2 is
```
h = 2k:     H = k M(M−1);
h = 2k+1:   H = k M(M−1) + M−1.     (k≥1)
```
For h=1 the answer remains 2M−1 by the [consecutive-window strategy](https://github.com/eliottcassidy2000/absolute-shtuka/blob/067ff284447dde4584e5120fd6c46a51ce1d7e04/sources/project03-one-erasure-shared-clock-sharp-physical-height.md). The new formula extends the [two-erasure adjacent-rank result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8004c664beda17b57cb002ad968cc43406d32099/sources/weil-project03-two-erasure-adjacent-rank-sharp-height.md). In particular the horizon per extra pair of erasures grows by one full CRT period, even though the read count increases by only two.

## Lower bound

Set L=M(M−1), with rows mod M and columns mod M−1. At the optimal count no row with a successful query can be queried again: the adversary can answer success there and spend all remaining erasures later, leaving too few distinct successful rows. Give zero-valued successes for the first M−2 queries. Some column is still unseen, and only two usable rows remain. If H<kL then their two cells in that column have at most 2k total slots. If H<kL+M−1 then the at most M−1 slots beyond k complete CRT periods occupy different columns, so any two cells in a column have at most 2k+1 total slots. The adversary spends its available erasures on that unseen column. A primitive missing-class signature precludes recovery, even on these transcripts of zero-valued successes.

## Even upper bound

Each cell has k slots, except (0,0) which has k+1. Use the two-erasure strategy with each ordinary cell queried until success or all k copies erase. Reserve row zero. Cover nonzero columns in distinct nonzero rows; whenever at least three such rows are available, 3k>2k erasures would be required to block the column. For the last nonzero column only two nonzero rows remain. If all 2k slots there erase, spend no further erasure budget: use row zero for that column, one other row for column zero, and fill the last row. Otherwise the remaining two rows include row zero and offer 2k+1 untouched slots in column zero, which is enough. Fill the remaining row from anywhere; it has at least k(M−1)>2k slots in total.

## Odd upper bound

Now the first M slots of the next CRT period are also available. Column zero has two enhanced cells, in rows A=0 and B=M−1, each with k+1 slots. Every nonzero column c has one enhanced cell, in row R=c. Reserve A,B,R and fix the column C=c for the end. There are M−3 other nonzero columns and M−3 ordinary, initially unreserved rows.

Process those other columns one at a time, looking for a success in an unused ordinary row. Each used row is retired. If a column fails when at least two ordinary rows remain, it costs at least 2k erasures, leaving at most one. At least three untouched reserved rows can still supply that column. Once it succeeds, finish greedily: there is always one more open row than missing columns, and every new column offers untouched slots in all open rows.

If every ordinary column succeeds, the open rows are A,B,R and the missing columns are C and zero. Try C at R. If all k+1 slots erase, use A for C; should its k slots also erase, the entire budget has been used and B supplies C. In any case at least 2k+1 untouched slots in column zero remain, or 2k+2 if R supplies C without exhausting its cell. To state the count explicitly: when R supplies C, the two enhanced zero cells A,B are untouched, so 2k+2>2k+1. When R fails and A or B supplies C, the remaining zero cells have 2k+1 slots and there are at most k residual erasures.

The last case is that one ordinary row S was left and all its slots for the last ordinary column J erase. This costs at least k, leaving at most k+1 erasures. The open rows are A,B,R,S, missing J,C,zero. Try J at A. If that cell also fails, at most one erasure remains; B and R give at least two fresh slots for J, and greedy completion applies. If A supplies J, try C at R. If all k+1 slots erase the battle is over: use either remaining row for C and the other for zero. Otherwise B and S have at least 2k+1 untouched zero slots, strictly more than k+1. Fill the final row anywhere. For the final fill, every row contains its own enhanced cell (the extra times 0,...,M−1 visit each row once). Thus even that row has at least k(M−1)+1>2k+1 total slots.

All schedules use M successes and at most h erasures, keeping actual times distinct. The theorem is for adjacent ranks and ranks dividing one of them. With a third unrelated rank the same lower bound holds, but the upper strategy need not cover that third modulus.
