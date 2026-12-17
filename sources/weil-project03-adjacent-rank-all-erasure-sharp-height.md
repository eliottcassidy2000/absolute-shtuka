# Exact deadline for every erasure count at adjacent ranks

Extend the [two-erasure adjacent-rank theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8004c664beda17b57cb002ad968cc43406d32099/sources/weil-project03-two-erasure-adjacent-rank-sharp-height.md) in the shared root-coset clock. Let the two ranks be M and M−1, M≥4. Allow h≥2 flagged erasures, no wrong values, distinct nonnegative times and random access. At the optimal count M+h the sharp latest time is

    H = floor(h/2) M(M−1) + (h mod 2)(M−1).

Additional divisor ranks are included automatically; adding arbitrary smaller ranks may increase this height. The odd/even distinction is the number of extra copies needed in the last unobserved column, not a statement about root parity.

## CRT lower bound for both parities

Let m=M−1, L=Mm, s=floor(h/2). A time labels a row mod M and a column mod m. Each period L is a complete rectangle. At the optimal query count, do not query a successful row again: the adversary can make that reply successful and spend any remaining erasures afterwards, reducing the available number of distinct successful rows below M. This argument is valid on zero good replies by the missing-class signature in the root-coset result.

Let the first M−2 queries succeed. There is still an unobserved column, and only two rows remain available. For h=2s and H<sL, their two cells have at most 2s times. Erase all such reads. For h=2s+1 and H<sL+m, the cells with more than s copies are represented by the prefix 0,…,m−1 in one CRT period, so no two occur in the same column. The two remaining cells of the unseen column have at most 2s+1 times; again erase all. In either case the policy cannot both cover the column and stay within the read budget.

## Even upper bound: one extra copy

At H=sL every cell has s times, and (0,0) has s+1. Reserve row zero. Cover the m−1 nonzero columns in order using unused nonzero rows, testing all copies of a cell as needed, but stop that column at its first success. For every nonfinal nonzero column there are at least three such rows and hence more than 2s candidates. At the final nonzero column there are two rows; if all 2s copies erase, use row zero for that column, then put column zero in either leftover row. Otherwise row zero and one nonzero row remain after all nonzero columns are filled. Test column zero in those two rows; the combined cells have 2s+1 copies and cannot all erase. Finally fill the last unused row at any fresh time: it has at least ms>2s physical times and no prior success. This uses M successes and at most h erased attempts.

## Odd upper bound: a boosted diagonal and a reserved column

At H=sL+m the added prefix 0,…,m gives one extra copy at every (j,j), 1≤j≤m−1, and two extra copies in column zero, one at row zero and one at row m. Start by covering each nonzero column j using only its boosted cell (j,j). There are two cases:

* If every assigned cell gives a success, the two reserved rows are unused. Their column-zero cells contain 2s+2 times, so that column can be read within h=2s+1 failures. Finish in the remaining row.
* If an assigned cell exhausts its s+1 times, at most s erasures remain globally. At that moment there are at least three unused rows, so the same column can be read among the other two or more rows (at least 2s fresh times). Cover each subsequent column, including zero, from any unused row. Before each such column there are at least two unused rows, and no attempt has been made in that new column; its at least 2s fresh times exceed the remaining allowance. Finish by filling the unused row.

In the odd pool, every row has at least ms+1>2s+1 original times, so the last row cannot be exhausted. All decisions use just erasure flags and visible labels, not the values. The proof does not enforce chronological querying. In particular it does not extend the [chronological one-erasure obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e03dc0b124dcfc348fe11a85889a23ae7e28fd17/sources/hardy-project03-chronological-shared-clock-one-erasure-height.md) or the separate [hard-triple mixed wrong/erasure rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9e71544ec4e7f3d087e8080d1780ce60157fe637/sources/project03-binary-135-sharp-erasure-height-and-chronology.md). This is an exact deadline in the finite shared coverage model, not an arithmetic or Lean-proof transfer.
