# A sharp degree window for unrestricted old Witt corrections

The [three-direction proof](https://github.com/eliottcassidy2000/abstract-structures/blob/a203a2e598b9315dceaa1e00ade3fbb55daa5fce/abstract-concepts/witt-three-direction-carry-no-degree-ceiling.md) uses a binary extreme monomial to price a high old correction. In arbitrary dimension there is an exact universal lower bound from the highest ordinary degree alone, independent of all lower corrections or of the number of prescribed output components.

Let an old correction have a nonzero top component at total degree L>m, in the old box of exponents 0,…,m−1. Write
```
L = q(m−1)+r,   0≤r<m−1.
```
Then the two-positive-leg carry has flattening rank at least **m^q(r+1)−2**. For a vector-valued bank apply this to any output component reaching L; its flattening and tensor rank lower-bound those of the joint bank. The bound from L alone is sharp, attained by a single old monomial without the prescribed lower marks.

## Extreme monomial minor in all variables

Choose any monomial order and let y^a be the largest nonzero monomial of the highest scalar component. Index rows by the proper nonconstant divisors y^b of y^a and columns by the corresponding complements y^(a−b). Sort the divisors first by ordinary degree, then by the chosen monomial order, and use matching order for the complements. The diagonal entry is the nonzero coefficient value at y^a. A row of greater degree than its matched column index would pair to total degree greater than L, so is zero. At equal degree, a later divisor y^b than the column's indexed divisor y^c satisfies y^b>y^c. Multiplying by y^(a−c) makes the product larger than y^a, so the entry again vanishes (including when the product is zero in the truncated ring). This gives a triangular minor of size
```
prod_i (a_i+1) − 2.
```
The argument works for every exposed monomial in the convex hull of the degree-L support: choose exposing weights, add a common constant to make them positive (all those monomials have the same degree), then use a monomial order refining the weights. Thus it also constrains where any high component can have an exposed mark.

For fixed sum L and box cap m−1 the product is minimized by packing exponents into q full places and one remainder. Indeed transferring a unit from a smaller positive exponent a to a larger exponent b<m−1 decreases the pair product by b+1−a>0. The monomial with packed exponents attains the bound: its proper nonconstant decompositions are exactly the nonzero entries in its carry, with one per row and column. No assumption on characteristic is needed for this bound.

## Application to a possible four-direction gap

A bank of k independent marked outputs already has an attaining construction of cost k(m−1) with no old correction. A proposed equally small or smaller bank may therefore be discarded if m^q(r+1)−2>k(m−1). In particular for 3≤k≤m, **only degrees through m+k−3 can matter**: degree m+k−2 already gives the lower bound km−2>k(m−1), and the bound is increasing. At k=3 this recovers the exact high-degree loss in the linked result.

For k=4 and m≥9, the *only* high degree that can possibly remain is m+1. Furthermore every vertex of its support polytope must, up to permutation, have type (m−1,2) or (m−2,3): three or more positive places cost at least 4m−2 by packing while retaining those places, and in two places the next product is 5(m−2), whose rank bound exceeds 4(m−1). The same filter applies to a single marked report whose candidate budget is 4(m−1). This does not settle the exposed two-place cases or rule out non-exposed multivariate terms. It narrows the unrestricted odd-characteristic problem, rather than replacing the [binary Eggert argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5e4329285cb2e7df71746dc271528e8cb017b10e/sources/hardy-witt-unrestricted-joint-carry-eggert-socle-reduction.md).

This is a finite coefficient-interface result, not an extraction from the Lean witness.
