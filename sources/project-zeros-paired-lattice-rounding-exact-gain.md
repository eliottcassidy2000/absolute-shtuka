# A paired lattice swap gives an exact common-origin rounding gain

The [many-grid sharpness test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e798bfc665e493981185b43a68d4a7ed8bcab7a0/sources/heraclitus-project-zeros-many-grid-sharp-rectangularity-test.md) reduces independently marked grids with one common origin to the weighted norm sum d_j² z_j² on a lower unit triangular lattice T Z^d. This note replaces a two-choice rounding estimate by an exact two-dimensional calculation. In particular the four-layer equal-weight example q=(1,1,2,4) has worst squared error exactly **355/2048**, not just a strict upper bound below the separate budgets.

## Paired projection

Let i<j be such that column i vanishes strictly between rows i and j. Reduce T_(j,i) modulo 1 and let s be its absolute reduced value, between 0 and 1/2. Set A=d_i², B=d_j², c=B s(1−s). Replace the two separate row budgets (A+B)/4 by the squared covering radius R² of the lattice with basis vectors

    a = (√A, s√B), b = (0, √B).

Indeed, after earlier rows are fixed, leave the coefficient at row i undecided. Round intermediate rows once: their readings do not depend on the pending coefficient. Then jointly choose the coefficients of i and j using the stated lattice; finally round each later row with the chosen coefficients in place. Arbitrary marks and earlier choices only translate the target in the plane. Thus this removes a whole pair budget without moving to a different physical origin. Disjoint ordered intervals [i,j] yield additive savings by repeating the procedure; overlapping intervals are not charged twice. For an orthogonal direct sum of such plane blocks and independent one-dimensional rows the resulting bound is exact.

## The exact gentle-shear formula, and a bound for every shear

For c≤A,
    
    R² = [(A+s²B)(A+(1−s)²B)]/(4A)
       = (A+B)/4 − c/2 + c²/(4A).

To see this, cut the fundamental parallelogram along [a,b]. The two congruent triangles have circumradius given by the product of their three side lengths divided by four times their area. Each triangle is covered by its three vertex balls at that radius: take the weighted mean of the squared vertex distances using the point’s barycentric coordinates and subtract the squared distance to the circumcenter. At the circumcenter o of (0,a,b), every lattice point ma+nb has squared distance minus |o|² equal to

    (|a|²−a·b)m(m−1) + (|b|²−a·b)n(n−1)
       + (a·b)(m+n)(m+n−1).

All three coefficients are nonnegative when c≤A, as are the three integer products. This proves equality, including the endpoint. For arbitrary A,B>0 one can Gauss-reduce a,b before using the same triangle formula: arrange the shorter vector first, subtract a nearest integer multiple of it from the other, swap and repeat if required, then choose the signs to give nonnegative dot product. Each repeated swap reduces the shorter length; discreteness gives termination, and the final dot product is at most half the shorter squared length.

Even without reduction, if A<c, increase A to c in the norm before taking the minimum over lifts and maximum over marks. The squared radius increases monotonically under this change and equals B/4 at the endpoint A=c. Consequently in *all* cases the gain over the separate budgets is at least min(A,c)/4. This also shows why a linear lower bound in B s alone is not the right quantity without accounting for the earlier axis or doing a full planar calculation.

## Exact check at widths (1,1,2,4)

The normalized masses give (d₁²,d₂²,d₃²)=(1/2,1/6,3/64). Column 1 below its diagonal is (−1,−4/3); column 2 has lower entry −2/3. Adding column 2 to column 1 and then twice column 3 clears column 1. Adding column 3 to column 2 leaves just s=1/3 in the last two rows. Hence A=1/6, B=3/64, c=1/96; the loss is 1/8+99/2048=355/2048. The exact gain is 31/6144. In dimensionless coordinates, the plane hole is (15/32,1/2) and its three nearest lattice sites correspond to (m,n)=(0,0),(0,1),(1,0). The integer numerator of the tested squared distance on denominator 6144 is (15−32m)²+8(3−2m−6n)²; its minimum is 297. The one-dimensional coordinate independently takes its midpoint.

## Dictionary and source boundary

The [rooted-size-change dictionary](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) retains the marked fiber rather than its cardinality. Here the first nonzero carry of a marked column identifies exactly where an earlier decision may be left unresolved and then paid for jointly. The [Fano endpoint-trade calculation](https://github.com/eliottcassidy2000/math/blob/d01473caf5cd65dc0c88d1d7f5d6328900735ea3/research/septenary39-four-exit-trades-and-order-four-cover.md) uses a related separation of unchanged interior and live boundary, but in the Fano problem the interior must still pass actual cell capacities. The present result is a scalar norm bound, not a transport or positivity theorem for the Fano bank.

At the pinned original [M06609, lines 76–105](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M06609.lean#L76-L105), the finite-measure displacement lemma w037161 is used by w756577 for one rounding and w363269 for a two-sided comparison. The paired plane proof above is an independent finite-model strengthening of a simultaneous rounding bound, not a claim that the Lean source assumes such a lattice. To use it in the reconstruction one would have to exhibit the same marked coefficient on both actual comparison maps and verify that the coupled minimizer is still an admissible lift. Neither the local argument nor the [verification index](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) gives that cross-prime identification.
