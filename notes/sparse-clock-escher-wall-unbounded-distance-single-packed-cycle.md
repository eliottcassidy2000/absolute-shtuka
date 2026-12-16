# A sparse marked clock can need arbitrarily many erasures although only one detecting cycle packs

**Proved explicitly.** The [four-subdivision reduction](sparse-normalized-clock-winding-distance-is-max-cut.md) transfers the classical Escher-wall obstruction into the normalized marked-clock setting. There are connected, bipartite, subcubic physical clocks of modulus 4, with integral winding saturated, whose parity-winding distance is at least h/3 and whose edge-disjoint detecting-cycle packing number is **exactly one**. The clocks have O(h²) vertices. Thus no function of the packing number alone bounds the adversarial winding-only distance. This is the opposite of the [complete-clock packing equality](complete-marked-clock-disjoint-monotone-cycle-packing.md); no joint vertex-potential or cross-prime claim is made.

## Explicit Möbius carrier

Take h>=4 even. Use the h-by-h grid with columns and rows numbered 0,…,h−1, and glue the two vertical sides as a Möbius band: add the seam edges from (h−1,j) to (0,h−1−j). Its ordinary grid edges flip checkerboard parity; seam edges preserve it because both grid dimensions equal h. Thus the parity of the length of any cycle is its number of seam crossings modulo 2. Such an odd cycle represents the nonzero class in the Möbius band, and after capping the boundary with a disk it represents the unique nonzero class in the projective plane.

Make the base graph subcubic by splitting each grid vertex into two port vertices joined by a two-edge path. Attach the north and east ports to one side, south and west to the other, with missing boundary ports omitted. These are consecutive ports in the local rotation, so the replacement is planar inside a neighborhood of the vertex and preserves the embedding in the band. The two ports can keep the original checkerboard color, with the connector's interior vertex opposite. Thus the same odd-cycle/crosscap criterion holds in the subcubic graph itself.

Two nonzero mod-two classes in the projective plane have intersection number one, so any two embedded odd cycles meet. Equivalently a one-sided core cuts the projective plane to a disk, where a second nontrivial loop cannot lie disjointly. Since the graph is subcubic, two cycles meeting at a vertex must share an edge there. Hence its edge-disjoint odd-cycle packing number is at most one. This is the standard Escher-wall mechanism, as discussed in [Gollin et al., group-labelled cycles](https://link.springer.com/article/10.1007/s00208-025-03293-5).

## A large bank with small overlap

For every row j, use an odd loop with its vertical return in column j:
1. From (j,j) travel right in row j to the seam.
2. Cross the seam once, into row h−1−j, then travel right to column j.
3. Return vertically within column j. Route through the appropriate split ports at each corner.

The loops are simple and one-sided. Each horizontal or seam edge is used by at most two of the h loops (only the loops from a row and its reflected row can use that row); each vertical edge is used by at most one (each return column is unique). Each split-connector edge is used by at most three, since at a grid vertex there can be at most two horizontal histories and one vertical history. Consequently any edge set hitting all odd cycles hits these h loops with no more than three marked loops per edge, and has size at least ceil(h/3). Taking only one row from each reflected pair gives h/2 odd loops with congestion at most two instead. Thus the integral packing is one but even a congestion-two bank is unbounded. Deleting the h seam edges always suffices, giving the upper bound h.

## Four-step transfer with no extra detecting cycle added

Orient each edge of the base graph and replace it by a fresh path with cyclic labels 0,1,2,3,0 in that direction. The physical graph is bipartite because all old edges are replaced by paths of even length, and its maximum degree is three. Every simple physical cycle uses whole subdivided edges, so its normalized winding modulo two is exactly the base cycle's parity. This preserves the packing number; a physical erasure set projects to a hitting set no larger than itself. Conversely one physical erasure per selected base edge realizes any base hitting set. The winding-only fault distance therefore satisfies

    ceil(h/3) <= d_w <= h,      packing = 1.

Saturation needs no extra ring: choose the orientations on one of the h marked odd loops so that the number aligned with its traversal exceeds the number reversed by exactly one. The new physical loop then has signed winding one, and orientations elsewhere cannot undo it. The detection parity of every loop is unchanged by any of those choices.

There are h² grid vertices, three split vertices per original vertex, and at most three new subdivision vertices per subcubic edge. Thus the family has a distance-to-packing gap of order at least the square root of its physical size. The result concerns reduction modulo two after integral normalization, not reduction of the raw steps.
