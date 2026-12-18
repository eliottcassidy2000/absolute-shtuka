# Stabilization for every fixed excess in the three-chart Witt algebra

Continue the [exact conic floor](https://github.com/eliottcassidy2000/math/blob/c4b3a1040db10474018a2615056feeaa8d21a604/research/witt-order75-conic-cancellation-exact-all-product-caps.md). Let V_(m,d) be the homogeneous degree-m polynomials in the independent named generators g,a,b that obey common chart cap 76m+d. Let Q be the invariant quadratic of cap 152, and let C be the product of the [three rotated generators](https://github.com/eliottcassidy2000/absolute-shtuka/blob/de0d3455803d4d6e83d5c8b4ef0317011fc61f8c/sources/witt-weight115-orbit-product-balanced-chart-budget.md). C is invariant, has ordinary degree 3, and exactly excess 1.

For every integer d≥0 and m≥0 with m>3d,

    V_(m,d) = Q · V_(m−2,d),

where negative degree means zero. In particular dimensions stabilize separately on the two degree parities once the degree reaches the corresponding first degree at or below 3d. At the boundary m=3d we have the exact split

    V_(3d,d) = Q · V_(3d−2,d) ⊕ K C^d.

The result concerns the generated algebra, not the whole Witt filtration. In particular it gives the complete excess-one sequence: dimensions 1,3,3,4,3,4,… in degrees 0,1,2,3,4,5,… .

**Proof.** The three marked points on the smooth conic are distinct. In the chart at each point, the two local coordinates have vanishing orders 1 and 2. The weighted cap test forces any section from V_(m,d) to vanish to order at least m−d at each point. A degree-m form restricts to degree 2m on the conic, so if m>3d the three multiplicities already exceed its full degree. Then Q divides the form. All slot degrees are additive under multiplication, and Q has degree 152 in both slots in every chart; division gives exactly the same excess with m lowered by 2. The reverse inclusion follows from the same additivity.

For m=3d the total required order equals the degree. The space of possible restricted sections is at most one-dimensional, since a section with the specified zero divisor is unique up to scale on a smooth projective conic. C^d belongs to the cap and does not vanish identically on the conic: the irreducible quadratic cannot divide a product of linear factors. Thus this one-dimensional space is attained, and the kernel of restriction is exactly Q·V_(3d−2,d).

For d=1, all three linear directions qualify. At m=2 the cap removes exactly a^2 in the X frame; the other slot and charts enforce the analogous vanishing of the quadratic at each of the three distinct marked points. These are independent evaluation conditions even if the points were collinear: for each point use a product of two lines, one through each other point and neither through the point being tested. Thus V_(2,1) has dimension 6−3=3. The boundary formula gives dim V_(3,1)=4. The stabilization therefore gives **three in positive even degrees, four in odd degrees ≥3**, with dimensions 1 and 3 at 0 and 1.
