# A nonlinear Witt image formula beyond the full-rank derivative

The [deep Smith theorem](https://github.com/eliottcassidy2000/math/blob/2c20fd2c0a00e510717ab0a282310562f3af8954/research/frobenius-dependent-witt-gram-deep-Smith-image.md) assumes a full-row-rank derivative. Here is an exact arbitrary-depth image and distribution with zero derivative allowed. Work over R=W(k), uniformizer 2, residue size q. Split a fixed symplectic frame into orthogonal integral planes, and let A act by a scalar λ_i on plane i. Keep two named marks. Their two-by-two coordinate matrix on plane i is M_i. Let g_j=B(v_1,A^j v_2), 0<=j<=h. Then g_j=Σ_i λ_i^j det M_i.

For U_i the least valuation of an entry of M_i (infinity for the zero matrix), put e_i=n+min(n,U_i) and let p_i=(1,λ_i,...,λ_i^h)^t. On the full marked ball of depth n>=1 the exact joint image is
```
g(M)+Σ_i 2^e_i R p_i.
```
The formula also holds with coincident eigenvalues or rectangular Vandermonde matrices. In particular even if the entire derivative is zero, the image can have full fraction-field rank.

## The two scalar mechanisms

If U_i<n, take a minimum-valuation entry as pivot. For any fixed choices of the other perturbations, varying the opposite entry gives every determinant in a translate of 2^(n+U_i)R, with uniform Haar measure. All other changes lie in the same ideal, so the translate does not depend on those choices. Thus each such plane produces a uniform determinant correction in precisely that ideal.

If U_i>=n, the ball on this plane is 2^n Mat_2(R). The correction ideal is 2^(2n)R, obtained already with scaled matrices diag(1,a), but the pushforward is not uniform. For a uniform matrix X, condition on its first column. Its content valuation L, the minimum of its two entry valuations, has P(L>=r)=q^(-2r). Conditional on this column, det X is uniform in 2^L R by linearity in the second column. The exact Haar density of det X at a nonzero y with valuation v is therefore
```
Σ_(l=0)^v (1-q^(-2)) q^(-l) = (1+q^(-1))(1-q^(-v-1)).
```
The zero point has measure zero. This gives all finite residue counts by summing or integrating the density. Planes vary independently. Their joint corrections are carried by the Vandermonde map with columns p_i; independent attainable scalar ideals give exactly the displayed image. This also computes the joint law: take the product of the scalar laws and push forward, without assuming the columns are independent.

## Two planes, invisible linear data, visible nonlinear budgets

Take λ_1=0, λ_2=2^a with a>=1, h=1, and both base coordinate matrices zero on their planes. Then the derivative is zero, but the exact image is g_0∈2^(2n)R and g_1∈2^(2n+a)R, independently as sets. The determinant variables underlying those coordinates are g_1/2^(2n+a) and g_0/2^(2n) minus that variable. Their law is the product of the two displayed densities in those coordinates, not uniform on the image. Thus 2n is quadratic depth, while a is the cost of separating the two eigenvalue charts. Neither can be read from the zero derivative. This gives a rank-deficient local lift model, not an integral transport or global height result.
