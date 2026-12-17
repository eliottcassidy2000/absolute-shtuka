# Project 11: a lossless marked grid avoiding the input guard

In [M05058, w054939](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M05058.lean#L33-L41), the allowed points have p∤xyΦ(x,y)D. One can enforce the xyΦ part on the physical grid, not merely read it separately after interpolation.

Let I be a finite two-axis Ferrers shape with row widths w_0≥⋯≥w_{h−1}>0 indexed by the y exponent, and let deg_X Φ≤a, deg_Y Φ≤b, Φ nonzero integral. Take any fixed nonzero coefficient c of Φ. At any prime p∤c, if
```
p−1 ≥ max(a+w_0, b+h),
```
there is an I-sized grid of unit nodes, with variable abscissas in each row, with Φ a unit at every node, and its I-monomial evaluation matrix is a p-adic unit. For any finite list of such primes there is one common grid of positive integer point addresses, each coordinate ≤ ∏p, that works at all those primes, to arbitrary precision. In particular D=c suffices for the exclusions used by this construction, and log|c| is bounded by the plain log coefficient sup norm. This does not claim that D=c works in the source's auxiliary-polynomial assertion.

Proof: choose a coefficient of X^j in Φ that is nonzero over F_p. As a polynomial of y has degree at most b and leaves at least p−1−b unit ordinates at which Φ(X,y) is not identically zero. From these choose h distinct ordinates; at each ordinate y_j choose w_j distinct unit abscissas avoiding the ≤a roots of Φ(X,y_j). The coefficient basis X^i∏_{k<j}(Y−y_k) for i<w_j is integral unitriangular by the Ferrers property. The resulting evaluation matrix is block lower triangular: on diagonal block j, a nonzero scalar times a Vandermonde in its named abscissas. Therefore its determinant is a unit. Now CRT-glue the jth ordinate and every named abscissa separately. Every prime reads the same physical integer graph nodes (x_{ij},y_j,Φ(x_{ij},y_j)), with all coordinates units and the interpolation matrix invertible at every precision.

Sharp uniform threshold when a,b are degree upper bounds: if 0<w_0 and p−1<a+w_0, pick Φ(X)=∏_{u∈A}(X−u) with |A|=min(a,p−1) among the units. No more than w_0−1 abscissas remain; their monic vanishing polynomial belongs to the pure X axis of I and cannot be recovered from any legal reports. The same argument on the y axis applies when p−1<b+h. This only says that failure can occur below threshold, not that every Φ fails there.

Compare the [companion all-unit valuation formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/307a746fb989dd56582da3ef2872fdaaaace5291/sources/project11-marked-unit-ferrers-exact-evaluation-loss.md). It gives the precise loss when allowing all unit inputs and keeping the named Newton columns; the present construction uses a movable Ferrers boundary to keep the guard when there is room at the first digit. In both cases no height claim is made about the source's auxiliary polynomial F in Witt coordinates.
