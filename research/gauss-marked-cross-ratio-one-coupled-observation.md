# One coupled valuation reads the cross-ratio missed by every scalar contact test

December 19, 2026. [Euler's contact theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/39bcc040bdfbc485580afd710e9b45733178cb32/research/euler-marked-line-contact-tree-complete-valuation-law.md) shows why increasing the precision of the old individual valuation tests cannot recover the unit cross-ratio. Here is a different local read, with an exact calibration cost. It uses two shared sample columns and compares two products before taking a valuation.

Let ℓ_1,…,ℓ_4 be primitive forms on O² with pairwise distinct residue directions, for a complete DVR O with uniformizer π and residue field of size q≥3. Write p_ij=det(ℓ_i,ℓ_j); these are all units. Let ρ=p_13 p_24/(p_14 p_23), a unit with 1−ρ a unit by the Plücker relation. For two shared sample columns U,V put
```
D_ij = ℓ_i(U)ℓ_j(V) − ℓ_i(V)ℓ_j(U).
```
Then D_ij=p_ij det(U,V). Except for the null event det(U,V)=0 in independent Haar samples, δ=v(D_12) is a common known normalization, and for every proposed unit z,
```
 v(D_13 D_24 − z D_14 D_23) − 2δ = v(ρ−z).
```
Both the shared column basis and the four independent row units cancel from the normalized probe. This is an intrinsically marked local unit read; the right-hand side can separate parameters that differ only at any specified high digit.

## Precision and query budgets

If the eight evaluation entries are known modulo π^H with H≥h+δ, each D_ij is determined mod π^(h+δ). Dividing by π^δ, the determinants are known modulo π^h, and the denominator is a unit, so the quotient ρ is known to h digits. No need to first form the unnormalized product to depth h+2δ from the original entries. A unimodular random pair needs no extra digits, and occurs with probability (1−q^−1)(1−q^−2); if not, the exact common extra depth δ is the sum of independent geometric valuation variables with ratios q^−1,q^−2, by the [Haar determinant law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0c4620b0c4705599effd1b0531519415b240b618/research/weil-fixed-smith-jet-exact-higher-index-tail.md). The latter describes a simple sufficient precision budget, not an optimal error model for arbitrarily unequal entry precisions.

If the only allowed read is a binary threshold question on the coupled valuation, equivalently “is ρ congruent to z modulo π^k?”, identifying ρ modulo π^h takes exactly q−3+(h−1)(q−1) worst-case questions for h≥1. The first digit has q−2 choices; each later digit has q. Asking one child class at a time proves the upper bound. For the lower bound, regard possible residues as the leaves of a rooted prefix tree. A query can only address one descendant subtree of a current node. Until at least b−1 of the b first branches have been queried in some way, an adversary can respond negatively and keep an untouched branch. Commit to the last untouched branch, which still contains its entire original tree, and repeat inductively. This applies even when queries probe many levels at once. It exploits that the query is a threshold, not a direct report of the entire congruence depth.

The identity D_ij=p_ij det(U,V) is just multiplicativity of a two-by-two determinant. Its use here is to mark the *unit* on the seam, which all separate valuations discard. No full shtuka descent statement follows from this finite local reconstruction.
