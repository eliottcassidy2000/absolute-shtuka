# Two wrong reports already restore a genuine feedback advantage

For an unknown binary two-plane in F₂^d, d≥4, the exact fixed cost with two wrong reports is 2N−S_d, where N=2^d−1 and S_d is the maximum four-sum-free set of nonzero vectors. The [one-error adaptive theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1b60f2c42c6c96bcacc69cca559db1a9eb77ab43/research/euclid-witt-two-plane-one-error-adaptive-all-dimensions.md) shows no feedback gain at one error. At two errors the exact adaptive cost is
```
N + (2^(d−1)−2) = 3·2^(d−1)−3.
```
This is already a strict improvement in every d≥4. In F₂⁴ it gives *exactly 21* instead of the fixed 24.

## Read once, then use the shape of the received support

First query every nonzero point once. A true answer word has weight three; two distinct true words differ on at least four points. If a candidate is within distance zero or one from the received word, it is unique among the radius-two candidates by the triangle inequality.

Otherwise every candidate lies at distance exactly two, so **no wrong report remains** on any compatible explanation. The support S of the received yes answers now has odd cardinality 1, 3, or 5. Distinguish its geometry:
- |S|=1: every candidate is a plane through the marked point a of S. There are 2^(d−1)−1 such planes, with all the other nonzero points partitioned into pairs {b,b+a}. A query on one representative names exactly one candidate. Ask one per pair except a last one inferred by elimination. This costs at most 2^(d−1)−2 clean reads.
- |S|=3: each candidate contains exactly two of the three marked points, and those two determine it. There are at most three candidates. Any two remaining candidates differ somewhere, giving a clean distinguishing query; at most two reads suffice.
- |S|=5: each candidate is a plane contained in the support. If two exist they share a nonzero point (disjoint ones would use six points); their span is three-dimensional and the five sites now lie in it. In the seven nonzero sites of that span, deleting two sites leaves exactly two plane triples, since each deleted site hits three triples and both hit one common triple. Thus the clean suffix costs at most one read.

This proves the upper bound. Within strategies that insist on the full first sweep, the bound is sharp: a single-yes transcript leaves the plane-through-a candidates with zero additional errors, and each clean read away from a names at most one of them. The next argument rules out any better adaptive strategy, without a prescribed sweep.

## Matching lower bound: answer the very first query truthfully

Whatever nonzero point a the algorithm queries first, answer yes and restrict the target to the 2^(d−1)−1 planes containing a. The entire two-error budget is still unspent for every candidate. A later query at a is constant; every other nonzero query names precisely one of these candidates via its pair {b,b+a}. Thus the residual problem is exactly the [noisy line/singleton search](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2bdf6d1d0aebc45c2d88f210072b1203e8d897ba/research/weil-witt-line-fixed-adaptive-errors-erasures-exact-gap.md), whose two-error adaptive budget is 3Q−1 for Q candidates. The first yes adds one read, so the lower bound is 3Q = 3·2^(d−1)−3, as claimed. If the algorithm starts with a zero-vector query, that query is uninformative and cannot improve the bound.

The same lower bound with t errors is (t+1)Q. It need not be sharp for other t: the single-error theorem gives a stronger bound when d≥4. With flagged erasures the exact two-error adaptive budget is 3Q+e: retry each erased query for the upper bound and allow the adversary to erase the first e reads for the lower bound.

The strict fixed gap follows since S_d≤sqrt(2N)+1 by distinct pair sums (and S_4=6); equivalently N+1−S_d>2^(d−1)−2 for d≥4. In particular even at the smallest noisy case the gain reappears once there are two errors, unlike the one-error case. Flagged erasures can be retried immediately, adding one per erasure to this upper bound.

Archive lenses: [rooted perspective](https://github.com/eliottcassidy2000/math/commit/4a4913a5531c24b8aa9029a97034142a98e39cfb) explains why a marked point turns the unresolved planes into disjoint pairs; [quartic tournament bands](https://github.com/eliottcassidy2000/math/commit/1020290c773140d35b856b52127bd799516b55da) distinguish the four-point intersecting conflict from six-point disjoint conflicts; [read repair and coherence](https://github.com/eliottcassidy2000/math/commit/9f052ff5326c397f2ad4acab752b682d805f5923) motivate spending the second budget only after identifying the actual obstruction. This is local read complexity, not a global shtuka construction.
