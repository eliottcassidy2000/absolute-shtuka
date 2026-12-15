# Singleton-to-pair Boolean Ferrers block: every minor is a rooted pseudoforest

In the [raw Boolean collision model](https://github.com/eliottcassidy2000/math/blob/24636e5cfc9e29adedb2971e4d0ac1b9ef50b3fc/research/project11-boolean-ferrers-self-dual-smith-spectrum.md), keep the read rows indexed by an arbitrary graph's retained pairs and the input columns indexed by retained singletons. This is the **isolated homogeneous rectangular block**, not the full downset bank after rows of every degree are allowed to combine. It yields every Smith exponent of this block, including dyadic odd-cycle corrections.

Put Π=∏δ_i², D=v(Π), γ_i=2/δ_i, b_i=v(γ_i). In row e={i,j}, the column i is Πγ_j and column j is Πγ_i, elsewhere zero. Factor Πγ_iγ_j from each row and γ_v^(−1) from column v over the fraction field. Thus for selected edge rows H and singleton columns S, |H|=|S|=k, the valuation of a nonzero minor is
```
kD + Σ_{e=ij∈H}(b_i+b_j) − Σ_{v∈S} b_v + c·v(2),
```
where c is specified below. The factors are used to compute determinants; this is not a claim that the diagonal rescalings are all integral.

**Which minors survive.** Treat a row with neither endpoint selected as zero, and an edge with just one selected endpoint as a half-edge rooted outside S. Form components on selected vertices using the internal retained edges; assign each half-edge to its selected endpoint. A nonzero square determinant requires every component to have equally many rows and columns, since the matrix is block diagonal up to permutation, with rectangular blocks before testing rank. Connectedness and the row count then allow only two types:

- a tree with exactly one half-edge (ordinary isolated vertex with one half-edge included);
- an internal unicyclic component and no half-edges.

In the first type successively eliminate leaves toward the rooted half-edge, obtaining determinant ±1 of the unweighted incidence block. In the second eliminate attached trees and take the cycle: the two cycle permutations cancel for even length and add for odd length, giving 0 or ±2. So all unicyclic components must be odd and c is their number. Minimizing the displayed valuation over those forests and odd unicycles gives the k-th determinantal divisor. Taking successive differences gives **all** raw Smith exponents of this rectangular slice, at any residue characteristic and unequal spacings. This does not assert that the minimizing pseudoforests are unique or that this slice alone gives the full square-cap spectrum.

**Small checks.** With equal b_i=−1, any connected bipartite graph has |V|−1 nonzero pivots, all valuation D−1; if not bipartite the last pivot has valuation D−1+v(2). Indeed tree minors supply all earlier pivots, and a spanning odd unicycle is obtained by extending any one odd cycle. At 2 for a triangle with a_i=(4,3,2), one gets D=18 and b_i=(−3,−2,−1). The least 1- and 2-minor valuations are 15 and 30: two rows incident to the marked vertex with b_i=−3 give a two-by-two diagonal witness when that vertex's column is dropped. The triangle determinant has valuation 49, so the list is (15,15,19). Every column and row label stays fixed in that calculation.

This is a transfer from one Boolean collision block to a marked graph incidence problem. It does not establish that the released marked Witt chart has such a block, or replace the full source frame.
