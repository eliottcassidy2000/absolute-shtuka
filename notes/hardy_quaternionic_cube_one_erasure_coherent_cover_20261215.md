# Erasure coverage is cheaper than coherent tournament gluing

Extend the [quadratic square-sign cube charts](https://github.com/eliottcassidy2000/absolute-shtuka/blob/82d72437eaad67e37e54053b954cfeb587f7c241/notes/coherent-cube-translations-force-quaternionic-tournament-charts.md) and the [two-chart agreement test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6dd3c63dcd204ce56e8fbdadcb353fd4ce2afaa2/notes/quaternionic-tournament-chart-agreement-square-class-obstruction.md). A redundant cover carries each full translated direction on at least two charts so one erased chart can be tolerated. A *coherent* redundant cover also agrees on the comparisons wherever a direction is carried; the charts may omit eligible directions. Compare the separate [three-chart gluing obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cada06391fd6e61d14e133018c180236aa7d0689/notes/three-chart-tournament-gluing-cycle-obstruction.md).

## Coverage alone: exact in all dimensions

For d≥1 put r=ceil(d/2). The exact minimum for coverage against one flagged chart erasure is **r+1**. Any deleted chart leaves an ordinary cover, requiring r charts. To attain this, start with the r anisotropic coordinate-pair forms of the ordinary cover (use one linear bit for an unpaired coordinate). Add the quadratic sum of those r forms. Their value vector at any nonzero address direction is nonzero, and appending its parity makes its weight even, hence at least two. Each quadratic is realized by a coherent local chart. This argument does not ensure those charts agree on the repeated directions.

## Coherent gluing: three charts in dimension three, four in dimension four

**Dimension three.** Three are necessary by coverage, and three suffice even with coherent comparisons. Use the anisotropic square forms on coordinate pairs (0,1), (0,2), (1,2), with respective upper-triangle bilinear bitmasks 11, 37, 56 in order (00,01,02,11,12,22). Write x and h as three-bit addresses, and for chart i let g_i(x) be bit x in the masks (0,192,40). Its directed sign at (x,x+h) is (−1) to the power
```
b_i(x,h) + g_i(x) + g_i(x+h) + g_i(0) + g_i(h).
```
The g-terms are vertex switching plus the choice that the root comparison is positive. For the directions 1,…,7, carry them respectively on chart pairs
```
(0,1), (0,2), (1,2), (1,2), (0,2), (0,1), (0,1).
```
Direct substitution verifies both square marks are positive and the signs agree at all 56 directed addresses (28 unordered comparisons). Thus these partial tables are restrictions of one tournament. The signs outside the carried direction sets are not asserted.

**Dimension four.** Three never suffice, even allowing all quadratic forms rather than only maximal-support charts. Suppose there are three. For each chart write m_i for the number of nonzero directions with q_i=0. Their missed sets must be disjoint. By the quadratic Gauss-sum classification in dimension four, the number of positive directions is one of 0,4,6,8,10,12; hence m_i is one of 15,11,9,7,5,3. For any pair the difference Q=q_i+q_j has weight m_i+m_j, which can only be 6,8,10,12. In all four possibilities every subspace on which Q is zero has dimension at most two:
- At weights 6 and 10 the polar form has rank four, so such a subspace is isotropic in a nondegenerate four-dimensional alternating space.
- At weight 12 the zero space is exactly its two-dimensional radical.
- Weight 8 arises only from 3+5, so q_i and q_j have polar ranks two and four respectively. Their difference is not linear. Being balanced and nonlinear, it has rank two and is nonzero on its radical. A zero subspace can meet that radical in at most a line and its symplectic quotient is at most a line.

The agreement test confines all jointly carried directions of a pair to a subspace on which Q vanishes. Thus each pair can agree on at most three directions. Three pairs can cover at most nine agreements, but two-fold coherent coverage needs an agreement for each of the 15 nonzero directions. This is impossible. Four suffice: choose the ordinary two-chart cover, assign each direction to just one chart that can carry it, and duplicate each of the resulting restricted charts. Repeated reads then agree identically.

So in dimension four the third quadratic repairs an erased *coverage label*, but the fourth chart is necessary to repair the same *comparison*. This is a finite tournament-gluing benchmark, not a Chowla cancellation result or proof of a marked map in the released Lean construction.
