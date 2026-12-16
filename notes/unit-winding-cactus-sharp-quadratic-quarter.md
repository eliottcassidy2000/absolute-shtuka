# Unit winding on a cactus has sharp quadratic coefficient one-quarter

This sharpens the [quadratic winding family](https://github.com/eliottcassidy2000/absolute-shtuka/blob/02a310bf9ae65e05bbde5322dc894d24ccd97099/notes/marked-winding-saturation-versus-quadratic-repair-length.md) in the same marked-clock model. A cactus means any two distinct simple cycles share at most one vertex. On an M-clock with N vertices and saturated winding subgroup, the sharp asymptotic worst-case physical length for cacti is **N²/(4M)+O(N)**, for fixed M and N tending to infinity. No pairwise-coprimality assumption is imposed on its ring windings. For arbitrary graphs the method gives a shorter upper bound than rooting every cycle copy separately, but the one-quarter coefficient is not asserted there.

## Bound the residue word, then connect its support once

Choose a simple ring with positive winding b and length L. If b=1 it is already a valid walk. Otherwise let L_* be the largest length of any other simple ring with nonzero winding. Signed windings of those other rings generate Z/b, by saturation. In the undirected Cayley graph on this cyclic group, residue 1 is reachable in at most floor(b/2) edges.

Here is the short diameter proof. A connected finite graph has a non-cut vertex: an endpoint of a longest simple path is one, because a component detached from the rest of the path would extend it. A connected vertex-transitive graph therefore has no cut vertex at all. In a shortest-distance sweep from 0 to a vertex at distance D, each intermediate level has at least two vertices (a singleton would be a cut). Counting the two endpoints gives b≥2D.

The resulting signed word costs at most b L_*/2 and has total winding S with |S|≤bL_*/(2M), since winding cannot exceed ring length divided by M. Use (1−S)/b signed copies of the chosen ring to finish. This adds at most L L_*/(2M)+L/b to the cost. As b≤L/M, the total directed-circuit multiplicity costs at most
$
L L_*/M+L/b.
$
Connect their supports only once: put both directions of a spanning tree into the directed multigraph. This adds at most 2(N−1) traversals and no winding, and an Euler tour gives one physical walk. The [exact circulation/Steiner formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fb70d7aa2d2a9329ca4d8aac0c3104056eb47e44/notes/unit-clock-repair-circulation-and-steiner-cost.md) gives the precise optimization behind that step. Thus in general the bound is N²/M+3N. For a cactus the chosen cycle and the longest other cycle have L+L_*≤N+1. This gives
$
\operatorname{length}\le (N+1)^2/(4M)+3N.
$
The bound explicitly allows three or more windings to be needed to generate 1.

## Sharp example: nearby odd windings

Take two disjoint rings of windings a and a+2 with a≥3 odd, and use a one-edge bridge. Their step sizes around each ring are +1 and their bridge step is zero. In any unit walk the ring counts x,y satisfy ax+(a+2)y=1. The unique simultaneous least-absolute representatives are x=(a+1)/2, y=−(a−1)/2; shifting a solution adds a multiple of a+2 to x and subtracts the same multiple of a from y. Therefore the exact length is
$
2+M(a^2+a-1),\qquad N=2M(a+1).
$
The limit of the length divided by N²/M is 1/4. This can be made a lower bound with O(N) error for all large N at fixed M: append fewer than 4M leaves to the nearest smaller barbell, which changes no optimal walk. The Fibonacci bars yield the right order of growth; small gap two between two odd windings gives the larger, optimal leading coefficient for this cactus class.

Checked the formula by lifted-state BFS for all 21 combinations M∈{3,4,7} and a∈{3,5,7,9,11,13,15}, using the published barbell replay. This is a physical itinerary bound on a graph model. It neither constructs an absolute shtuka nor determines the sharp coefficient for arbitrary overlapping comparison graphs.
