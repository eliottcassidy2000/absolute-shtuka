# Exact cost of killing winding and disconnecting the marked clock at once

The [sharp slit theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/98d76ddcc8a90b25a3f932c04fb6dabe79021fb5/notes/heraclitus_marked_clock_sharp_slit_erasure_threshold.md) separates winding loss from isolation: either one alone destroys the named lattice certificate. What if the same erasure bank must do **both**: disconnect the graph and eliminate all nonzero winding in every component? The optimum has just two shapes, and one cannot obtain it simply by taking the cheaper of a cut and a slit.

Let n_i>0 be the sizes of the M≥3 cyclic label classes, with every permitted seam edge and within-class edge present initially. Write s_i=n_i n_(i+1), and let s_(1),s_(2) be the two smallest seam sizes at distinct seams. For vertex class j put d_j=n_(j−1)+n_j+n_(j+1)−1. Let L_j be the smallest seam size after deleting one vertex of class j, taking L_j=0 if that class disappears.

**Exact joint threshold:**
     
    J = min( s_(1)+s_(2),  min_j(d_j+L_j) ).

The first option is two full slits. The second isolates one vertex and, if necessary, makes a full slit in the surviving induced comparison graph. Every optimizing deletion set has one of these forms. The description includes ties across both shapes and does not count duplicated descriptions as different banks.

## Reduction to one cut, then strict concavity

In any disconnected surviving graph, select a nonempty proper union of components on one side. Let its occupancies be x_i, with the other side n_i−x_i. All crossing edges of this bipartition must already be erased; call their number C(x). For an induced side of occupancy x, the minimum further cost of killing *winding* is L(x)=min_i x_i x_(i+1). When some class is empty this is zero, because a unit-step walk with nonzero winding must visit every label. Otherwise the sharp slit theorem applies to the complete induced graph on that side. Thus the exact optimum for the given partition is

    C(x)+L(x)+L(n−x).

It is realized by crossing deletions and a minimum full slit on each side that has all labels. Conversely every bank satisfying the two requirements is bounded below by the same expression for its partition.

Hold all occupancies except x_j fixed. The crossing count is strictly concave in x_j: the within-class contribution is x_j(n_j−x_j) and the seam terms are affine in this coordinate. Both L terms are minima of affine functions of x_j and hence concave. Therefore no interior value can minimize the expression when both endpoints x_j=0 and x_j=n_j give proper, nonempty cuts. It follows that an optimal partition is either made from whole classes or one side is contained in one class. In the latter case restrict that class occupancy to the integer interval [1,n_j]; the same strict concavity says the minimizing proper cut is a singleton or the whole class. This proves the shape assertion for the partition itself.

A whole-class proper cut crosses an even positive number of seams. Its minimum is the sum of the two smallest seams because two arbitrary distinct seams bound one cyclic interval of classes. Any extra crossings cost strictly more, and neither side can wind. A singleton costs d_j to isolate and L_j more if all labels remain. At equality with this cost, if a further slit is necessary it must be an actual full slit, by the equality case of the winding-only theorem. There is no budget left for other erasures.

## Equal classes: exact counts

When every class has size q≥2, the joint threshold is q²+2q−1, strictly below the two-slit cost 2q². The isolated vertex can be chosen in Mq ways. In the remainder either of the two seams incident to its original class has reduced size q(q−1) and is a minimum; other seams have size q². Thus there are exactly **2Mq** minimum joint-failure banks. They are distinct because the remaining graph after a single slit is connected and the isolated vertex is unique. At q=1 the joint threshold is two; the banks are any two distinct cycle edges, so there are binomial(M,2).

For example, at M=4 and q=2, four deletions can stop winding, five can disconnect, but seven are needed to do both. A full slit alone still leaves a connected comparison graph; an isolation alone still leaves a unit cycle on the other vertices.

This is a sharp local erasure result for the complete marked clock and its literal comparison rows. It is not a cross-prime gluing criterion.
