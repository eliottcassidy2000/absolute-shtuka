# Ordered odd-prime triangle erasures: the sum-free hierarchy

Let V=F_p^r, p odd, N=|V|; phases are functions with g(0)=0 modulo linear functions. A report is g(x)+g(y)−g(x+y) for each **ordered** pair (x,y). The minimum erasure budget to conceal a k-dimensional subspace of phases is

    d_k = 3kN − 3k² − 2k

provided N>=max(24k, k²+4k+3). Equality holds exactly for the span of individual point changes on a k-element sum-free subset of V−{0}. Here sum-free excludes both a+b=c for distinct summands and a+a=c. This extends the [second generalized weight](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b406f4d219b052319d026b6874105622f87a5fd9/sources/split-witt-odd-prime-triangle-second-erasure-weight.md), whose sharper small-order range still applies for k=2.

## Exact cost of a coordinate subspace

For a set S of k nonzero points, take the span of point changes supported on S. Erase precisely the union of its nonzero reports. Each role x, y, x+y lies in S on kN rows, and each two-role intersection has k² rows. Their triple intersection counts T(S)=#{(a,b) in S² : a+b in S}. Inclusion-exclusion gives 3kN−3k²+T(S). We must remove the 2k rows (x,0) and (0,x) with x in S where two roles cancel. No others cancel identically: three distinct nonzero names have separate coefficients; x=y contributes 2 at one name, nonzero at odd primes. So the exact cost is

    3kN − 3k² − 2k + T(S).

A sum-free set of the needed size exists: project onto F_p and use residues strictly between p/3 and 2p/3 in their representatives in [0,p). Their pairwise sums modulo p avoid the interval, and the preimage has at least N/4 elements. This proves the upper bound.

## No noncoordinate competitor in the stated range

Suppose a k-dimensional hidden space has union size at most U=3kN−3k²−2k. Every phase then has individual weight at most U. The [majority repair lemma](https://github.com/eliottcassidy2000/absolute-shtuka/blob/664ef588335336f77906d8a9f65f56b287761ea8/sources/split-witt-odd-prime-triangle-distance-sharp.md) gives a representative of support h<=U/(N(1−2U/N²))<4k, as N>=24k. A support h forces at least 3hN−6h² failed reports by counting exactly one discrepant role. For k+1<=h<4k this lower bound is increasing in h (all h<N/4) and is already greater than U at h=k+1: the difference is 3N−3k²−10k−6>0. Thus every class has a representative of support at most k.

These representatives share a linear gauge: a linear combination of two selected representatives and the negative of the selected representative of that class has support at most 3k. A nonzero linear function has support N(1−1/p)>3k, so this difference must vanish. The same check gives uniqueness. We now have a k-dimensional vector space of functions, all of support at most k.

Choose k pivot coordinates for a systematic generator of this space. If any other coordinate participates, it is a nonzero linear form in the pivot values. Over an odd field it cannot vanish on every element of (F_p^*)^k: fix the other pivot values and vary one with nonzero coefficient between two choices. So some vector would be nonzero on all pivots and on the extra coordinate, contradicting the weight cap. The space must therefore be an entire coordinate space on k points, and the exact cost above finishes both the bound and the equality classification.

For N=127 and k=8 the hypotheses as stated do not apply (they require N>=192); for N=243 and k=8 the exact budget is 5,624. All counts are ordered, including duplicate readings. Projectively merging physical reads changes the hierarchy. This is reconstruction inside one finite prime alphabet, not arithmetic descent across primes.
