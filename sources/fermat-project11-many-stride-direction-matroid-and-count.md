# Many two-copy Frobenius strides: dependent directions, exact normal form and count

[Shannon's independent-directions criterion](https://github.com/eliottcassidy2000/math/blob/1e69f4546360804d968f0df88b7dcbbad5e1e08a/research/project11_many_strides_independent_heavy_line_directions_20261215.md) · [Pair census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d0b26a9a404605126f7078977a4fc63e63eac745/sources/fermat-project11-two-stride-heavy-line-joint-census.md) · [Euler's wrong-field descent test](https://github.com/eliottcassidy2000/math/blob/45aa6e9c3e6059f851d896bd69c5c90bd76b71b1/research/project11-strided-frobenius-exact-hidden-field-descent.md).

Fix L=F_(p^e), m≥2 fixed fields E_i=F_(p^g_i), and coefficient rank r≥3. Ask for m pairwise distinct output directions from the respective two-copy strides, not necessarily independent. Write E_* = ∩_i E_i, E_-i=∩_(j≠i) E_j, with degrees g and g_-i. Let s be the rank of the span of the m output directions and k=r−s. A specified labelled list of m distinct projective covectors spanning rank s can be realized exactly when k≥0, k≤g, and g_-i>g for every i. The list is specified on the rank-s quotient by the common kernel; nothing is prescribed about nonchosen strides.

## Simultaneous coordinate splitting

For the base-linear Frobenius F on L, E_i=ker(F^g_i−1). In the primary decomposition for the operator F, every such kernel restricts to a term in the kernel filtration of a power of one irreducible factor; other factors act invertibly. Choose a basis adapted to each filtration. All E_i are then spanned by subsets of that same basis, even if p divides e. This is a statement about *additive* charts, independent of the number of multiplicative phases.

The heavy scalar lines L_i intersect pairwise nontrivially since their hyperplanes in the witness intersect in dimension at least r−2. As in Shannon's proof, they are nonzero cosets of subgroups of the cyclic L*, so generalized CRT gives a shared nonzero scalar beta. After division by beta their scalar lines are the E_i. Distinct output directions mean distinct hyperplanes. Any two hyperplanes span the witness V, so V lies in every E_i+E_j. With simultaneous coordinate splitting, a basis vector surviving all these sums is absent from at most one of the E_i. Consequently the entire allowed ambient space is
```
A = ∩_(i<j) (E_i+E_j) = E_* + Σ_i E_-i.
```
In A/E_* the private blocks B_i=E_-i/E_* form a direct sum. The i-th projection of the normalized V must have one-dimensional image in B_i, and the kernel of that projection is exactly its i-th heavy hyperplane. Conversely these projection conditions and distinct kernels suffice; each heavy-line test applies. This proves the existence statement by choosing any required covector list in a rank-s subspace of the product of the chosen private lines, adjoining a k-space in E_*, and lifting.

## Exact count

Put P(j)=(p^j−1)/(p−1). Let N_p(m,s) be the number of rank-s subspaces of F_p^m whose m coordinate projections restrict to nonzero pairwise nonproportional maps. The factor counting all choices of V is exactly
```
 (p^e−1)/(p^g−1) · [g,k]_p · p^(s(g−k)) · N_p(m,s)
        · Π_i P(g_-i−g).
```
Infeasible parameters give zero. Choose the shared scalar E_*-line (uniquely recoverable from the V-determined heavy lines, even when k=0), then the k-space there, a projective line in each private block, and the rank-s image in their sum. For a fixed image the possible lifts are the graphs, modulo the k-space, of linear maps into E_*/(V∩E_*), giving p^(s(g−k)). N_p is the number of ordered spanning lists of m distinct projective points in F_p^s times (p−1)^m/|GL_s(F_p)|: choose nonzero row representatives, then quotient the full-rank generator matrices by change of column basis. Restrict that count to lists with a prescribed marked dependency pattern if desired. The independent case has N_p(m,m)=1.

## A dependent triple that genuinely descends

Take p=2, e=30 and fixed degrees 6,10,15. The common block has dimension one and the private blocks have dimensions 4,2,1. Choose a nonzero field element x on the first private block, y on the second and z on the third. At rank three, V=span(1,x+z,y+z) gives the dependent directions (a,b,a+b); V=span(x,y,z) gives independent directions. No loss of coefficient rank is being simulated by dropping a slot. Per scalar F_2-line (that is, per fixed beta there), exhaustive RREF enumeration of the 97,155 rank-three subspaces of the eight-dimensional additive box yields 45 dependent and 360 independent witnesses. The 200,787 rank-four subspaces give 45 independent and no dependent witnesses. The enumeration only verifies the coordinate-box arithmetic; the operator-filtration and CRT arguments transfer it to the finite field.

This describes which marked model directions can coexist, not which a Lean-selected witness supplies, and not a common arithmetic pivot across primes. The same structural distinction appears in centered Gilbreath screens: compatibility of two local windows is weaker than one globally specified observable across all windows, but there the carrier is a capped integer progression, not a Frobenius field.
