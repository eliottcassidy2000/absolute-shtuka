# Exact one-bit obstruction for dependent polarized Witt jets

Extend [the primitive jet lift](https://github.com/eliottcassidy2000/math/blob/3d50f296057debfb80150d4c280b11c9f6525bb3/research/frobenius-polarized-witt-lift-exact-alternation-boundary.md) without assuming Krylov independence. This test keeps A and the symplectic frame fixed, and changes only the marks. It is exact for one Witt step, not a simultaneous height bound.

Let R=W(k) for a finite field k of characteristic two, B unimodular alternating, A B-self-adjoint over R, and V an m-by-l matrix of named marks already specified mod 2^n, n>=1. Prescribe alternating lifts of G_j=V^t B A^j V for 0<=j<=h. Compute an arbitrary lift V0 mod 2^(n+1) and let E_j be the target minus its Gram array, divided by 2^n and read over k. Write U_j = (A^j V) mod 2.

Define the obstruction space
```
C = { (C_0,...,C_h) : each C_j is alternating l-by-l over k,
                      sum_j U_j C_j = 0 }.
```
The prescribed lift exists iff, for every tuple in C,
```
sum_j sum_(a<b) (C_j)_(a,b) (E_j)_(a,b) = 0.
```
If it exists, the number of marked lifts is exactly |k|^(m l − (h+1)binom(l,2) + dim C). Among arbitrary alternating Gram lifts of the fixed arrays at level n, the fraction attainable is |k|^(-dim C).

## Proof

Changing V0 by 2^n D adds to E_j the alternating part of U_j^t B D, over k; the quadratic correction vanishes mod 2^(n+1). Pairing this alternating part with C_j in upper-diagonal coordinates equals the contraction of D against U_j C_j via B. This remains true in characteristic two: both off-diagonal entries of C_j contribute once and the diagonal is zero. Nondegeneracy of B identifies the transpose kernel of the joint correction map with C. The solvability test and counts follow from linear algebra. Changing the provisional lift V0 alters E by an image vector and does not change any obstruction value.

Only the named Krylov relations are needed to find C: for each column b the coefficient column obtained by stacking (C_j)_(.,b) must lie in ker[U_0|...|U_h]. But those relation columns cannot be chosen independently; the alternating condition couples names a and b. In particular one extra Krylov relation need not cause even one Gram obstruction.

## Two marks, two contrasts

For l=2 each C_j is a scalar times the invertible alternating 2-by-2 matrix. Thus C is exactly the space of scalar relations sum_j c_j U_j=0 between the entire two-column matrices, not the space of ordinary relations among their individual columns.

Take the standard symplectic basis e_1,e_2,f_1,f_2. With marks (e_1,e_2) and A=diag(0,1,0,1), the length-two Krylov list is dependent, but U_0 and U_1 are linearly independent as matrices. Every specified pair of alternating Gram lifts is attainable. In contrast, if A acts by the same residue scalar lambda on both marks then U_1=lambda U_0, and the two scalar Gram corrections obey E_1=lambda E_0. Half the proposed lifts fail over F_2. This is a marked-pair constraint, not a demand that the full Krylov list be primitive.

The hidden comparison is precisely a weighted signed combination of named pair entries. This is the Witt analogue of a tournament seam: separate read depths can have dependencies, but only dependencies compatible with the pair gluing obstruct the lift.
