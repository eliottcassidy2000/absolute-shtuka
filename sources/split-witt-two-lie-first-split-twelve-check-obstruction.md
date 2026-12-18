# The twelve-check perfect packing fails at its first parity

The [ten-check exact capacity](https://github.com/eliottcassidy2000/math/blob/b18d9dd9df1bd40c37bf93fbe357c12c3f1c9f91/research/split-witt-ten-check-two-lie-capacity-thirty-four.md) meets the transcript bound. But at twelve checks the formally perfect case of 78 native determinant bits is impossible. The obstruction already occurs before the second check. This is an upper bound (capacity at most 77), not a strategy for 77.

Fix the native transcript and translate it to zero. A candidate at native distance j=0,1,2 still has 2−j lies available. With q remaining binary replies the total required leaves are
```
W(n,q) = 1+q+binom(q,2) + n(1+q) + binom(n,2).
```
For n=78 and q=12 this is exactly 4096. A first parity of weight k must divide all these legal histories into two equal halves of size 2048. Name the truthful parity at the zero candidate as the zero branch (adding an affine constant just swaps the branch labels).

With q−1=11 replies left, a candidate in that branch with zero, one, or two lies remaining respectively takes 1, 12 or 67 leaves. Zero itself belongs to the two-lies pool. The n−k singleton candidates outside the parity retain one lie; the k inside spend their last lie on entering the zero branch. A two-bit candidate can enter only when both of its flipped bits are inside or both outside the parity. Consequently the zero branch requires
```
67 + 12(78−k) + k + binom(k,2) + binom(78−k,2)
  = 4006 − 89k + k²
```
leaves. Equating this to 2048 gives k²−89k+1958=0, with discriminant 89. No integer k works (the closest value, at k=40 or 49, is 2046, leaving 2050 for the other branch). Thus no continuation can succeed, regardless of how later queries are selected. This rules out parity feedback, not an arbitrary nonlinear first query.

In general the exact first-branch expression is
```
1+(q−1)+binom(q−1,2) + q(n−k)+k + binom(k,2)+binom(n−k,2).
```
This gives a simple integer feasibility screen before constructing or replaying any two-lie tree. It retains how the parity partitions singletons and pairs, not just the total number of transcripts. The calculation concerns the determinant register, not full frame reconstruction.
