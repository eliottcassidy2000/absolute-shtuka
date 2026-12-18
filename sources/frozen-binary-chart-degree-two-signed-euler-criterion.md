# A signed Euler test for degree-two frozen unit gluing

The [hypergraph encoding](https://github.com/eliottcassidy2000/math/blob/bf51d2730aacb658dcf45b64fbbfab50d81c07af/research/frozen-unit-binary-chart-hypergraph-coloring.md) shows that binary frozen-unit gluing can be NP-complete. There is a complete linear-time test in a sparse but signed case: each movable coordinate occurs in at most two cofactor rows. Every binary chart that asks only for unit tests of odd row parity then glues at height one, regardless of the row arities. The more general mixture of unit and exact-zero tests has one explicit Euler obstruction.

Let C have entries 0,±1, with at most two nonzero entries in each column after separating the coordinate tests. Fix the binary chart a and insist on the smallest possible lifts: x_j∈{−1,+1} if a_j=1 and x_j=0 otherwise. These bounds can themselves be enforced by named coordinate tests. Require (Cx)_i∈{−1,+1} when (Ca)_i is odd and (Cx)_i=0 when it is even. Then:

* Delete inactive columns. Take one vertex for each cofactor row and one edge for each active two-entry column; mark each end by its coefficient sign. For an active one-entry column, add a private free leaf as the other endpoint with coefficient +1. Zero columns do not matter.
* Every connected component with an odd-degree vertex is feasible.
* A component with all degrees even and E edges is feasible **exactly** when the product of its incidence signs equals (-1)^E. This is the only obstruction. Free leaves necessarily have degree one, so do not complicate the all-even test.

## Proof and algorithm

For any edge choose its coordinate sign x_e; its contribution at an endpoint v is the marked sign c_(v,e) times x_e. At an even row the contributions must come in equal positive and negative counts, and at an odd row they must differ by one. In an all-even component every vertex is constrained. The product of all the contributions must be (-1)^E, because exactly E of the 2E incidences are negative. On the other hand, the chosen x_e occur twice in that product. This proves necessity.

For sufficiency take an Euler tour of an all-even component. Along the tour, choose the first edge sign arbitrarily and choose every following sign so that the incoming and outgoing contributions at their shared vertex are opposite. The sign of the first edge after one full circuit would be multiplied by (-1)^E times the product of the original incidence signs: the same criterion is exactly closure. Therefore each pair of incidences selected by the tour cancels. An isolated row without incidences is already balanced.

In a component with odd vertices, pair those vertices arbitrarily and join each pair by one dummy edge, with its two marked signs initially free. The augmented component is Eulerian. Choose one dummy incidence sign last so that the closure criterion holds, and find an Euler signing as before. Erase the dummy edges. Each original odd row loses exactly one incidence and has residual sum ±1; all original even rows still sum to zero. A free leaf need not be tested. These operations take linear time in the incidence graph plus the row list.

## Consequences and exact boundary

For nonnegative cofactor signs the all-even obstruction is just an Eulerian component with an odd number of edges. The triangle of degree-two rows is the smallest example. If every tested row has odd marked parity, every nonempty component has an odd vertex unless there are only free vertices, so there is no obstruction. Thus a 3-uniform hypergraph in which each vertex occurs in at most two edges always has a height-one frozen lift, explicitly computed by the Euler tour. The Fano obstruction uses three appearances per column and lies immediately beyond this tractable occurrence bound.

The sign product is invariant under flipping the sign convention at any even-degree row or reversing both incidence marks of one column. It is therefore a closed-component compatibility invariant, not an artifact of how individual anchors are oriented. As in the hypergraph construction, every nonzero cofactor row here is primitive and can be realized by an integral basis of its saturated kernel; with one coefficient ±1 the frozen coordinates can be chosen from 0,±1. This is a theorem in the frozen lattice comparison model, not a criterion for actual absolute-shtuka sections.
