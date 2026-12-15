# What one Frobenius closure does and does not retain

This answers the predecessor question for the [one-point repaired F4 bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1db149d3814dec6f8d21ac1947a70d7ada42247a/sources/fermat-f4-nonsplit-bank-one-mark-frobenius-repair.md), not for the actual mod-25 Witt chart.

Let U be a 12-label closure and let B and sigma(B) be its two exceptional 11-label predecessors. The unique empty line is rational. Move it to infinity over F2, and normalize each point with final coordinate 1. Now B and sigma(B) share ten *numerical* projective covectors in that normalization, including four F2-rational affine ones. The added point is not one of the common ten: it completes the sole differing conjugate pair. Reading U alone cannot select its predecessor.

There is a small numerical selector **if computed on the predecessor before taking the closure**. Let S(B) be the sum of its eleven normalized affine vectors. Then
```
S(B) − S(sigma(B)) = r − sigma(r) = delta in F_2^2 minus zero,
```
where r denotes the point in B outside sigma(B). Thus a prescribed branch is distinguished by an F2-rational linear form exactly when that form does not annihilate delta. This needs one rational scalar if the closure and hence its difference direction are known. A uniform fixed rational bank for all closures needs exactly two: two independent forms suffice, and a single form misses one of the three directions. All three directions occur, since GL_2(F2) transports any one example transitively. If a numerical F4-valued form need not itself be Frobenius-fixed, then just x+a y works uniformly, since its restriction to F2^2 is injective. This distinction is between one coordinate of a non-descended output and two coordinates in the descended chart.

The selector is a relative first-Vieta coordinate of the affine point set (up to the standard sign convention), so it is analogous to a root-sum difference. But the numerical covectors here live over F4, not in the Artin–Schreier carrier over F5. The abstract five-point action can be labeled by F5, but that is a permutation labeling, not a field embedding or an identification of the original Witt input. Neither the closure alone nor the finite permutation equivalence certifies that the marked scalar survives Witt elimination.
