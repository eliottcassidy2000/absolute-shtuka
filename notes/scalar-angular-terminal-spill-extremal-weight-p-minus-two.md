# Exact worst top-spill price at angular weight p−2

In the [prescribed-word scalar rank-two transpose model](https://github.com/eliottcassidy2000/math/blob/1ac64f09225015a91f72bd7e940be6257cd8d400/research/weil_scalar_angular_terminal_prescribed_word_top_spill.md), top-spill count at shallow depth d is R(p−j)p^(d−1), with R the shortest elementary Veronese decomposition. At j=p−2, there is an exact finite-field line test for each word, and the worst price is
```
2(p−2)p^(d−1).
```
This is actual top support, not all intermediate support, and not a Lean or projective lift.

After rescaling columns and applying an invertible diagonal change of coefficient basis, the columns are v_t=(1,t,…,t^(p−2)) for t in F_p and v_∞=e_(p−2). If c is any coefficient vector representing a word, all other coefficient vectors have the form
```
c_t+A+Bt,  t in F_p;    c_∞+B at infinity.
```
Indeed these are relations by the finite-field power sums, including Σ t^(p−1)=−1; any p−1 distinct columns are independent by Vandermonde (including the ∞ case by removing the final row). Thus the relations above exhaust the two-dimensional kernel.

Consequently R is p+1 minus the largest number of points (t,c_t) on one affine line, with an extra 1 when that line's slope is c_∞. This statistic is independent of the starting representation. The largest corrected agreement is at least 3: if the distinguished slope has a line through two points, there is already an agreement of 3. Otherwise that slope has no pairs. If no other line has three collinear points then each of the remaining p−1 slopes contains at most (p−1)/2 disjoint pairs, too few to account for p(p−1)/2 pairs. (Vertical lines contain no pair.) Conversely c_t=t² and any c_∞ give at most two points on any line, hence corrected agreement at most three. This proves max R=p−2 for every odd p, including p=3.

For k≤(p−1)/2, the number of words with R=k is exactly binom(p+1,k)(p−1)^k. Two distinct coefficient vectors of that weight, or a shorter competitor, would differ in at most p−1 positions. But the displayed relation has exactly p nonzero coordinates whenever (A,B)≠(0,0): when B≠0 there is just one finite zero, and when B=0 only the infinity coordinate is zero. This gives exact low-price counts without a search. For example at p=5 this yields 24 and 240 words with R=1 and 2; the remaining 360 nonzero words must have R=3, matching the original replay.
