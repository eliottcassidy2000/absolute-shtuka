# A compatible infinite Witt obstruction invisible to every scalar Smith test

The [top-digit construction](https://github.com/eliottcassidy2000/math/blob/581361675887485fbbf1b5c73ce63533b0ec6fe1/research/witt-top-digit-scalar-smith-blindness-every-depth.md) gives finite blind pairs whose difference disappears when one digit is dropped. There is also a **single integral pair**, compatible at every depth. In dimension six all scalar-polynomial Smith forms and characteristic polynomials agree at every precision, but the two frames already disagree modulo 2^5. The mechanism is dual lattices with an eigenline mark.

Let O=W(F_4), σ its coefficient Frobenius, and ω∈F_4 a primitive cube root. Over F_4 put
```
U = [1  1   1
     1  ω   ω²
     1  ω²  ω]
S = {(x,Ux): x∈F_4^3} ⊂ F_4^6 .
```
The opposite powers sum to zero, so U^T U^σ=I; in characteristic two this gives S^σ=S^⊥ for the ordinary dot product. Let L be the inverse image of S in O^6. Then `L^σ=2 L^∨`, where the dual is against the ordinary dot product on the fraction space. Indeed 2L^∨ lies in O^6 and exactly its reductions kill S. Let D be diagonal with entries 0,2,4,6,8,10. It preserves L since its image on O^6 is contained in 2O^6.

For a completely explicit matrix use any Teichmüller lift Ũ and the basis
```
B = [ I   0
      Ũ  2I ].
```
Set A=B^(-1)DB; its diagonal blocks are diag(0,2,4), diag(6,8,10), its upper right is 0, and its lower left is diag(3,4,5) Ũ − Ũ diag(0,1,2). The twist A^σ is the operator on L^σ in basis B^σ.

## Why every scalar Smith test agrees

D is self-adjoint for the dot product. On the dual basis, its matrix is A^T; multiplying the entire dual lattice by 2 changes no matrix entries in the corresponding scaled basis. Thus A^σ is integrally similar to A^T, not just indistinguishable in a finite census. For *every* scalar polynomial f, including coefficients outside the fixed field, f(A^σ) is integrally similar to f(A)^T, so its Smith form is the same. The same identity proves the assertion after any finite reduction.

## Why no common frame exists, and a finite visibility bound

Any fraction-field change of frame commuting with D is diagonal, because the eigenvalues are distinct. Since each coordinate projection of L and L^σ is all of O, a diagonal isomorphism L→L^σ would have diagonal units. Reducing it would give diagonal matrices P,Q with `U^σ=Q U P^(-1)`. The first row and first column, all one, force all the scaling factors to coincide, which would give U^σ=U. This is false. Equivalently the named 2×2 eigenline cross ratio on rows 1,2 and columns 1,2 is ω and becomes ω².

In fact the obstruction already holds modulo 32, even after unramified extension. If g were an invertible intertwiner modulo 2^m, lift it integrally and let T=B^σ g B^(-1). This takes L onto L^σ and `[D,T]` has entries in 2^(m−1)O, since B^(-1) has denominators at most 2. Every nonzero difference of two diagonal entries of D has valuation at most three. Hence for m≥5 every off-diagonal entry of T is divisible by 2. The full coordinate projections of L now force the diagonal entries to be integral as well: apply T to a vector whose given coordinate is a unit. Its determinant is a unit since B and B^σ have equal determinant valuations. Thus its reduction is diagonal with nonzero diagonal entries, contradicting the same cross ratio. These are compatible local Witt lifts at one prime, not a global gluing obstruction for the source.
