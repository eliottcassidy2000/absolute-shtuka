# In dimension five the bivector residual still vanishes

The [five-seam rigidity proof from dimension six](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8e317afcf2f6744de3e6dee106917bc5d07e1458/research/gauss-project11-five-transverse-seams-rigid-from-six.md) has two steps: the top coefficients globalize an affine selector, then a quadratic bivector kills the residual. The second step already works in **dimension five**. Consequently, whenever D=I+A+B is nonzero, only the affine-selector step remains in dimension five. There is also rigidity in the subcase where D is invertible and the actual selector has zero affine offset.

Normalize to the axes and three graphs I,A,B. If the selector is one fixed operator in their binary span, subtract its whole-seam realization as in the cited proof. For each nonzero s in U=ker D the residual is a bit f(s) times the four-point plane with second-coordinate points 0,s,As,s+As. There is no other residual off the vertical axis. Its missing-two-bit coefficients give a degree-at-most-two bivector G(s), equal at nonzero s in U to f(s)(s∧As), and zero outside U.

## The borderline affine fiber has size at most two

If codim U≥3, the indicator factor of U requires degree at least three for any nonzero component of G. If codim U=2, restriction to U is constant. Since U has dimension three, a nonzero constant cannot account for all its nonzero s: a fixed nonzero decomposable bivector specifies one two-plane containing s.

If codim U=1, U has dimension four and G restricted to it is affine. Suppose it is nonzero. A fiber of a nonzero value contains at most three nonzero vectors: every such s belongs to the value's two-plane. All nonempty affine fibers have equal power-of-two size. In particular a nonzero fiber cannot have size eight or more. If the common fiber size is four, the image has four elements and therefore at least three nonzero values. Each nonzero fiber must contain the unique point zero, impossible for disjoint fibers. Hence the common fiber size is at most two.

Compare G on U with Q(s)=s∧As. At nonzero s they agree outside the zero fiber of G. At s=0 allow a further discrepancy, so their difference is supported on at most three points. A nonzero scalar component of degree at most two on four binary coordinates has support at least four (the standard Reed–Muller minimum-distance bound, or induction on the last variable). Thus G=Q. But Q cannot be affine: polarization gives s∧At+t∧As=0 for independent s,t, forcing As and At into span(s,t) by expanding in a basis extending them. Varying t forces As in span(s), excluded by invertibility of A and A+I. This is a contradiction. With G zero no nonzero fiber residual remains; the vertical indicator accounts for the final constant as before.

## A dimension-five selector subcase

If D is invertible, all nonzero sums of I,A,B are invertible, so agreement subspaces for distinct selector sums intersect only at zero when the selector is linear. If none is global and their largest dimension is at most two, they cover at most 8·3=24 nonzero vectors. If its dimension is three, every other direction has dimension at most two, so the coverage is at most 7+7·3=28. If it is four, the coverage is at most 15+7=22. Each is less than 31. Thus a linear selector is global in this subcase and the seam is rigid. This leaves nonzero affine offsets and potentially singular D in the general dimension-five selector problem, as well as the need to manage any normalization where D vanishes.

This sharpens a finite binary rigidity argument; it is not a full dimension-five classification or an integral descent result.
