# Many-phase erasure thresholds for merged and genuine triangle banks

This extends the [merged two-phase result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/55085757a7446f17d2f3f6428eb09f5965fd6f05/sources/split-witt-merged-odd-prime-triangle-second-erasure-weight.md), the [genuine two-phase result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/465f194184e56d0d0fee76a287ca916752a86460/sources/split-witt-genuine-odd-prime-triangle-second-erasure-weight.md), and the [ordered many-phase result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0924663e2ed2ea9d27e49517ae3a5cd4166587a4/sources/littlewood-odd-prime-triangle-generalized-erasure-sum-free.md). Let N=p^r for odd p. For k hidden dimensions assume N>=max(40(k+1),4(k+2)^2). The exact generalized weights are:

| Bank | Minimum erasures |
|---|---:|
| proportional rows merged, p>=5 | (3kN−3k²)/2 |
| proportional rows merged, p=3 | (3kN−3k²−4k)/2 |
| only three distinct nonzero roles, unordered inputs | (3kN−3k²−6k)/2 |

The proof gives equality conditions on one common coordinate support S of size k.

## Exact support costs

Write T for the number of ordered additive triples a,b,a+b in S; b for the number of a in S with 2a in S; and a for the number of complete antipodal pairs in S. (The two scalars a and b below are counts, not point labels.) The ordered cost is 3kN−3k²−2k+T. The nonzero diagonal rows occurring in that union number 2k−b. Its unordered antipodal rows number k−a. All surviving ordered nondiagonals occur in reversed pairs.

* For p>=5, projective merging adds nothing to unordered merging. Its cost is (3kN−3k²+T−b)/2. Equality permits doubles but forbids any three distinct names x,y,x+y in S. The correction T−b is nonnegative.
* In characteristic three the two diagonal rows and the unordered antipodal row on each occupied antipodal pair merge into one. There are k−a such pairs and b=2a. The cost is (3kN−3k²−4k+T+2a)/2. Equality requires no additive triples and no antipodes.
* For genuine triangles, remove all 2k−b diagonal rows and all k−a unordered antipodal rows from the unordered bank, giving (3kN−3k²−6k+T+b+2a)/2. Equality again requires no additive triples and no antipodes.

In the merged bank there are no further projective duplicates: a three-name nonzero row has coefficients +1,+1,−1, which fixes the negative role even under scalar multiplication; the only two-name types are the diagonal and antipodal supports already discussed. An antipode-free sum-free set of size at least N/8 is available by projecting to residues strictly between p/3 and 2p/3 and taking one from each surviving antipodal pair. This yields upper bounds in all three cases.

## Reduction of arbitrary hidden subspaces

If the union in one of the physical banks has size at most its proposed minimum, the ordered union has size at most twice that plus 2(N−1). This allows either all omitted diagonal/antipodal rows or all excess preimages of projectively merged classes. In particular its size is at most B=(3k+2)N−3k²−6k for genuine triangles; for the merged banks a tighter estimate applies: at p>=5 the size is at most 3kN−3k², and at p=3 it is at most (3k+1)N−3k²−4k, since the only excess beyond twice the count is at most one per antipodal pair times two. Consequently a uniform upper bound is B'=(3k+2)N−3k².

The ordered majority lemma gives h<=B'/(N(1−2B'/N²))<4(k+1) for every discrepancy representative. Over k+1<=h<4(k+1) the exactly-once lower bound 3hN−6h² is increasing and already exceeds B' at k+1: the difference is N−3k²−12k−6>0. Every class therefore has a representative of weight at most k. As in the ordered case, differences between chosen representatives and their linear combinations have support at most 3k, too small to be a nonzero linear function. The common-gauge hidden space has k pivot coordinates. A nonpivot coordinate that is a nonzero linear functional can be made nonzero with all pivots nonzero because p>2. Hence there is no nonpivot coordinate, and the exact support costs above finish the proof.

At N=243 and k=5, this particular sufficient range is just met: 240<=243 and 196<=243. The ordered budget is 3,560; the merged ternary budget is 1,775; the genuine one is 1,770. This distinction comes from actual report identification and deletion, not a change to the phase space.
