# A sparse modulus-4 clock of exact distance h and packing one

The [Escher-wall clock](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c391b5d7ff6c09334a2350dac974ed145a635597/notes/sparse-clock-escher-wall-unbounded-distance-single-packed-cycle.md) gives the unbounded gap using row loops. A projective arrangement with a marked crossing line gives an **exact** distance instead: for every h≥2 there is a connected bipartite subcubic physical modulus-4 clock with
```
winding-only parity distance h,
edge-disjoint detecting-cycle packing number 1,
fractional packing number h.
```
It has 5·binom(2h,2)+2h physical vertices. Every one of the 2h named detecting cycles has integral winding ±1, so saturation needs no helper. This is a sparse same-clock construction, not a statement about joint vertex-potential distance or cross-prime gluing.

## Paired affine lines, one common marking line

In the real projective plane take 2h lines, arranged in h pairs of parallel affine lines with distinct slopes for distinct pairs. Choose the intercepts so no three lines meet at a finite point. This is elementary: when adding a line of fixed slope, avoid the finitely many intercepts through the intersections of already placed nonparallel lines, and avoid coincident parallel lines. The common marking line L is the line at infinity. Each pair intersects at a different point of L. All other intersection points are away from L.

Turn each four-valent crossing into two trivalent vertices joined by one trunk, assigning consecutive ports in the local cyclic order to each vertex. Away from L choose either legal split in a small disk disjoint from L. At a pair intersection on L, put the two ports on each side of L at their side's vertex; the trunk crosses L once. The rest of the graph does not cross L. Each original projective line is now an embedded simple cycle: at every crossing its opposite ports are connected through the trunk. Every line cycle crosses L exactly once, at the trunk it shares with its parallel mate. Every nontrunk edge belongs to one named cycle, and every trunk belongs to two.

The nonzero mod-two class of the projective plane is detected by odd intersection with L. Thus the odd-crossing simple cycles are pairwise intersecting, as in the Escher-wall argument. Since the split graph is subcubic, two such cycles through the same vertex must share an edge. This blocks packing two, even though the 2h named cycles form a congestion-two bank.

## Turn the mark into a literal clock

Give every original split vertex label 0. At each of the h trunks that cross L, use a fresh four-edge path with labels 0,1,2,3,0 in either orientation. At every other edge use the neutral two-edge path 0,1,0. The local allowed steps are unchanged; the first path has normalized winding ±1 and the second has zero. A simple cycle in the physical graph must traverse whole subdivided paths. Its winding parity is exactly its intersection parity with L. The even path lengths ensure bipartiteness and keep maximum degree three. In particular each named line cycle detects and has winding ±1.

To stop all detecting cycles, one physical edge on each marked trunk suffices: after doing so every permitted cycle uses only zero-winding paths. Conversely a single physical edge belongs to at most two of the 2h named cycles, so fewer than h erasures cannot hit them all. Assigning weight 1/2 to all named cycles is a feasible fractional packing worth h, and the explicit h-edge hitting set bounds any fractional packing above by h. Integral packing stays one by subcubic projective intersection. For winding-only distance the equivalence between erasing all detecting cycles and making a nonzero winding coefficient unreadable is the [sparse normalized-clock potential test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ec77a847930b2779d613313df02ed452cf59088c/notes/sparse-normalized-clock-winding-distance-is-max-cut.md).

For the size count, B=binom(2h,2) crossings give 2B port vertices, 2B original arc edges and B trunks. Replacing all 3B edges by neutral two-paths first adds 3B vertices. Using a four-path instead at h marked trunks adds another 2h, giving 5B+2h. The fractional bound is therefore exact in a family with a square-root separation in ambient clock size.

## Exact contrasts

The [complete-clock disjoint bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/70031b6de9b26be7a8b0d5968dd73aa1c5841cea/notes/complete-marked-clock-disjoint-monotone-cycle-packing.md) identifies packing with seam redundancy; here a congestion-two bank is the correct certificate instead. The [marked vertex/edge erasure frontiers](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e7d254225ab54771cf9e3cee16cc5c5f50cf2663/notes/marked-clock-mixed-erasure-sharp-allocation.md) separate winding from ordinary connectivity, which remains essential here. The [robust Gilbreath cover](https://github.com/eliottcassidy2000/math/blob/a3dc3d6f93fdd79461b5adf8d510cc7ffa7c2c75/research/gilbreath-robust-composite-cover-primorial-laws-for-trace-aliases.md) is a matching analogy for why counting capacity alone needs a realizing assignment; the paired intersections on L provide that assignment in this carrier.
