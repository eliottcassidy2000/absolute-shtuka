# Least total jet precision with faulty whole reports

Take the [full hidden-index criterion in positive characteristic](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3fa69a9c44e1f8f0d9d022ea263d13cf8f0209cc/sources/project04-sharp-positive-characteristic-full-hidden-index.md) in its stated sector: algebraically closed constants of characteristic p>0, monic total-degree-d characteristic polynomials that are powers of a separable irreducible observer polynomial. We choose N distinct finite points, positive integral jet lengths, and correct up to t incorrect whole jets and e flagged whole-jet erasures. Set f=e+2t, k=N−f, and R=rad(d with all p-factors removed).

If k≤0 there is no uniform decoder. For k>0 sort the lengths h_1≤⋯≤h_N. The exact test is
```
sum_(i≤k) h_i > d,
or
sum_(i≤k) h_i = d and R divides all of h_1,…,h_k.
```
The minimum possible **total** purchased thickness is:
```
N,                                                       k>d;
min( d+1+f·ceil((d+1)/k),  d+f·R·ceil(d/(Rk)) ),         1≤k≤d,
```
where the second candidate is omitted if k>d/R. This is a cost for whole probes at a fixed number of locations, not substitution of isolated digits.

## Why the cheapest surviving subset is decisive

View the banks of jet words for two different indices as two finite-coordinate sets over the possibly infinite report alphabets. Uniform correction is equivalent to cross-index Hamming distance at least f+1. If two words differ at most f times, erase up to e of those differences then split the remaining disagreements between the two proposed words, at most t for each. Conversely a word fitting both hypotheses would force disagreement in at most f coordinates. Thus every k-subset of surviving reports must determine the index in the clean model. The known criterion handles every subset with sum>d. The smallest total is attained by the sorted first k, and any alternative subset with the same smallest total has exactly the same multiset of lengths (it can only exchange tied positions). Therefore there is no additional worse subset at the equality boundary. A failing smallest subset has an actual pair of indistinguishable separable-observer models by the clean sharpness theorem, not just missing interpolation.

## Optimize the cost exactly

In the strict case let U be the sum of the k smallest lengths. The total is at least U+f·ceil(U/k), since each of the other lengths is no smaller than the largest of those k. For k≤d, this expression is minimized at U=d+1. Attain it by distributing d+1 as evenly as possible among the smallest k, then assigning the other f copies of the larger length.

At the equality boundary all the first k lengths are positive multiples of R. If that is possible, divide them by R, distribute d/R as evenly as possible, and restore the scale. Their largest length is exactly R·ceil(d/(Rk)); repeat it for the other f locations. The lower bound is identical. When k>d the all-ones bank works and no bank can cost less than N.

For example at d=6 in characteristic 2, with one wrong probe and three probes total but **no erasure**, k=1 and the best lengths are (6,6,6). With four probes and one wrong report, k=2 and the best bank is (3,3,3,3), costing 12 rather than the 15 obtained by the strict boundary. With five probes, k=3 and the multiple-of-three boundary is impossible; the best lengths (2,2,3,3,3) cost 13. Holding the required fault budget constant while buying more distinct locations need not reduce total precision: two light surviving probes can force a better divisibility pattern than three.

Compare [Frobenius stage-specific budgets](https://github.com/eliottcassidy2000/absolute-shtuka/blob/812cc5e91e0f722f0d4a6a18d10346807885e2ab/sources/project04-positive-characteristic-hidden-index-frobenius-jet-budget.md), where lengths are rounded by the known p-power, [clock slit erasures](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/clock-seam-slit-versus-split-erasure.md), which require retaining the unit of loss, and [parity fault guards](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/fault-tolerant-parity-guards-paired-pascal-fold.md), which count possible mismatches rather than merely surviving labels. This is a local pencil read and not an index transport or global comparison theorem.
