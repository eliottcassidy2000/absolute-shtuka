# Edge-mark optimum for the full critical face skeleton

The [character-face matching dictionary](https://github.com/eliottcassidy2000/absolute-shtuka/commit/d0722fdff7ca80729a2335f4314f87ddca93301b) says singleton-plus-edge marks attain the maximal scalar order on a face S over an odd prime p precisely when |S|−ν(Γ[S])≤p−1. Put k=p−1 and take all faces of size at most 2k on n≥2k vertices. Then the exact minimum number of additional edge marks for every sufficiently large n (p fixed) is
```
n(n−2k+1)/2 .
```
The n singleton marks are additional to this displayed edge count. For p=3 the formula holds for every n≥4, and the complements of all optimal edge-mark graphs are exactly disjoint unions of cycles of length at least four.

## Matching and exact complement obstructions

A face of size 2k must have a perfect matching. Conversely extend a smaller face S to a size-2k face; a perfect matching there leaves at least |S|−k edges internal to S. Thus the condition on the whole skeleton is exactly that every induced 2k-vertex subgraph of Γ have a perfect matching.

Let H be the graph of omitted edges. By [Tutte’s factor theorem](https://doi.org/10.1112/jlms/s1-22.2.107), the exact forbidden (not necessarily induced) subgraphs of H are all complete multipartite graphs with j+2 positive odd part sizes summing to 2k−j, for 0≤j≤k−1. In one direction, a Tutte witness deletes j vertices and leaves at least j+2 odd components (the parity of the whole 2k-vertex graph forces the excess to be even). Absorb even components into odd ones and combine odd components three at a time to leave exactly j+2 odd blocks. All edges across the blocks are omitted. Conversely extend any such multipartite subgraph by j vertices and delete those j vertices; each odd block leaves at least one odd component in Γ, violating Tutte's condition.

In particular the omitted graph has maximum degree at most 2k−2, since a star with 2k−1 leaves would isolate its center inside a 2k-face. This gives the edge lower bound. If H has degree at most 2k−2 and girth at least five, it is feasible: for j≥1 the displayed complete multipartite obstruction would contain a triangle, and for j=0 it would contain a 4-cycle unless one side were a singleton, in which case the degree bound suffices. Take H regular of degree 2k−2 and girth at least five. For fixed even degree such graphs exist for every sufficiently large n by [Wormald’s short-cycle asymptotics](https://www.sciencedirect.com/science/article/pii/S0095895681800226), so the lower bound is sharp.

For p=3 the only forbidden graphs in the list are a triangle and a three-leaf star. A feasible H is therefore exactly a triangle-free graph of maximum degree two. To maximize omitted edges make it 2-regular, proving both the formula and the optimizer classification down to the tetrahedron n=4. On a single tetrahedron this chooses a perfect matching as the marked edges, in agreement with the two-opposite-edge test.

## Explicit instances

For any fixed k≥2 put d=2k−2 and choose prime q≥d. In an affine plane over F_q, select d abscissas and d slopes, taking all points over those abscissas and all lines of those slopes. The bipartite incidence graph has 2dq vertices, is d-regular, and has no 4-cycle because two distinct points determine at most one nonvertical line. This supplies explicit equality cases (and disjoint unions supply multiples of their sizes).

For p=5 one can instead take the incidence graph of the projective plane over F_5: 31 points, 31 lines, degree six and no 4-cycle. Omit its 186 incidence edges from the 62-vertex complete graph. The remaining **1,705** edge marks are globally minimal for all faces up to size eight. The same count proves optimality even among edge sets with no incidence construction.

This connects a scalar integral budget to a forbidden-subgraph and matching problem. It does not infer a projective Lean lift or absolute shtuka.
