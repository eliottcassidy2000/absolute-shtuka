# Every geometric root rank has an exact precision threshold for a shortest fault bank

Extend the [geometric quartet threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3ae4799a32f835c74f63cc1cce06be92d3c0a6e6/sources/project03-geometric-quartet-sharp-precision-for-singleton-bound.md). Fix any prime p and distinct known roots 1,g,…,g^(r−1), with g>1 integral, and v_p(g−1)=L≥1 for odd p or L≥2 at p=2. The clean sampling loss at times 0,…,r−1 is D=(r−1)L+v_p((r−1)!). For target distance d≥1, the smallest possible fixed bank has N=r+d−1 times. It is attainable exactly when the extra precision b beyond clean satisfies
```
b ≥ ∑_(j≥1) min(r−1, floor((N−1)/p^j)) − v_p((r−1)!).
```
Consecutive times then attain both the minimum bank size and the minimum possible maximum nonnegative time N−1. This concerns known geometric roots, not arbitrary clusters.

The observation at time n is polynomial evaluation at g^n, of degree at most r−1. With fewer than r times there is an integral primitive kernel, by taking the monic polynomial on the observed nodes. Thus every bank of distance d needs N≥r+d−1, and at equality every r-row subset must recover. The exact inverse loss for a square r-row subset is the maximum denominator valuation among its Lagrange columns: each numerator is monic and integral. The identity v_p(g^n−g^m)=L+v_p(n−m) under the stated hypotheses follows by expanding odd-to-p exponents and iterating the p-th power. So apart from the fixed (r−1)L we must minimize the largest sum of r−1 differences' time valuations, all incident to a single time.

For any bank, descend along a most populated child of the residue tree. At depth j its population is at least ceil(N/p^j), and eventually the path singles out one actual time. The r−1 nearest residue neighbors of that time simultaneously attain the truncated counts at every depth, giving the lower sum in the formula. For consecutive times no residue class at depth j contains more than ceil(N/p^j) times, and the zero class achieves it at every j. Hence the lower sum is also attained. At N=r the truncation does nothing, and the sum is v_p((r−1)!) by counting multiples of each prime power; this proves the clean baseline and the stated subtraction.

In particular at fixed p,r≥2 the cost of making the bank as short as possible grows as (r−1) log_p d + O_(p,r)(1). The coefficient r−1 is not the depth of a nominal syndrome: it is the number of simultaneous collisions paid by a single inverse column. No assertion concerns the actual Lean roots.
