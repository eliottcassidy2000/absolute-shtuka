# The marked Witt conic algebra needs exactly 19 generators and is normal

In the weight-115 generated plane algebra of the [conic cap result](https://github.com/eliottcassidy2000/math/blob/9334c8930c5a6a02fd403845dcfd8b593184c789/research/witt-order75-conic-full-shared-cap-hilbert-function.md), let v_i be the three marked weighted point orders (tangent and normal coordinates of weights 1 and 2). Encode imposed nonnegative orders by formal marks T_i. The multigraded algebra is
```
R = direct sum of W(m,n₁,n₂,n₃) T₁^n₁ T₂^n₂ T₃^n₃,
W(m,n) = {homogeneous degree-m forms f : v_i(f)≥n_i for every i}.
```
The [chord construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bce3adcf26e000e8857a8a853685687f64945f4f/sources/witt-conic-independent-cap-marks-finite-generators.md) gives generators in degrees one and two. The **minimum homogeneous generating list** has exactly 15 degree-one and four degree-two elements. Moreover R is integrally closed, even though its multidegree support has the [parity holes](https://github.com/eliottcassidy2000/math/blob/48d40ebd8e5d050a6a5d9a96fc0dc2f7024dcd9f/research/heraclitus-witt-conic-three-cap-parity-holes.md).

## Exactly which conic marks are independent

Degree one has dimension 3 for zero marks, dimension 2 for each of three one-mark choices, and dimension 1 for each of six two-mark choices (three tangents and three chords). These 15 elements are all necessary, as degree zero has only scalars.

By lifting binary root pairs to secants or tangents, any restriction to the conic is spanned by products of marked degree-one elements: assign the required marked root copies to their respective lines. As in the previous proof, working over the algebraic closure and then descending the spanning assertion is valid. The kernel of restriction in degree two is the conic Q with a tag n satisfying n_i≤2. For |n|≤4 even these conic elements are products of degree-one elements in their own grade.

To prove this last assertion, first take |n|=4. There are two cases up to permutation. For (2,2,0), compare the product of the two corresponding tangents with the square of their chord. For (2,1,1), compare the doubled point's tangent times the other two points' chord with the product of its two chords to those points. In each case, after a scalar normalization, the difference has zero restriction and is a nonzero multiple of Q, since the two factorizations are different. For smaller |n|, extend the demands to a vector at sum four with entries ≤2, and then forget the extra tags in those same two products.

Thus only the marks (2,2,2) and the three permutations of (2,2,1) need their own Q generators. They are necessary: any product of two degree-one elements carries at most four marks. They suffice in all degrees, since dividing by Q in the restriction kernel reduces each demand by two down to zero, and reattaching Q with the componentwise clipped tag restores exactly the original demands. This proves minimality.

## Normality despite holes

Extend each projective weighted point order to a valuation on the rational plane-coordinate field by giving a homogeneous unit coordinate at that point weight zero. In affine coordinates built from that unit and its tangent and normal ratios, this is the monomial valuation of weights (0,1,2). Extend it to the field with the three independent tag variables by assigning T_i value −1 for the i-th valuation, and the other two tags value zero; use the Gauss rule on distinct tag monomials. The three valuation conditions, intersected with the polynomial ring in the plane and tag variables, define exactly R.

For this last identification there is no cancellation across different homogeneous degrees of a form: after choosing the point's unit coordinate, distinct homogeneous degrees have distinct powers of that coordinate, algebraically independent of the leading tangent and normal ratios. Likewise the Gauss tag valuation does not mix distinct tag monomials. Each valuation ring is integrally closed, and the polynomial ring is integrally closed, hence their intersection is integrally closed. A missing multidegree which appears on doubling is therefore not an example of an integral element missing from R. Taking a square root of an element in a nonempty doubled degree need not give a rational function in this algebra's fraction field.

This is normality and minimal generation for the three-marked **generated algebra**, not for the full Witt filtration or a proof of an arithmetic comparison.
