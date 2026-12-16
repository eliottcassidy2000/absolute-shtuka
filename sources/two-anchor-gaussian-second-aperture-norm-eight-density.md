# The second determinant-improvement aperture on the fixed Gaussian tower

Extend the [first aperture result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/12e75726b20d39ded0d39be2e8b8fa91325c88a3/sources/two-anchor-gaussian-first-determinant-improvement-aperture.md) for the fixed mark U²=−4, U≡1 mod 5 and anchors 0,5. Write R=5^(m/2) at precision m. Compare the determinant of the shortest Gaussian frame with all frames of height ≤CR.

Through C=√2 there are now two more competitors, the norm-eight cofactors **2+2i and 2−2i**. Put
```
α+ = arctan(2/11)/2,   α− = arctan(1/7)/2,
β = arctan(1/8)/2,
δ5 = arccos(min(1,2C/√5)),   δ8 = arccos(C/√2).
```
The exact density of rungs admitting strict determinant improvement for 0≤C≤√2 is
```
[(α+−δ5)_+ +(α−−δ5)_+ +4(β−δ8)_+]/π.
```
The second aperture starts at **√2 cos β**, with no new strict improvement at equality. At C=√2, the density is **0.13037503949…**, compared with 0.05120819… before norm eight enters. These densities hold along every fixed infinite arithmetic progression of rungs.

## Admissible cofactors

Use the reference Gaussian power g^m, g=1+2i. Since this differs from (2−i)^m by a unit and g≡1 mod 2, its imaginary part is even and its real part odd. Write a+2di=g^m w. For an aperture C, necessarily norm(w)≤5C². The following cofactor filter is independent of m≥1:

* Im(w) must be even.
* The Gaussian prime conjugate to 2−i must not divide w (this is exactly good reduction at 5 once the marked Gaussian prime divides g^m).
* No odd rational prime may divide w, because away from 5 the power g^m is invertible mod that prime and 2 is a unit.
* If Re(w) is even, Im(w) cannot be divisible by 4. In that case the imaginary coordinate of g^m w is congruent to Im(w) modulo 4 because g^m≡1+2mi mod 4. This is exactly the remaining primitivity test at 2.

Up to sign and for norm at most 10, this gives 1, 2i, g, 2+2i, 2−2i. Norm two and ten fail parity, norm nine fails primitivity or parity, and of the norm-five choices only g has the required Gaussian prime support. The norm-four cofactor increases the reference determinant by four and cannot improve it.

## New angular intervals

For a norm-eight cofactor let s be the argument of g^m w modulo π. The determinant improves iff 8|sin 2s|<|cos 2s|, since the cofactor angle relative to the reference is ±π/4. The height constraint excludes the neighborhood of s=0 (it requires |cos s|≤1/2). For s=π/2±δ the determinant condition is precisely δ<β. The imaginary-coordinate height condition is δ≥δ8; the real-coordinate constraint is then automatic whenever that interval is nonempty. For each cofactor the two sides have total length 2(β−δ8)_+. In the reference angle, their centers are π/4 and 3π/4. These lie away from the norm-five interval center π/2−arg(g)=arctan(1/2) and the two norm-five half-widths, so no overlap correction is needed. The [irrational angular rotation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0a93dadfb92c2922d3e8e906e0d7333c81eeb985/sources/two-anchor-gaussian-normalized-height-distribution.md) turns the combined length into density. A 200,000-angle midpoint grid independently gave 0.13037 at C=√2; the density is from the exact intervals, not the grid.

At any fixed larger aperture the same m-independent filter and finite disk give an exact algorithm: take the union of all cofactor angle intervals satisfying both height and strict determinant improvement. Above √2 this note does not classify the overlaps. This is the same fixed comparison, not general absolute shtuka gluing.
