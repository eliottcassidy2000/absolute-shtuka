# Eight normalized types of the nonsemisimple five-seam exception

The [dimension-four five-seam census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d0d03d9248b763ca14354cb4db6a910472d08f90/research/gauss-project11-five-binary-seams-f16-common-plane-exception.md) finds 16 exceptional choices of B for a fixed nonsemisimple A. These split into **eight simultaneous-conjugacy classes**: four singleton orbits and four orbits of size three under the centralizer of A. This is a classification with the five seams ordered and the first three normalized, not a classification after reordering the seams.

Identify V with F₄², choose ω²+ω+1=0, and set

    A(x,y)=(ωx+y, ωy).

Its minimal polynomial over F₂ is (T²+T+1)²; its unique invariant binary two-plane is U=F₄×{0}. Indeed a two-dimensional invariant plane must have the irreducible quadratic minimal polynomial, hence is the kernel of A²+A+I, which equals U.

For an exceptional B we must have B|U=A|U+I. Moreover the induced two-dimensional quotient map B̄ must make B̄, B̄+I and B̄+Ā invertible. To see it is forced, an invertible binary 2×2 matrix with no fixed nonzero vector acts as a 3-cycle on the three nonzero vectors. There are exactly two such matrices, Ā and Ā+I; B̄+Ā excludes the first. Thus

    B(x,y)=((ω+1)x+D(y),(ω+1)y),

where D is any F₂-linear endomorphism of F₄. Conversely these 16 maps are admissible: the diagonal blocks of B, B+I, B+A are respectively scalar ω+1, ω, 1, all invertible, regardless of D. Every such map has the common-plane patch, and the cited census establishes that there are no other extra patches for this A.

## Classifying cross terms without enumerating matrices

Write D(y)=s y+t y², with s,t∈F₄. The decomposition is unique: if s y+t y² vanishes on all four field elements, the degree-two polynomial is zero. The centralizer of A consists of (x,y)↦(a x+b y,a y), with a≠0 and b arbitrary in F₄. One way to derive this is that A²=ω² I, so every commuting binary map is already F₄-linear. Commuting with the residual nilpotent matrix gives the displayed form.

Conjugation sends D to aD(a⁻¹y). The b terms cancel because the two diagonal terms of B are equal scalars. Thus s stays fixed, and t moves to a⁻¹t. For each of the four s there is one class with t=0 and one with t≠0, the latter having three elements. This splits those 16 cross-block choices into their precise normalized symmetry types. The distinction is visible locally: t=0 is the class in which B is itself F₄-linear, although the ordered five-seam system still cannot be a Desarguesian F₁₆ spread because A has repeated minimal factor.

As a secondary read, A and B commute exactly when t=0: the off-diagonal commutator is ωD+Dω, which equals t(ω+ω²)y²=t y². Thus the four singleton classes commute and the remaining twelve named B do not. The patch dimension alone cannot see that distinction.

This is a finite classification of marked binary planes, not integral descent.
