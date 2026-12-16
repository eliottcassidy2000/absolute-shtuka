# Project 13 monomial field: a sharp inverse length and an elliptic extremizer

## Pinned crosswalk

* Reading edition [5e27621](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/5e2762172931b340051791e5d81501e3be4f5701), merged #727, traces [the monomial field](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/5e2762172931b340051791e5d81501e3be4f5701/Guides/AbcInequalityFields.md#the-monomial-coefficient-identity). Its `coeff_aeval_prod_of_not_related` is original `w130261` in [Project 13 P.M70031:228–250](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-13/src/P/M70031.lean#L228-L250). The type is `w159064`. The assembly actually passes `monomial := w130261` at [P.M96868:416](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-13/src/P/M96868.lean#L416).
* The leading coefficient argument uses the weight ((m+2)d_{away}+\nu_{i_2}). The reduction to generator differences is original [P.M70031:160–226](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-13/src/P/M70031.lean#L160-L226). After substitution, the truncated inverse sends each G_i to X_i modulo total degree m. The errors behind the original branches are: outside variables for i₁; squares of the outside ideal for i₂; those same squares or X_{i₂} for other i. This note independently takes an exact consequence of those normalized ideal inclusions. It does not claim to rebuild Lean or replace the source's lexicographic weight in its downstream estimates.

## A smaller weight that answers a different question

Work over any commutative coefficient ring R in (A=R[x,y,z_1,\ldots,z_{n-2}]/(x,y,z_1,\ldots,z_{n-2})^m), where (x=X_{i_1}, y=X_{i_2}). Put (I=(y,z_1,\ldots,z_{n-2})). Denote by T a substitution satisfying the normalized source conditions:
`T(x)-x ∈ I`, `T(y)-y ∈ I²`, and `T(z_j)-z_j ∈ I²+(y)`.
Let N=T−Id as an R-linear operator.

For n≥3 and m≥2, the exact universal nilpotence index is **3m−3**. For n=2 it is **m**. For m=1, N=0. Thus the formal linear inverse `T^{-1}=Id−N+N²−...` terminates uniformly at these sharp indices and is also the substitution inverse. This statement is about a normalized triangular jet, not the size of coefficients or convergence in the untruncated ring.

Assign weights 0,3,2 to x,y,z respectively. Every allowed error strictly increases weight; the nonempty weight-zero part consists only of x monomials, and each change to it has weight at least two. No monomial has weight one. Thus the first application of N sends everything into weights ≥2 and every further application raises weight at least one. The largest available weight is 3(m−1); this gives the claimed upper bound. This smaller weight does not have to reproduce the whole pair order used in the original theorem. In rank two the analogous argument uses y-weight 1: y-count rises by at least one at each step and is bounded by m−1.

Sharp rank-two example: (T(x)=x+y), (T(y)=y+y^2). Then N(x)=y, and the lowest-degree increment of (N(y^j)) is (j y^{j+1}). Hence (N^{m-1}x=(m-2)!y^{m-1}\ne0) over Q. In rank ≥3 take one z and (T(x)=x+z, T(z)=z+y, T(y)=y+z^2). The sequence of transitions x→z→y followed by repeatedly sending one y to two z and each z back to y has length 3m−4 to (y^{m-1}). Every coefficient in all these substitutions after subtracting the unchanged monomial is nonnegative over Q, so the top coefficient cannot cancel. Both examples satisfy the normalized source hypotheses with identity inverse frame before the marked change.

## Exact extremal coefficient from a cubic curve

Set (k=m-1) in the rank-three example. After the first step (N(x)=z), only weight-one changes can contribute to the final nonzero (N^{3k-1}x). On y,z the weight-one part of N is exactly the derivation (D=y\partial_z+z^2\partial_y). Thus the coefficient is determined by the formal flow (z'=y, y'=z^2), starting from z=0 and value y=Y. It conserves ( (z')^2-2z^3/3=Y^2); for nonzero Y the cubic is nonsingular over Q(Y). This is a genuine flow identity for a sharp coefficient, not an identification of the Lean carrier with an elliptic curve.

Writing (z(t)=\sum_{k\ge1} b_kY^kt^{3k-2}) gives (b_1=1) and
`b_k = sum_(i+j=k) b_i b_j / ((3k−2)(3k−3))`.
Equivalently (d_k=(3k-2)!b_k) is the integer sequence with (d_1=1) and
`d_k = sum_(i+j=k) binom(3k−4,3i−2) d_i d_j`.
The exact final jet is (N^{3k-1}x=d_k y^k). The first values are 1, 2, 20, 600, 39600. Positivity gives a second sharpness proof. In small characteristic particular top coefficients can vanish; the universal bound is sharp across rings, not a promise that every characteristic attains it.
