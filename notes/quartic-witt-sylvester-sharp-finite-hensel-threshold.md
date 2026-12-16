# A nonsingular integral Sylvester map gives a sharp finite Witt lifting test

The [integral quartic normal form](https://github.com/eliottcassidy2000/absolute-shtuka/blob/11860282275ae05dcf5995fe798475af77466445/notes/quartic-frobenius-witt-lift-obstruction-and-arbitrarily-late-failure.md) gives an exact digit-by-digit graph obstruction. There is a finite stopping test even when its special-fiber Sylvester map is singular. The relevant quantity is the **largest integral Smith exponent**, not the determinant valuation or just the dimension of the special-fiber kernel.

## Sharp certificate

Use O=W(F_q) and the descended operator with blocks
```
S = [[A,U],[C,B]],    F(X)=C+BX-XA-XUX.
```
Coordinates center the approximate repair at the graph X=0. Its defect is C, and the derivative is L(X)=BX-XA. Assume L is invertible over the fraction field and has Smith exponents e_i, with e=max e_i and residue size q. If C is zero modulo p^N with N>=2e+1, then there is a unique exact repair in the graph ball X≡0 mod p^(e+1). It has X≡0 mod p^(N-e).

Indeed L^(-1) loses at most e digits. The fixed-point map X↦-L^(-1)(C-XUX) takes the ball p^(N-e) into itself and improves the precision of every difference by at least N-2e>=1. Completeness gives existence. On the larger ball p^(e+1) the same expression still improves the precision of differences, so two fixed points there cannot differ. Equivalently, if F(X)=0 in that ball then the quadratic term has strictly higher valuation than L(X), forcing X into p^(N-e).

## Exact size of the apparent finite fiber

Around a true repair X_*, the derivative L_* differs from L by coefficients divisible by p^(e+1), so L_*=L(I+E) with E divisible by p; its Smith exponents are unchanged. For a nonzero Y≡0 mod p^(e+1),
```
v(L_*(Y)) <= v(Y)+e < 2v(Y) <= v(YUY).
```
Here v is the minimum entry valuation. Thus F(X_*+Y) is zero mod p^M exactly when L_*(Y) is zero mod p^M. For every M>=2e+1 the local modular fiber has exactly q^(sum_i e_i) members, all equal to X_* modulo p^(M-e). Of those members only one extends indefinitely inside the ball. More precisely, precisely one member at level M lifts to level M+e (for e=0 it is already unique): at level M+e every member agrees with X_* modulo p^M. The other modular repairs are genuine finite solutions, not distinct exact repairs.

## The boundary is attained at every prime

For e>=1 use the line graph and choose u such that t²-t-u is irreducible over the residue field (in characteristic two take u with absolute trace 1; in odd characteristic take 1+4u nonsquare). Set
```
S = [[0,1],[p^(2e)u,p^e]].
```
The line X=0 is a repair modulo p^(2e), and its exact Sylvester exponent is e. An exact invariant line would supply an eigenvalue; dividing the characteristic equation by p^(2e) after rescaling gives the monic irreducible residual quadratic t²-t-u. It has no root even over the fraction field, since any root of that monic quadratic there would be integral. Thus 2e digits do not suffice. Independently, taking u=0 gives exact roots at 0 and p^e, so uniqueness cannot be extended to the larger ball p^e. Both matrices are admissible in the genuine quartic setting because their residual operator is nilpotent and cannot meet the excluded non-base quadratic. No cross-prime lifting assertion is made.
