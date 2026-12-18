# Nine fixed quartets suffice for one wrong report on six marks

For six named marks, with a symbol consisting of the two signed cross-ratio valuations of one quartet, the exact minimum number of fixed, distinct quartet reports is
```
required distance    3        4        5        6
minimum reports     9       11       14       15
number of optima   430       90       15        1
```
For example, one wrong report needs nine quartets; one wrong and one erased needs eleven; two wrong reports need fourteen. Lower bounds are for actual split depth data (at p>=6), not arbitrary linear codewords.

Represent each kept quartet by its complementary edge in K_6. In the [full signed register](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4f0480e1b501ea4f64167bb6ab7d5e00bcf9f992/sources/split-witt-full-quartet-register-exact-fault-distance.md), a difference of a single bracket pair is visible exactly on the quartets containing that pair. Thus every four-vertex induced subgraph of the kept graph must contain at least the required distance d edges. This is necessary on actual split banks by the isolated-pair realization.

It is also sufficient for the table's sizes. The only differences of support below nine in the full register are single-pair differences of support six. To see this, if no deletion is zero, the earlier double count gives nine. If some deletion is zero, the five star weights are grouped by equality: the 4+1 profile is the single pair, and any other nonconstant profile has at most one monochromatic triple out of ten. Hence a non-single-pair difference retains at least 9-(15-m)=m-6 reports in a kept set of size m. For the displayed optimal sizes this is at least d.

## Small graph checks and replay

For d=3 no eight-edge graph works. For such a graph, deleting a vertex pair i,j leaves at least three edges only if deg(i)+deg(j)-1_(ij is an edge)<=5. A vertex of degree 4 bounds the degree sum by 4+4*2+1=13, and degree 5 gives at most 10, both below 16. Otherwise at least four vertices have degree three. Each two of them must be adjacent, so they form a K_4 and have no edges to the other two. There are then at most seven edges. A smaller feasible graph could be augmented to eight, so none exists.

For d=4 the complement of the kept graph has at most two edges on any four vertices. In particular its maximum degree is at most two, and it has no triangle or path of length three. Its components have at most three vertices and at most two edges, so it has at most four edges; two disjoint 3-vertex paths attain four. For d=5 any two omitted edges fit together inside some four-vertex set, so at most one can be omitted. For d=6 all edges are kept.

The following standard Python replay checks all optimal counts and the d=3 existence. Bit positions are the lexicographically ordered edges; the first d=3 witness is mask 4060.
```python
from itertools import combinations
E = list(combinations(range(6), 2))
four = [set(V) for V in combinations(range(6), 4)]
tests = [sum(1 << i for i,(a,b) in enumerate(E) if {a,b} <= V)
         for V in four]
best = {d:(16,0,None) for d in range(3,7)}
for M in range(1 << 15):
    k = M.bit_count()
    d0 = min((M & T).bit_count() for T in tests)
    for d in range(3, d0 + 1):
        n, ct, w = best[d]
        if k < n: best[d] = (k,1,M)
        elif k == n: best[d] = (n,ct+1,w)
assert [best[d][:2] for d in range(3,7)] == [(9,430),(11,90),(14,15),(15,1)]
```
The reconstruction target is the marked split depth data and hence its exponential charge. This does not extend the split model to arithmetic gluing.
