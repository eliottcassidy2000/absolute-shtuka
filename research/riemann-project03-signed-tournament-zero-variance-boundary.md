# Zero trace-variance boundary of signed tournament impulse realization

Completes [Neményi's strict trace-variance criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8f6add5785436eb5849209b3e161abd661beb6f3/research/nemenyi-project03-signed-tournament-impulse-variance-realization.md).

**Theorem:** For n>=6 and any monic rational P whose root power sums satisfy s2−s1²/n=0, there is a full signed rational weighted tournament with characteristic P and the exact minimal n-state endpoint impulse. If P is integral and s1/n is integral, all weights can be integers. Combined with Neményi, for n>=8 the only obstruction for monic rational P is V<0. In particular for each n>=6 there is a full strongly connected integer signed tournament adjacency with *zero diagonal and characteristic T^n*. Its largest nilpotent Jordan block has size n, and the endpoint transfer is exactly z^(n−1).

Proof: zero variance forces every diagonal equal to d=s1/n. Shift T by d to obtain zero diagonal and char target Q(T)=P(T+d), with its first two nonleading coefficients zero. Use Neményi's forward unit chain and all backward skips of gap>=2. The determinant enumerates disjoint interval cycles, each contributing −w; leftover singletons contribute T. Tune sums of a given gap h=2,...,n−2 in order to match the coefficient T^(n-h-1); at each stage there are at least two weights, so avoid all zero entries. However because all diagonals coincide, the two penultimate gap weights do not move the constant after shifting. Instead use the earlier gap h=n−4, corresponding to interval length n−3. Its four candidate intervals leave exactly three other vertices. For constant-coefficient purposes only the two end intervals can be paired with the complementary contiguous triangle. The two interior intervals leave a split complement and have zero effect.

Vary w_(n−3,1) by +x and w_(n−2,2) by −x, preserving the required sum at that gap. For n>=7 the complementary triangle weight w_(n,n−2) was selected earlier, and is nonzero. No two intervals of length n−3 can appear together. Thus the constant of the partial determinant changes by exactly x*w_(n,n−2), a nonzero linear slope. For n=6 these are triangles themselves; choose w_(6,4) nonzero and keep it fixed while varying w_(3,1) and w_(4,2) oppositely. Only the endpoint triangle pair contributes their product to the constant. The subsequent gaps n−3,n−2 leave fewer than three vertices and hence do not affect the constant of the zero-diagonal determinant. Choose x avoiding the two zeros and the one forbidden constant equality. Finish all intermediate coefficients; solve the final full backward arc w_(n,1) from the prescribed constant. It is nonzero by construction. Rationals (or integers when Q integral) suffice throughout. All forward unit edges and the last backward edge give strong connectivity. The initial walk delay and unique path again imply numerator z^(n−1), minimal even if P has zero roots (Cayley–Hamilton).

For n=6 and target Q=T^6, an explicit matrix with all 15 unordered pairs present is:
    [ 0, 1, 0, 0, 0, 0]
    [ 0, 0, 1, 0, 0, 0]
    [ 1, 0, 0, 1, 0, 0]
    [ 1, 1, 0, 0, 1, 0]
    [ 1, 1, 1, 0, 0, 1]
    [-3,-1,-2,-3, 0, 0]
Its exact characteristic T^6, and the length-five forward path survives. 180 independent integer zero-variance targets, n=6..20, all solved with exact determinant checks. At n<=5 this particular chain orientation cannot achieve a zero shifted constant with full support, since no two interval cycles can cover the vertices and only the full backward arc contributes to the constant. That is an obstruction for this template, not a claim about all arbitrary signed tournament representations of smaller n.

Archive connections:
- [October THM4880 ribbon tournaments](https://github.com/eliottcassidy2000/math/commit/c586c91b31c78abf6579276a2dc11136c2e7c40f): back arcs encode bounded interval transfer; our proof uses full backward widths but one particular shorter interval as a tuning coordinate.
- [November THM4952 odd-cycle packing polynomial](https://github.com/eliottcassidy2000/math/commit/844706ab1cd3e8372a5010ead563390a55600d16): distinguish cycle population from actual disjoint packing. Here the boundary is repaired precisely by packing a long interval and a complementary triangle.
- [March S71k Frobenius/Walsh/Baer correspondence](https://github.com/eliottcassidy2000/math/commit/9576079077ca30dc50b54e073c29dd1f08ea81a6): the same polynomial can encode a different structural object; here strongly connected signed graph and single nilpotent shift have the identical characteristic T^n, despite different adjacency. This is not a finite-field equivalence claim.

This closes the trace-variance boundary for n>=8, not unweighted tournament spectral characterization or general Skolem decidability.
