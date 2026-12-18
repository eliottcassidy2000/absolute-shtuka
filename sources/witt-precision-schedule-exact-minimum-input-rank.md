# The input rank of a Witt precision schedule must pay for both sides

Use the [joint output/obstruction realization](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1cd5354813cf5b0856ef5dce484d8b71e3d792d6/sources/witt-precision-schedule-minimum-target-dimension.md). Write J for the number of upward jumps of the extra-depth schedule (including from t(0)=0), B for the set of downward turns defined there, and L for its eventual height. Among unrestricted integral linear charts (D,E), the exact minimum **input rank** is
```
rank X = J+|B|.
```
The minimum rank of the compatibility target is J, and the minimum rank of the evaluation target is |B|+1_(L>0). All three minima are simultaneously attainable. This is about free lattices and linear charts; for a faithful algebra-module realization there may be extra bookkeeping dimensions.

The Smith decomposition of D splits its input rank between the exact kernel and the directions of its nonzero invariant factors. At least J of the latter are nonunit, by the [upward-jump theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2bbd0a1e6500bbe09d7e22e036a70fb32a9cdd00/sources/witt-precision-schedule-minimum-smith-obstructions.md). The downward-turn theorem forces a target coordinate with finite positive quotient exponent k for each k∈B. Such a coordinate needs a nonzero pivot in E(ker D). Hence that genuine evaluation image has rank at least |B|, so ker D also has rank at least |B|. These bounds use disjoint parts of the input, which is why they add rather than take a maximum.

The prior construction uses exactly J nonzero compatibility columns and one additional clean kernel column for each finite output exponent. It does not add a clean column for the free quotient coordinate, and no target row outside the J obstruction pivots is needed. This proves equality. One can also read an invariant of *all* jointly minimal charts: their nonzero compatibility Smith factors are all nonunits, their clean kernel maps injectively onto the true evaluation image, and the finite nonzero evaluation quotient exponents are exactly B. Indeed any additional kernel dimension, pivot, output coordinate, or nonzero compatibility row exceeds one of the three minima.

For the schedule 0,5,5,4,4,3,2,2,1,0,… the input rank is therefore four (one obstructed and three clean), while the compatibility and evaluation target ranks are one and three. This does not estimate the size of the actual Lean operator chart or furnish cross-prime transport.
