# Third Gaussian determinant aperture and the exact height-two density

Keep the fixed mark and anchors from the [norm-eight aperture calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ad79c914e0dcc21e39617877cadd598c1c409ec3/sources/two-anchor-gaussian-second-aperture-norm-eight-density.md). Cap height by C times 5^(m/2). Between C=√2 and C=2, the only additional strict determinant improvements come from the two Gaussian cofactors **3±2i**, of norm 13. The opening threshold is
```
(√13/2) cos(arctan(3/41)/2) = 1.801573562427106…
```
At C=2, the exact fraction of improving rungs, along any fixed arithmetic progression as well, is **0.17554227479678…**.

## A necessary height floor for any high-norm competitor

For a primitive cofactor of norm Q, with argument s after multiplication by the reference, strict improvement requires Q|sin(2s)|<1, by comparison with the largest normalized reference determinant. Thus s is within ε_Q=(arcsin(1/Q))/2 of an axis. Near the real axis the normalized height is at least √Q cos ε_Q, and near the imaginary axis it is at least (√Q/2) cos ε_Q. In particular **all Q≥17** are ruled out at C≤2: this floor already exceeds 2 at Q=17 and increases thereafter. This is stronger than the disk bound Q≤5C² when the question is strict determinant improvement rather than simple feasibility.

Below Q=17 the earlier cofactor filter leaves the old cofactors plus 3±2i. The only norm-sixteen representations are axial multiples of four, excluded by primitivity at 2; the other intervening norms either fail the sum-of-squares test or have an odd imaginary coordinate. Both norm-thirteen candidates pass the same primitivity and marked-prime test.

## Added interval lengths

For 3+2i put φ=arctan(2/3). Then sin(2φ)=12/13 and cos(2φ)=5/13. At the prospective improved angle s=π/2±δ, compare 13 sin(2δ) with |sin(2s−2φ)|. The upper bounds on tan(2δ) are 2/29 and 3/41 on the two sides. The mirror cofactor swaps them. Neither interval meets the old norm-five or norm-eight intervals: their centers in the reference angle are π/2∓φ, separated from every old center by more than the sum of the corresponding half-widths. For √2≤C≤2 put δ13=arccos(min(1,2C/√13)); the additional density is
```
2[(arctan(2/29)/2−δ13)_+ + (arctan(3/41)/2−δ13)_+]/π.
```
At C=2 this adds (arctan(2/29)+arctan(3/41))/π to the saturated lower-norm density 0.1303750394959…. The higher norms cannot sneak in via angles that satisfy the box but miss the determinant bound. This compares frames for one fixed two-anchor target only.
