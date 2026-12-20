# Four transverse field seams still have minimum-degree rigidity

The [three-seam filtration](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2788179ae4189ff7a2d3842b9511a4fe6e52fcf7/research/erdos-project11-three-seam-degree-filtration.md) uses the three binary projective directions. Add **one** new direction in the field plane K², K=F_(2^n), n≥4: use any four distinct K-lines through zero. Over F₂, every Boolean function pinned to zero at the origin, supported on their union and of degree ≤n is constant on each punctured line with the four constants XORing to zero. Conversely these are all such functions, with every nonzero one having degree exactly n. They form a three-dimensional scalar space, or 64 choices for a two-bit label. The statement concerns supported patches, not general radial repairs or their optimum.

## A small-range affine ratio is constant

Suppose an F₂-affine map T:K→K obeys T(s)/s∈Λ for every s≠0, where Λ⊂K has at most four elements. Write T=L+v. For α∈Λ the equation L(s)+v=αs defines an empty set or an affine space whose direction is ker(L−α). Two such direction spaces have trivial intersection; the solution sets themselves overlap only possibly at zero.

If any nonempty solution space has dimension n, then v=0 and L=α·id, as claimed. Otherwise let d be the maximum dimension of a nonempty one. If d>n/2, the remaining directions have dimensions at most n−d, so the union has size at most 2^d+3·2^(n−d). This is at most 2^(n−1)+3·2^floor((n−1)/2)<2^n−1 for n≥4. If d≤floor(n/2), the bound 4·2^floor(n/2)<2^n−1 works for n≥5. For n=4, reaching 15 nonzero points would require four whole 4-point planes. When v=0, all contain zero, so their union covers at most twelve nonzero points. When v≠0, they are disjoint and avoid zero, so four full planes cannot fit. Thus T(s)/s must be constant and T(0)=0.

## Read the top two coefficient layers

Normalize the four lines by a field-linear coordinate change to s=0 and t=0,s,as, with a≠0,1. Such a change preserves Boolean degree. For s≠0, write f_0(s), f_1(s), f_a(s) for the only possible nonzero values in the t fiber, at 0,s,as. The coefficient of its full t monomial is a constant p, because the total degree is ≤n. Hence f_0+f_1+f_a=p.

For every bit j in t, the coefficient of the monomial missing bit j is affine in s. This coefficient is the XOR over t_j=0, so at s≠0 it equals p plus bit j of f_1(s)s+f_a(s)as. Combining those affine coefficients, subtracting p in each coordinate, gives an affine T with ratio in {0,1,a,1+a}. By the lemma the ratio is constant. Since 1 and a are independent over F₂, f_1 and f_a are both constant on the punctured lines and then so is f_0. Make the vertical line nonvertical by another linear coordinate change and repeat, so all four line values are constant.

The weighted sum of the four line indicators agrees with f away from the origin and has degree ≤n; a discrepancy at the origin would have degree 2n. This proves the XOR relation. Conversely it supplies every allowed patch. For a nonzero scalar patch, take one of its nonzero lines as the vertical slice; its XOR on that whole slice is one since only the origin is pinned to zero. The restricted polynomial, and thus the original one, has degree at least n.

Four arbitrary transverse F₂-subspaces need not be in a common field pencil; the affine ratio proof specifically uses the field-linear pencil.
