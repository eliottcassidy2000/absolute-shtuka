# Project 11: the simultaneous overlap keeps an extra torsion ledger

**Source edge.** Original [M93783.lean, w504471](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M93783.lean#L32-L51) compares a support-restricted image to the annihilator of the complementary weight condition, for an arbitrary predicate S. The forward inclusion uses the monomial expansion span `w024724`; the reverse uses `hT I` to select a witness supported at the required weight, then `hε` to recover its coefficient. The consumer [w247468, lines 60–67 and 88–100](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M93783.lean#L60-L100) places this image rule beside target transport for one multiplier; that transport uses the [dual comap identity w475245](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M30009.lean#L85-L95). Neither line asserts simultaneous liftability of distinct integral selector images. The [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/b94ced414a1893f51b2353db4d3609de3b637ff7) remained unchanged on this pass.

Here is an exact test of the extra condition such a finite-precision extension would need. It applies to lattices in a common ambient finite free module over a DVR, not to the source's field theorem as written, and supplies no global descent claim.

## Exact overlap defect, including nonsaturated legs

Let O have uniformizer π, let V be finite free, and let A_i be the integral images of the named selectors inside V. Write I=∩ A_i, and let bar denote *image* in V/π^k V, not tensor product. Use the difference matrix
```
D : ⊕ A_i → V^(r−1),     (a_i) ↦ (a_i−a_1)_(i>1).
```
For any submodule A of V put E_k(A)=(A∩π^k V)/π^k A = (V/A)[π^k] canonically via multiplication by π^k. Define U_k=(∩ bar(A_i))/bar(I), the modular overlap that has no simultaneously integral lift. Then
```
0 → E_k(I) → ⊕ E_k(A_i) → (coker D)[π^k] → U_k → 0.
```
In particular the defect length is the Smith-torsion length from D minus the sum of the single-leg lengths plus the length for I. **If each A_i is saturated**, I is saturated too, and U_k=(coker D)[π^k] as modules. These lengths may remain nonzero at every finite k even though the common rational intersection is understood.

To prove it, use the auxiliary kernel K=ker D_k on the tensor reductions of ⊕ A_i. It maps onto ∩bar(A_i) by their common residue, with kernel ⊕E_k(A_i). Its quotient by the reduction of ker D=ΔI is (coker D)[π^k], by the connecting map taking any lift a to D(a)/π^k modulo im D. The reduction of ΔI injects into K since a kernel with torsion-free target is saturated in its domain, and its intersection with ⊕ E_k(A_i) is exactly E_k(I). Taking quotients proves the sequence. This also shows why a common integral automorphism (e.g. an actual integral translation with integral inverse) transports the exact obstruction, whereas separate field comparisons do not certify that one.

Even for two legs the subtractions matter: when A₁=A₂=π^a O inside O, the raw D has a false kernel of length min(k,a), but the two reductions already have exactly their true intersection. This false record comes entirely from representing an image by its tensor reduction.

## Arbitrarily late failure of pairwise and all proper checks

For n≥3 in V=O^n, take the saturated hyperplanes whose normals are
```
e₁*,…,e_(n−1)*,     e₁*+⋯+e_(n−1)*+π^a e_n*,  a≥1.
```
Every proper subfamily is primitive: if the last form is included, some ordinary e_j* is omitted and becomes the unit pivot for that last form. Every proper overlap thus commutes with reduction at all k. The complete intersection is zero, yet its modular overlap is the last-coordinate subgroup killed by π^a, isomorphic to O/π^min(k,a). No depth bound on proper-subfamily checks limits this full-group false overlap. Reading all finite tests at k+a and reducing to k removes the false class; for exact continuation a smaller universal lookahead fails at every k≥1 by the same single coordinate.

Direct replay checked 180 combinations of local modulus, precision, and selected subsets for the two- and three-form versions, including every proper (nonempty) subset. The test is an obstruction for hypothetical simultaneous integral selector gluing; it does not identify a published absolute shtuka or contradict the exact Lean field statement.
