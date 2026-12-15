# M42316: the exact named obstruction when a binomial pivot is not a unit

In the pinned original [M42316.w466492](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M42316.lean#L46-L68), the inductive step corrects the current constant coefficient c by dividing it by a nonzero field pivot a, then multiplies by the next power of Y. As in the [reading edition crosswalk](https://github.com/eliottcassidy2000/absolute-shtuka/blob/713e377981cb9a7e668679a21151cde708c1bee8/notes/sum-product-wedge-crt-frieze-and-binary-form-pivots.md), the dehomogenized operation is truncated series division. The released theorem is over a field; the following is an exact comparison over a nonreduced ring, not a change to that theorem.

Take R=Z/p^e and h(y)=p^a+y^d with a,d≥1. We ask for hQ≡F modulo y^G, with cap permitting deg Q<G (equivalently the homogenized source quotient has degree budget at least G−1 after dehomogenization). Write the named rail j of F as
```
F_j(Z)=Σ_(j+id<G) f_(j+id) Z^i,       Z=y^d, 0≤j<min(d,G),
L_j=1+floor((G−1−j)/d).
```
Then a quotient exists **if and only if**
```
F_j(−p^a) ≡ 0 mod p^min(e,a L_j)       for every named rail j.
```
There are exactly p^(Σ_j min(e,aL_j)) quotients of degree below G when feasible.

Proof: truncated multiplication by h preserves j and becomes multiplication by p^a+Z on R[Z]/(Z^L_j). Its cokernel is exactly R[Z]/(p^a+Z,Z^L_j) ≅ R/(p^(a L_j)), with the map given by evaluation at −p^a. Hence the displayed residues are the actual marked obstruction, not just the Smith exponents. The finite domain and codomain of the multiplication map have the same order, so the number of solutions equals the size of its cokernel. Over Z the same cokernel on each rail has a single nonunit Smith entry p^(aL_j); its L_j−1 remaining Smith entries are units. For example over Z/9 the pivot 3+y at width two accepts F=3+y and rejects F=3, despite the two targets having the same constant coefficient. Reduction modulo 3 alone cannot see the obstruction.

The distinction from the [MC3 first-visible ray boundary](https://github.com/eliottcassidy2000/math/blob/e807c047fe693deb72d8592799c8116a0203c89f/research/mc3_witt_prime_power_returns_boundary_ghost_descent.md) is useful: the nonreduced binomial pivot sees an alternating *sum of coefficients* along a rail at accumulated precision, whereas the cycle-return test sees one visible ghost at its immediate missing-edge precision. In particular these are not literally the same ghost. Also, if all finite truncation tests pass over Z for a fixed formal F∈Z[[y]], division does have a unique integral formal quotient here: the recursion at each rail gives the i-th quotient coefficient as (−1)^i F_{j,≤i}(−p^a)/p^(a(i+1)). Each successive divisibility condition is exactly its integrality. Thus the all-prime height obstruction does not follow merely from encountering these single-prime nonunit pivots.

The [local Smith-jet atlas](https://github.com/eliottcassidy2000/math/blob/51e59a59f03de72074bb5766fd6182361217b6c8/01-canon/theorems/THM-2960-local-smith-jet-fitting-barcode-and-negative-depth-chamber-atlas.md) gives the adjacent rank dictionary; this calculation names the coefficient combination and checks what the cokernel alone does not tell us. It supplies no polynomial bound for arbitrary nonunit pivots, shorter homogeneous quotients, or a global shtuka.
