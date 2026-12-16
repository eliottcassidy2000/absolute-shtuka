# Gaussian branch hypercubes: exact simultaneous small-height probability

In the [1105 common-frame square](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e3e00c0b53baeb00ebaac2bfecd2080726837b30/sources/gaussian-1105-four-branch-fourth-order-height-law.md), four normalized height tests agree with independent tests to third order but not fourth. With r independently switchable split places, the same angle model has 2^r named branches. If a common threshold accepts one angular interval of normalized length λ≤1/2, then
```
Pr(all 2^r pass) = 2^r λ^(r+1)/(r+1)!.
```
At the median this is **1/(2(r+1)!)**. For three switchable places (eight branches) it is 1/48, not 1/256. This is the joint law under the Gaussian angular equidistribution model of the linked square, not a claim about independence of separate gluing instances.

## The hypercube fits iff a signed ℓ¹ sum fits

The branch angles are X+Σ ε_i Y_i modulo one for ε∈{−1,+1}^r, with X,Y_i independent Haar. Write X'=X−Σ Y_i and Z_i=2Y_i. Then X',Z_i are still independent Haar, and the angles are precisely X'+Σ_(i∈S) Z_i for subsets S.

Translate the accepting interval to [0,λ]. If every vertex lies there and λ<1/2, every positively oriented edge in coordinate i has the same signed real difference δ_i: it is the unique representative of Z_i in [−λ,λ]. Almost surely this is still true at λ=1/2; the only ambiguity is at endpoints and has measure zero. Therefore the real lifts of the cube points are affine in the subset bits, with spread Σ|δ_i|. Conversely, if this spread is at most λ, there is an interval of starting positions of length λ−Σ|δ_i| that fits the whole cube in [0,λ]. Integration over the centered independent increments gives the formula: take each of the 2^r sign orthants and integrate λ−Σ t_i over t_i≥0, Σt_i≤λ; each integral is λ^(r+1)/(r+1)!.

## Exact fourth-order correction across the entire hypercube

Let K count passing branches and M=2^r. Any three different Boolean cube vertices are affinely independent, so the corresponding three angles are independent Haar. A four-vertex set is affinely dependent iff it is a parallelogram. Indeed a nonzero affine relation must have all four coefficients nonzero, since no triple is dependent. On any nonconstant coordinate the relation must split the four coefficients into two disjoint cancelling pairs; a 1-versus-3 split is impossible. At least two distinct pair partitions are needed, or some branch labels would be identical. Two cancelling partitions force the four coefficients to be proportional to (1,1,−1,−1) up to permutation, giving a parallelogram. The converse is immediate. These affine computations imply independent Haar laws for the full-rank torus maps, since a full-row-rank integer matrix maps Haar onto Haar.

For each parallelogram the signed-sum relation gives the same all-pass probability as the original square, 2λ³/3 for λ≤1/2. Other quadruples give λ⁴. Count the parallelograms by a shared midpoint of their two diagonals: choose d≥2 varying coordinates, fix the other signs, then choose two of the 2^(d−1) opposite pairs. This totals C_r=(6^r−2·4^r+2^r)/8. Thus
```
E binom(K,4) = binom(M,4) λ⁴ + C_r(2λ³/3−λ⁴).
```
At r=3 exactly 12 of 70 quadruples carry the excess: six coordinate faces and six diagonal parallelograms. At the median the fourth factorial moment exceeds the independent value by 12/48=1/4. The [older 1105 winding model](https://github.com/eliottcassidy2000/math/blob/4a9b9ce6252490b9aea2369e4dc850cbf20e4918/05-knowledge/results/global_winding_rigidity_and_1105_finite_color_covers_20261209.md) uses the same split Gaussian norm to build displacement lines; here the retained data are instead the angle relations among different branches.
