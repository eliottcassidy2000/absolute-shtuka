# Full Smith spectra for the Project 07 translation lattice

The [weighted-jet denominator](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fa4c250454cbec5922e629f9764553e46f77644d/sources/project07-split-shift-weighted-jet-denominator.md) computes the cost of an individual marked polynomial. There is a complementary exact calculation for the *whole translation operator*: its Smith exponents depend on the chosen degree filtration. Work locally over a DVR R with uniformizer π and fraction field K; negative exponents are allowed before clearing denominators.

For b∈K with pole depth d=max(0,−v(b)), translation on R[U] of degree ≤m has relative Smith exponents
```
   d(2i−m),  i=0,…,m.
```
Indeed, homogenizing gives the m-th symmetric power of the 2×2 substitution matrix with diagonal 1 and upper entry b (or its transpose, depending on basis convention). The original 2×2 matrix has minimum valuation −d and determinant valuation zero, so its Smith form is diag(π^−d,π^d). Integral invertible changes of coordinates act integrally and invertibly on ordinary homogeneous polynomial coefficients, in every residue characteristic. The diagonal acts on monomials, giving the displayed exponents. No division by binomial coefficients or factorials occurs.

For bidegree ≤(m,n) the lattice is a tensor product of the two homogenized polynomial lattices. At split pole depths d,e its exact exponent multiset is therefore
```
   d(2i−m)+e(2j−n),  0≤i≤m, 0≤j≤n.
```
For total degree ≤h, instead homogenize with one common variable. The 3×3 substitution matrix has a single nontrivial translation column, with entries b,b′. An integral unimodular change of the first two coordinates sends this vector to (b₀,0) where b₀ has pole depth D=max(d,e): after scaling to make the vector integral and primitive, complete it to a basis. Thus the underlying 3×3 exponents are −D,0,D. The total-degree exponent multiset is
```
   D(k−i),  i+j+k=h, i,j,k≥0.
```
These two operator spectra can differ even when their largest denominators agree. They apply to full polynomial lattices; neither diagonalization preserves a prescribed point or the source's distinguished leading coefficient, so the individual marked polynomial still needs its weighted jet.

As an exact comparison, for total degree 8 and depths (2,1) the worst full-lattice cost is 16, even though the marked example has initial weighted cap 12. On bidegree (4,4) the worst cost is 12, but the published marked example adds U⁶+V⁶ and hence is not a member of that rectangular lattice. This separates changing filtration from cancellation within one fixed polynomial. More generally, for any submodule with specified marks one may use the integral Smith frame to compute denominator savings as divisibility constraints on independent coordinates, then impose the marks in that **same** frame. The proof supplies an exact local comparison, not a global realization or height bound.
