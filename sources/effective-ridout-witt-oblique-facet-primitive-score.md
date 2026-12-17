# Oblique Witt cutoffs: the first prime comparison lives on primitive facets

Extend the [separate marked slot calculation](effective-ridout-witt-multicut-facet-weighted-score.md). Free coordinates are s_1,…,s_(m−1), with s_m=1−Σs_i. Impose any fixed bank of strict rational half-space cuts w_j·s<b_j; express each w_j as a primitive integral outward normal in those free coordinates, with b_j scaled accordingly. Remove duplicate constraints and count only actual clipped facets. For simplicity assume the clipped region is full-dimensional and its combinatorial type is fixed; the original simplex walls have f=0. Let P=p^r, f=∏s_i^r, I its unrestricted integral, F the continuous proportion in the clipped region, and B_j the exposed facet integral of f in normalized lattice facet measure (Euclidean surface measure divided by ||w_j||). For fixed active normals and compact cutoff data, the exact first-order formula is
     
    R_p/A_p = F + [ C Σ_(k=0)^r p^(−k) + 2 p^(−r) Σ_j B_j η_j ]/(2eI)
                    + O(e^(−2)),
    C = Σ_j B_j(Σ_i w_(j,i) − m b_j),
    η_j = ceil(eP b_j)−eP b_j−1/2.

The error is uniform in the prime. When all cuts are pinned at integer multiples of 1/e in primitive coordinates, η_j=−1/2 and the score is C Σp^(−k)−B p^(−r), B=ΣB_j. Thus the two-scalar ranking persists for *oblique*, overlapping and jointly marked faces. For r≥2 and B>0 the old no-skipping result applies with C/B in place of 1−mx. For rational cuts not pinned to the grid there is an extra arithmetic dependence on eP b_j. In particular one cannot just replace Euclidean facet size by a lattice count without recording the primitive offset and its strict endpoint convention.

### Proof

At exact-total scale eP, the one-slot expansion and period-block averaging are as in the [original phase diagram](effective-ridout-witt-all-prime-phase-diagram.md). All free residue coordinates are independent over full P-blocks, and the remaining slot residue is uniform. A fixed bank of oblique cuts intersects O(e^(m−2)) P-blocks, so replacing the mean-zero residue term by its period average loses only O(e^(−2)) in the normalized expansion. Freezing its polynomial weight on the other blocks has the same derivative error. After subtraction of the full-domain term in the ratio, the averaged first correction is (Σp^(−k))/(2eI) times the flux of fV, V_i=1−ms_i. The divergence identity from the separate-cut note applies unchanged. At an oblique facet, V·w_j=Σ_i w_(j,i)−m b_j, which is constant along the facet; the induced surface factor is exactly B_j.

For the leading Riemann sum, the first facet term of the [local Euler–Maclaurin formula](https://arxiv.org/abs/1502.01671) uses a lattice-normal coordinate because w_j is primitive. At the grid spacing (eP)^(-1) the strict half-space includes precisely lattice levels w_j·u≤ceil(eP b_j)−1. Relative to the continuous boundary it contributes ceil(eP b_j)−1−eP b_j from this shift, plus 1/2 for the included endpoint. This is η_j. Original simplex walls have zero leading weight; intersections contribute at order (eP)^(-2) or smaller. The error stays uniform in p since the normals are fixed and the fractional coefficient is bounded. Equivalently one can apply the closed formula to the shifted facets then expand their integrals back to the prescribed b_j.

### A simple mark that changes the prime-side correction

With three slots, impose the single strict cut 2s_1+s_2<1/2. If e is odd, then for odd p the boundary lies exactly halfway between lattice levels and η=0: the strict-facet correction vanishes. For p=2 it is η=−1/2. The bulk flux coefficient has multiplier 3−3/2=3/2 at every prime. Thus the same positive-area face carries a different arithmetic endpoint mark at 2, with no change in leading continuous volume. This example distinguishes the geometry from the grid phase even when there is only one oblique face. The count supplies no global shtuka comparison or descent.
