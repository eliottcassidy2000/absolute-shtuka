# Project 04: exact Frobenius cutoff of the actual padding step

The recent [conductor crosswalk](https://github.com/eliottcassidy2000/absolute-shtuka/blob/59e8924b75d4e88e28bd13b51243f8694f6cecce/sources/project04-period-one-and-exact-polynomial-conductor.md) found the smaller inequality already accepted by the inner reconstruction theorem. Following its proof one file deeper improves it again, and this time identifies an exact cutoff for the specific padding step.

[M32187:v578396 and w865349](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M32187.lean#L23-L65) start with two grades m and b=c m+1 (in the actual application c=n+1). Let g be the nonzero degree-m generator of the marked tuple, and h a nonzero degree-b span witness. To bring all ratios into the nominated degree w, the only numerical input the proof consumes is

    w = m + b + a m + j b,    a,j ≥ 0.

It pads numerator and denominator by the same g^a h^j; all resulting ratios are unchanged. No estimates on h are spent in this move.

The exact attainment test is:
1. Reject w<m+b, otherwise set r=w−m−b and j=r mod m, taking 0≤j<m.
2. The degree is attainable by this proof iff r≥j b. When it is, a=(r−j b)/m.

In fact b≡1 mod m, so every candidate j is congruent to r; the chosen j is the least nonnegative one. For m≥2 the largest unattainable r is (m−1)b−m=mb−m−b: in normalized residue j the largest missing value is j b−m, and the maximum occurs at j=m−1. For m=1 there is no missing nonnegative r. Therefore the sharp cutoff of this particular padding method is

    w ≥ mb+1 = (n+1)m²+m+1.

For m≥2, w=mb fails this test; for m=1 it fails the required initial degree m+b. This removes (n+2)m from the earlier inner bound, and removes m²+(2n+3)m+n+1 from the advertised outer bound. All the rest of M32187:w865349, M10301:v929462 and the M46801 descent can stay identical after replacing the padding lemma. The criterion also preserves scattered early success degrees rather than rounding everything to a tail.

This is sharp for the two named receipts and the displayed shift, not necessarily for Project 04's actual valuation spaces. If more nonzero grades h_i are available, the exact same proof up to the line choosing the common multiplier allows any nonnegative combination of those grades. The attainable residual degrees then use their joint residue bank, not independent residue tests. That is where one can still improve the conductor without touching the valuation or field descent theorems.
