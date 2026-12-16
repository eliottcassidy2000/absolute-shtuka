# Sparse winding-only fault distance already contains Max-Cut

The [complete marked clock](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8c312902a7214fdbc90c927ffc89331ebdd901df/notes/complete-clock-normalized-carry-edge-code-exact-fault-decoder.md) has a sharp winding decoder from its disjoint cycle packing. On general marked clocks those are no longer equivalent. Winding-only distance over F₂ is NP-hard to compute, even for connected, bipartite, subcubic physical graphs with saturated integral winding and clock modulus **4**. In this statement vertex potentials are arbitrary nuisance parameters; we do not claim hardness for the joint minimum distance. Separating the nuisance from the desired mark is the observation-layer distinction in the [exact versus noisy trace atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md).

## An exact hitting formulation

Give each physical edge its normalized integer carry k_e=(step_e+λ_u−λ_v)/M, then reduce. Reports have form δx+h k. Over any field the distance between distinct winding values is
```
d_w=min_x |supp(k+δx)|.
```
Scaling by the nonzero difference in winding values justifies using a single representative k. The code restricted to winding zero has distance λ(G), the ordinary edge connectivity; the joint distance is min(λ(G),d_w).

Equivalently d_w is the fewest deletions hitting every cycle of nonzero reduced winding. The support of k+δx clearly hits each such cycle. Conversely, if all remaining cycles have zero reduced winding, assign the negative of k's path integral on a spanning tree of each component; path independence on all remaining edges gives k+δx=0 there. Thus winding alone can be decoded against e wrong reports and s flagged erasures exactly when 2e+s<d_w in the worst case; the distance statement does not give an efficient decoder. Cycle packings yield lower bounds on d_w, not necessarily equality.

## Four edges per Max-Cut constraint

Given a simple graph H, replace each edge by an internally disjoint path of length four, with oriented labels 0,1,2,3,0. All original vertices have label 0. The physical graph G is bipartite, even if H is not, and has maximum degree max(2,Δ(H)). The net carry of one path is 1. For fixed endpoint potentials in F₂, its four reports can all be zero iff the endpoints differ; otherwise they must contain at least one 1 and can be made to contain exactly one. The three internal potentials are private to that path, so all such minima are achieved at once. Therefore
```
d_w(G) = |E(H)| − MaxCut(H).
```
Use the cubic version of [Garey, Johnson and Stockmeyer's simple Max-Cut theorem](https://www.math.ucdavis.edu/~deloera/MISC/LA-BIBLIO/trunk/JohnsonDavid2.pdf). If H is disconnected, connect the components by subdividing an edge in each as needed and joining via bridges, or use this explicit simpler device at the physical stage: connect the components' fresh subdivision vertices with a tree of zero-winding paths, providing at most one new attachment per chosen degree-two vertex, and choose labels on a path to accommodate its endpoints. All the bridges can be gauged to zero by component shifts; preserve physical bipartiteness by choosing the connecting path parity to fit the physical bipartitions. Finally attach a separate monotone four-cycle by a bridge to a fresh degree-two vertex. Its winding one gives integral saturation, and it adds exactly one to d_w. These additions preserve maximum degree three and have constant or linear size. Decision d_w≤T is in NP by the potential certificate, so the stated sparse decision version is NP-complete.

## A small concrete packing gap

Take H=K₄. Its maximal cut has four edges, giving d_w=2 on the four-subdivision. The only simple reduced-odd cycles come from triangles of K₄; any two share an edge. Thus the packing number is just one despite distance two, on a bipartite physical clock. The four-subdivision itself is saturated: orient each original edge from smaller to larger label in an arbitrary total order, and an oriented triangle traverses two forward paths and one reverse path, so it winds one. A chain of copies joined by bridges adds these packing and distance numbers, giving an additive gap as large as desired. The reduction identity was checked by enumerating every graph on four original vertices, all endpoint assignments, and all internal path potentials.

This computation takes normalized carry before reduction at a prime dividing M. If steps are reduced before normalization, the winding direction is a vertex difference and the entire Max-Cut interaction disappears.
