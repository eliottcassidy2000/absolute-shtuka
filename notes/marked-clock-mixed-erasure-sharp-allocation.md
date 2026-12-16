# Mixed erasures in a marked clock: exact frontiers and optimal allocation

In the [complete marked clock](https://github.com/eliottcassidy2000/absolute-shtuka/blob/98d76ddcc8a90b25a3f932c04fb6dabe79021fb5/notes/heraclitus_marked_clock_sharp_slit_erasure_threshold.md), each label class is a clique and adjacent classes have all cross edges. With prescribed vertex- and edge-erasure budgets, the exact attack has two frontiers. A balanced mechanical allocation of a fixed total number of vertices maximizes **both** frontiers at once. This is a comparison-graph result, not a shtuka gluing theorem.

## Exact frontiers for a fixed layout

Write M≥3 for the number of classes, n_i>0 for their sizes, m=min_i n_i, and δ=min_i(n_(i−1)+n_i+n_(i+1)−1) for minimum degree. First erase at most v vertices, then count erased edges among the surviving vertices only. If v≥m, an entire label can disappear and no edge erase is needed to kill winding. For 0≤v<m, define
```
L(v) = min_i max(n_i,n_(i+1)) · (min(n_i,n_(i+1))−v).
D(v) = δ−v.
```
The least edge budget that can kill a simple unit-winding cycle is L(v). The least that can kill a named-row basis (equivalently the target lattice in this model) is min(L(v),D(v)). These are also exact if the adversary has to use precisely v vertex erasures.

Indeed, after deleting vertices the remaining comparison graph is still complete on its reduced nonempty classes, so the published slit theorem applies. A seam of original sizes a≤b loses x and y vertices with x+y≤v. Its size cannot fall below b(a−v): at fixed t=x+y the product (a−x)(b−t+x) is concave in x, and the smaller endpoint value is attained at x=t. Delete all v vertices from the smaller side of a minimizing seam and slit that survivor seam, attaining the bound. Minimum degree falls by at most v; to attain δ−v, delete v neighbors of a minimum-degree vertex (one adjacent class contains enough), then isolate it by edge erasures. Taking the minimum is legitimate even if the two minimizing vertex banks are different: either attack alone suffices to kill a named basis.

For equal class size q and 0<v<q, optimum winding-killing banks are exactly the full slit after deleting all v vertices in one endpoint class. This gives **2M·binom(q,v)** distinct named mixed banks. In fact a targeted seam can attain q(q−v) only if x+y=v and xy=0, and the pure edge equality theorem distinguishes full slit from a split repaired by an internal edge.

## Optimal class sizes at fixed total N

Write N=Mq+r with 0≤r<M. If v≥q, no allocation can resist the vertex budget alone. For v<q the best possible frontiers are
```
max L(v) = (q+[2r≥M])·(q−v)
max D(v) = floor(3N/M)−1−v.
```
The same allocation attains both:
```
n_i = q + floor((i+1)r/M) − floor(ir/M),  i=0,…,M−1.
```

For the upper bound, the overall average adjacent sum is 2q+2r/M. Some adjacent pair has sum ≤2q if 2r<M, or ≤2q+1 otherwise. For fixed sum s, the maximum of (s−a)(a−v) with a≤s/2 is at the most balanced integral pair. This gives the first bound. The average triple sum is 3N/M, giving the second. The displayed mechanical word has each adjacent or triple window sum either the floor or the ceiling of its corresponding average, including windows crossing the origin. Entries are q or q+1. This attains the claimed seams and degrees simultaneously, hence also maximizes the smaller lattice frontier.

## When vertices and edges have one joint price

Give a removed vertex price c>0 and a removed surviving edge price one. There is always a cheapest destructive bank that uses only vertices or only edges. Extend either frontier E(v)=L(v) or E(v)=min(L(v),D(v)) to v=m by zero. It is the minimum of affine functions on [0,m] and therefore concave; at m a seam on a smallest class already gives zero. Then c v+E(v) is concave too, with a minimum at an endpoint. Thus the mixed tradeoff matters for two independent resource budgets, but does not improve the best attack under a single linear price. This does not claim that mixed minimizers never tie the endpoints.

## Checks and reuse

Enumerating 29,656 feasible labeled allocations with 3≤M≤6, M≤N≤M+12, and 0≤v<floor(N/M) checked both optima and their simultaneous realization. The proof does not depend on those bounds. The [resource separation behind the circulation–Steiner formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fb70d7aa2d2a9329ca4d8aac0c3104056eb47e44/notes/unit-clock-repair-circulation-and-steiner-cost.md) suggests keeping separate certificates for existence and physical cost. The [erasure-prefix winding model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c1781211a6dbb46d924e257904188e5aa3ae92b0/notes/joint-clock-erasure-prefix-and-bounded-winding-fibonacci-cost.md) shows that which mark is removed can matter even when total cost is small. Here the [coherence-vs-cost atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/README.md) motivates checking that one actual allocation attains both separate budgets. The key is balanced windows, not a claim that arbitrary partial comparison graphs can be completed at that cost.
