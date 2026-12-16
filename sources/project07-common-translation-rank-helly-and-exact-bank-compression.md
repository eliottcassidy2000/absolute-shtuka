# Project 07 operator model: rank-sharp common-translation certificates

The [two-variable three-comparison obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/commit/0e06bad7d670b27f8c956e7ff642d130780b53e8) has a rank-exact extension. A feasible finite bank in r effective variables is determined by at most r of its original scalar constraints, with **identical full solution set**, not just the same yes/no answer. An infeasible bank has a witness of at most r+1 original scalar constraints. Both bounds are sharp even for residue equations, and the proof gives the solution lattice and its volume. This is the [marked lattice atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) distinction between an actual common frame and independent acceptable representatives.

## Eliminate one witnessed ball

Over a DVR O with fraction field K, write every scalar test as a_i·x−b_i∈O after absorbing its required precision into a_i,b_i. Discard tautological constant rows; a false constant is already a one-row witness. Let r be the K-rank of the nonzero rows (not necessarily the number of variables).

Choose a smallest-valuation entry c=a_ij among **all** remaining rows. Replace x_j by the named coordinate t=(a_i·x)/c, leaving all others z unchanged. The change of coordinates and its inverse are O-integral with determinant a unit: the other entries of row i divided by c are integral. The pivot condition is t∈b_i/c+c^(-1)O. In every other row, substituting t=b_i/c throughout the pivot ball does not change whether it passes: the induced error is a_lj c^(-1)O⊂O. Thus the full set in this named frame is the product of that entire ball and the reduced slab system in z. Deleting the t column reduces coefficient rank by exactly one by ordinary row elimination.

Apply the same argument to the reduced system. When feasible, retain the pivot plus the original rows behind the reduced determining subbank. Their intersection equals the original full intersection including all t-values in the ball; this uses the same named pivot, not a fresh choice after deletion. When infeasible, pivot plus the original rows behind the reduced contradiction give a genuine smaller infeasible subbank. The rank-zero cases (no restriction or one false constant) start the induction.

In particular the successful algorithm uses O-integral affine coordinates to give r independent balls and unrestricted remaining directions. If one adds a bounded box as ambient scalar conditions, the resulting full-rank bank is still solved by the same method. In the usual lattice normalization μ(O^m)=1, a full-rank feasible bank has volume the product of the ball volumes q^(−e_j), where its successive balls are pieces t₀+π^{e_j}O. Compare this to a specified initial finite sampling box to obtain the conditional probability; it is not a product of independently sampled original left sides. Sharpness: the r coordinate slabs x_i∈O cannot omit any row (use a pole in the omitted coordinate). The r+1 constraints x_i∈πO together with Σx_i≡1 mod π are inconsistent, but deleting a coordinate condition lets that coordinate equal 1, and deleting the sum lets all be 0.

## Use in higher-rank affine comparison banks

For a fixed nonsingular linear part A_i and offset b_i, a single unknown translation x gives an affine operator with homogeneous matrix
```
[A_i, b_i+A_i x; 0,1]
```
and inverse
```
[A_i^(-1), −A_i^(-1)b_i−x; 0,1].
```
The linear-part forward and inverse obstructions are checked separately. The remaining operator-denominator budgets are exactly scalar affine slabs in the same x, since the pole depth of an operator is the largest entry pole. For polynomial degree cap D≥1, divide the budgets by D and round down: taking powers of an entry with largest pole shows the degree-D cost is exactly D times the degree-one cost. Thus at most r+1 *comparisons* can prove infeasibility, by keeping the comparisons supporting a scalar witness; a feasible bank is unchanged if only the ≤r comparisons supporting its determining rows are retained. Include dummy translation bounds when counting them, or count only real comparisons and keep dummy bounds throughout.

This does not assert a sharp r+1 construction under every restricted Lean comparison family. The rational coordinate system versus conjugate coordinates must be fixed before identifying the original entry slabs. The [Gilbreath span-three result](https://github.com/eliottcassidy2000/math/commit/3df24b8004bf6d87c5c53b95dc850b5f3440b217) provides a complementary warning: not all local comparators are graph incidence constraints. Here the compression comes from a nested one-coordinate ball argument, not pairwise consistency or a global shtuka comparison theorem.
