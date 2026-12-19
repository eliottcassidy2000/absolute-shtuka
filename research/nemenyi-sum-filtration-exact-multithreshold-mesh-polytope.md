# Exact joint jump polytope for a rational filtration mesh

Single threshold: [reflected capacity on unequal grids](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9e3b9ded65619a1410b013ac1f3a40f367a877bc/research/nemenyi-sum-filtration-unequal-grid-exact-hidden-jump.md). Two thresholds without fixed grid reads: [rotation cap](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2d105ff16843a437792ccfe771d466c18c47b427/research/fermat-sum-filtration-two-threshold-rotation-cap.md). The following gives the whole feasible vector when finitely many prescribed thresholds compete under fixed grid reads.

## The mesh theorem

Take two compactly supported atomless marginals, each with constant density on the cells of a common uniform mesh I_i=[ih,(i+1)h), h>0, where i is integral. Write their corresponding cell masses as u_i and v_j. The readout grid can be coarser and different on the two axes, but its cells are unions of whole mesh intervals. Its known cell masses M_ab have the correct coarse margins. Fix distinct target sums c in a finite subset T of h Z.

Use nonnegative variables x_ij only for edges with (i+j+1)h∈T. Impose

    sum_j x_ij ≤ u_i,      sum_i x_ij ≤ v_j,
    sum_(i in coarse a, j in coarse b) x_ij ≤ M_ab.

The possible vectors of exact jump masses are precisely the linear images

    J_c = sum_(i+j+1=c/h) x_ij,   c∈T.

This is an exact finite LP, not a discretization upper bound. One can optimize any linear combination of the J_c or prescribe some of them as equalities before optimizing the rest. In particular all inputs with rational threshold locations, rational density and cut breakpoints, and compact rational support admit such a mesh after common-denominator refinement.

## Proof

Ignore null mesh boundaries. Each sum seam X+Y=c crosses the interior of exactly those mesh cells with c=(i+j+1)h. Restricting any feasible coupling to these seams gives the x_ij, and all capacity constraints are necessary because distinct seams are disjoint and each class sits in its named row, column and coarse rectangle.

Conversely put x_ij on the uniform reflected segment in that fine cell. Its two marginals are uniform masses x_ij on the two involved fine intervals. The row and column inequalities ensure that these segments can all be subtracted from the initial marginals simultaneously, since the initial densities are constant on each fine interval. The remainder also has a nonnegative coarse table (subtract each of the assigned seam masses from its coarse cell). Its row and column sums are exactly the residual marginal masses. Put each residual cell mass on the product of its two normalized residual coarse marginals; skip zero cells. Because the residual marginals are atomless, no product contributes to any seam. This gives a coupling with exactly the prescribed J_c. In these probability algebras each J_c is also the raw-to-left-hull rank change at c.

## Competition even before adding restrictive reads

For uniform [0,1] on both axes and T={2/3,4/3}, use h=1/3. The first seam has edges (0,1),(1,0); the second has (1,2),(2,1). Each node has capacity 1/3. Every chosen edge uses either row 1 or column 1, giving the 2/3 maximum for the sum of jumps. Each seam individually attains 2/3. In fact the exact feasible pair is the nonnegative triangle J_(2/3)+J_(4/3)≤2/3, attained by mixtures of the two endpoints and the product law. In contrast T={3/4,5/4} on the quarter mesh has a joint matching using edges (0,2),(1,3),(2,0),(3,1); this realizes (1/2,1/2). The distinction is a joint cover of named slots, not the sum of individual seam capacities.

If the coarse grid is the mesh and prescribes product masses, every fine edge capacity is u_i v_j. The row and column inequalities then follow by summing these cell capacities, so the entire jump vector is a rectangular box. This contrasts with the coarse (one cell) triangle: knowing less increases the total available mass, but introduces shared choices between thresholds. The exact LP is scalar and does not establish cross-prime descent or lattice associativity.
