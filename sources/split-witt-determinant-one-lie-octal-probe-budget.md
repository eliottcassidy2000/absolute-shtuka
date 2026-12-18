# One wrong determinant bit requires exactly three probes outside the neutral octal type

In the [bounded-support determinant squareclass model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/414ca985a365402b3a62c7be2efa7a6de9fafb9d/sources/split-witt-determinant-squareclass-optimal-fault-checks.md), suppose both the sign and the parity at 2 are native unknown bits. A prime q=1 mod 8 is neutral on these two bits: it splits both Q(i) and Q(sqrt(2)), and its Legendre-symbol reading does not see either bit. A fixed bank that corrects one wrong report must use **at least three probes outside 1 mod 8**. This minimum can be reached while also using the optimal total number of probes, namely the least k with 2^k>=n+k+1 for n native bits. In particular eight native bits need four extra probes, three non-neutral and one neutral.

## The two protected bits give the lower bound

Let a,b,c be the numbers of extra probes seeing just sign, just the 2-parity, or both. These are the counts of prime classes 7,5,3 mod 8, respectively. Compare two squareclasses differing only by sign, only by 2, or by both. If the fixed code has distance d, these comparisons require
```
a+c >= d−1,   b+c >= d−1,   a+b >= d−2.
```
The first two comparisons differ at only one native bit; the third differs at two. Hence the non-neutral budget is at least ceil((3d−4)/2), which is three for d=3. With exactly three probes at d=3 the possible profiles (a,b,c) are (1,1,1), (1,0,2), (0,1,2). The general inequality is a necessary condition; only the one-error case is claimed optimal here.

## An optimal fixed construction

Among the k extra parity positions, prescribe protected columns 1100... and 1010... in the systematic parity map. The first three rows therefore have types 3,7,5 mod 8; every later row is neutral. All remaining native columns may be any distinct nonzero k-bit columns of weight at least two not already used. There are 2^k−1−k allowed columns altogether, so exactly the ordinary optimal budget suffices. Appending the k identity columns to the native parity columns gives a parity-check matrix with distinct nonzero columns, proving distance at least three. The prescribed protected single-bit comparisons attain three.

To realize a row, first choose the appropriate q mod 8. As in the unrestricted construction, quadratic reciprocity lets the residues of q at the other named primes set their coefficients independently of this octal class. CRT and Dirichlet's theorem produce distinct physical primes in the prescribed classes. There is no claim here on the least prime satisfying a row, or on adaptive protocols with a limited non-neutral budget.

This separates the cost of checks outside a simultaneous local splitting condition from the total coding cost. It recovers the determinant class, not the marked frames.
