# All optimal noisy quartet banks on six names

The [optimal budgets](./split-witt-six-mark-optimal-noisy-quartet-banks.md) are 9 reports at distance 3, 11 at distance 4, and 14 at distance 5. Here are all extremizers up to relabelling, where the edge ij encodes the quartet *omitting* i,j.

| Distance | Number of reports | Graph types | Number on six named vertices |
|---|---:|---|---:|
| 3 | 9 | K₃,₃; triangular prism; pentagon plus a hub joined to four rim vertices | 10+60+360=430 |
| 4 | 11 | Complement of two disjoint 3-vertex paths | 90 |
| 5 | 14 | Complete graph minus an edge | 15 |

By the [second-distance theorem](https://github.com/eliottcassidy2000/math/blob/8d475de59912a31a575770dc92e8014a48b76499/research/heraclitus-signed-quartet-code-second-distance.md), all full-register differences other than a single changed pair have weight at least 9. With m kept positions they still have weight at least m−6, which suffices at m=9,11,14 for the respective target distances. Pair differences are realized locally and read exactly m−d(i)−d(j)+1_(ij an edge) times. This proves the sole remaining condition on each graph.

For m=9 it is d(i)+d(j)−1_ij≤6. Maximum degree at most 3 forces a cubic graph, whose complement is a 2-regular graph on six vertices: either one hexagon or two triangles. These give the prism or K₃,₃. A vertex of degree 4 must be unique, and any degree-3 vertex must neighbor it. Because degrees sum to 18, its four neighbors all have degree 3 and the remaining vertex has degree 2. Removing the hub leaves the 5-cycle. Degree 5 cannot occur: all other degrees would be at most 2, too few. The three graph automorphism groups have orders 72,12,2 respectively.

For m=11 work in the omitted four-edge graph. Deleting any pair of vertices there must remove at least two edges. Two isolated vertices would violate this; one isolated vertex would require each of the other five to have degree at least two, impossible. No two degree-one vertices can be adjacent. The only possible degree lists with all positive degrees are (3,1,1,1,1,1) and (2,2,1,1,1,1). The former cannot serve all five leaves; the latter forces the two paths. Its automorphism group has order 8. For m=14 every graph missing a single edge works by the full distance-6 bound.

I checked the classification over all 2^15 labelled sub-banks by testing for every vertex pair the number of retained edges disjoint from it. The count is for signed local quartets, not unrestricted auxiliary-prime probes or arithmetic gluing.
