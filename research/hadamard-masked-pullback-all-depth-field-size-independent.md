# A field-size bound for all-depth pullback optimization independent of exponent size

In the [masked matching law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b0dc2ae91da017caa68b2fdb67c4d9afd7e61abe/research/pullback-clipped-defect-rectangular-and-masked-matching-law.md), a sufficient field size for simultaneously attaining every depth was linear in the largest exponents. There is an exponent-independent certificate. If the comparison board has m target rows, n source columns, and maximum matching size r, then
```
q > (m+n+1)(2r+1)
``
is sufficient. This is an upper bound, not a sharp minimum for every mask.

Use the matching weights w_ji(h)=min(h,b_j)−max(h−a_i,0)−c_ji on all finite-cost edges and allow the empty matching. Split the real depth axis at finite a_i,b_j, using either adjacent closed band at boundary points. In one band any matching has an affine weight of integer slope in [−r,r]. Keep one matching with largest intercept for each slope. The maximum of those at most 2r+1 affine functions is exactly the unrestricted envelope throughout the band. No need to test an individual witness at every integer depth.

For each retained nonempty matching, read the square submatrix on its chosen rows and columns. Among matchings on precisely those rows and columns it has minimum floor sum Σ c_ji, because all their other terms are row/column terms and cancel in the comparison with each other. Thus the leading coefficient of its determinant is a fixed nonzero multilinear polynomial in the leading residue entries, independent of h within or across bands. Its monomials are the minimum-floor permutations. Choose a leading residue array on which all these finitely many selected polynomials are nonzero. Their product is nonzero with degree in any variable at most the number of distinct selected submatrices, bounded by (m+n+1)(2r+1). Evaluation on the finite-field grid gives the stated sufficient threshold by interpolation. The same physical comparison then attains the exact matching optimum at every depth.

A tighter **instance-specific bound** replaces the product count by the maximum number of selected witness polynomials actually involving one fixed physical cell. One can discard any line never supporting the upper envelope, and any duplicate witness minor. When every selected minimum-cost permutation is unique, its witness is a monomial and setting all allowed leading residues to one works over every field, including F2. Arbitrary fixed leading residue prescriptions are not claimed.
