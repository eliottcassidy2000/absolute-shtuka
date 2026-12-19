# Sparse noisy rectangle banks: exact distance and punctures

The [full four-cycle bank](https://github.com/eliottcassidy2000/math/blob/c8d306884503539266e75dd9167f1b5087996888/research/ternary-cap-one-lattice-charts-chordless-cycle-reconstruction.md) separates switching classes by Hamming distance (r−1)(s−1). Here the support is complete, and each chosen marked rectangle produces one sign bit. This applies both to the ordinary ternary rank model and to the all-odd mod-four sign sheet. It is not a statement about the Lean growth action.

## Replace complete pair sets by two connected graphs

Let G be any connected graph on the r row labels and H connected on the s column labels. Read only the rectangles in E(G)×E(H). The bank is injective on switching classes and has exact minimum Hamming distance **λ(G)λ(H)**, where λ is edge connectivity.

Encode the difference of two charts by a binary array. For each row edge ij, compare its row XOR to the constant words. If every such XOR is constant, connectivity lets us switch every row to one common row and then empty the chart by column switches. Otherwise the row vectors modulo constants partition into at least two classes; the edge cut of any one class has at least λ(G) edges. Each of those row edges gives a nonconstant column word, so at least λ(H) of its column edges report one. Conversely the indicator of the product of two shores of minimum cuts marks exactly λ(G)λ(H) rectangles, giving equality. This determines the adversarial budget: 2e+f must be strictly smaller than the distance, where e is the number of wrong bits and f the number of erased reads.

## Cyclic banks: exact loss from dropping physical reads

Use row and column cycles, with r,s≥3, so the full cyclic bank reads rs rectangles instead of binom(r,2)binom(s,2), with distance four. The response arrays have even parity on each line: XOR all row edges or all column edges around the corresponding cycle. The even-line arrays have dimension (r−1)(s−1), equal to the switching chart dimension, and the bank is injective. Thus this is the entire binary cycle space of a complete bipartite graph on the two sets of *read-edge labels*.

Let F be the deleted rectangle positions, as edges of this read-label graph. If F contains a cycle, some nonzero response is lost entirely. Otherwise contract the forest F, retaining loops and parallel edges. The punctured distance is the girth of the contracted multigraph. Indeed a nonempty even subgraph projects to a nonempty even subgraph after contraction, so contains a retained cycle. Conversely lift any simple quotient cycle by joining its two incidences through the unique path in each contracted tree. The lifted cycle uses exactly those retained edges. Loops and doubled edges count as cycles of length one and two.

Consequently zero or one omissions give distance four or three, respectively. With at least two omissions in a forest, any two deleted entries lie together in some rectangle, so the distance is at most two; it is exactly two iff every forest component is a star. A nonstar tree has a three-edge path, closed by one retained edge, whereas a star forest has no odd path of length three between opposite shores and hence produces no loop. Distinct retained graphs after contraction may have two-cycles.

* For one arbitrary wrong report, **rs−1** reads are necessary and sufficient **within the cyclic bank**. To decode, fill the one omitted bit both ways and test the row and column syndromes for zero or one flipped entry; at most one candidate chart works.
* To detect a wrong report without correcting it, exactly **rs−r−s+2** reads suffice and are necessary within this bank. Omit two disjoint stars spanning all read labels (choose one center on each shore). No one star spans both shores for r,s≥3, so a star forest cannot omit more than r+s−2 positions.
* Without noise, omit a spanning tree to leave exactly (r−1)(s−1) readings. This is the same dimension as the rooted complete-bank chart but gives a different physical selection.

The marked read graph is distinct from the original support graph: the former tracks pairs of row and column indices actually tested, while the latter is the orientation block. This parallels the [archived noisy rook probe banks](https://github.com/eliottcassidy2000/math/blob/142915adc449df653d48ea8bb8745eb52c6fe1ae/05-knowledge/results/nemenyi_opposite_observer_optimal_noisy_rook_probe_banks_20261212.md), where the observer's physical graph, not just the carrier's labels, determines its noise tolerance.

An exhaustive check of all 70,144 omission masks on 3×3, 3×4, and 4×4 read grids gives the following counts by distance (0,1,2,3,4): (184,225,93,9,1), (2240,1500,343,12,1), and (49391,14704,1424,16,1), respectively. To reproduce, enumerate binary upper-left (r−1)×(s−1) arrays, fill the last row and column by even parity, and take the least retained weight over nonzero arrays for each mask.
