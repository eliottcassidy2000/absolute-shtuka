# Exact clearing for individual Roth slope reads, not just the conductor

The [local Smith profile](https://github.com/eliottcassidy2000/math/blob/fa8c6f38ebae1fa998264a2f5d9cd42cf5e3692a/research/absolute_shtuka_roth_first_carry_rational_centers_local_smith_20261215.md) and [exact conductor](https://github.com/eliottcassidy2000/math/blob/e690b50f874438728e30f333f849cef455676dc7/research/roth-first-witt-carry-exact-conductor.md) recover the losses of the whole first-carry lattice. A named slope read need not be one of its Smith basis vectors. Here is a finite test of its individual loss.

At a marked rational slope use u=t−a and s=u^p as in those notes, with k the characteristic-p coefficient field. Remove from the carry the terms with u-exponent divisible by p, which lie in A=k[[s]]. Write the remainder G=c u^e(1+higher terms), c∈k^×, p∤e. There is a unique v=u+O(u²) with G=c v^e: take the unique e-th root of the unit factor with constant coefficient one, recursively (its next coefficient always has unit multiplier e). Since v^p is a unit-times-s uniformizer in A, k[[v^p]]=A. Thus the actual completed order is
```
C=A[G]=k[[v^p,v^e]] inside B=k[[v]].
```
This change of transverse coordinate is integral and makes the semigroup visible. It does not replace the marked input t by v.

For a named series Q(u), expand Q(u(v))=Σ b_j v^j. For j let i_j denote the unique 0≤i_j<p with e i_j≡j mod p. Then its exact least clearing power of the original s is
```
max(0, max_(j with b_j≠0) (e i_j−j)/p).
```
Only finitely many j matter: only gaps of the numerical semigroup <p,e> can yield a positive cost. Indeed the normalized presentation has one lane v^(e i) times k[[v^p]] per residue ei mod p. Multiplication by s^n differs from multiplication by v^(pn) by an A-unit, which cannot affect membership in C. This proves the test. It also recovers the whole conductor by maximizing over all j, but additionally says exactly what one evaluation functional must retain.

## A single ordinary mark can cost more than its leading exponent

At p=5,e=3, take G=u³ versus G=(u+u²)³, both with the same Smith lengths (0,0,1,1,2). In the first chart the named read u requires one power of s. In the second, v=u+u² and u(v)=v−v²+…; the v² term has clearing cost two, while no term costs more than two. Same leading exponent, different exact marked loss.

At e=2 and p≥5 odd, the gaps of <2,p> are precisely the positive odd exponents below p. Hence the price is either zero or one. If the coefficient of u³ in G is nonzero, the coefficient of v² in u(v) is nonzero. For j odd with 1≤j≤p−2, the leading exponent j itself is a gap. For j even with 2≤j≤p−3, the coefficient of v^(j+1) is j times the nonzero v² coefficient, and j+1 is a gap. Thus **every** original positive monomial u^j through p−2 costs one, even though several *linear combinations* of these original reads already lie in C. The constant and all powers j≥p−1 are free.

For the actual carry formula H′=f′((t f′)^(p−1)−f^(p−1)) at p=5 and f=t⁴+1, the (u,u²) coefficients of H′ at the four nonzero centers a=1,2,3,4 are respectively (2,2),(3,4),(3,1),(2,3). Thus e=2 and the coefficient of u³ is nonzero at each. The exact costs in the *original* basis (1,u,u²,u³,u⁴) are (0,1,1,1,0), although only two Smith entries of the whole inclusion are nonzero. This is a marked calculation on the specified example, not an assertion that the original Roth certificate reads all five monomials or that multiplying them by a clearing power preserves terminal nonvanishing.

[Original first-higher graph](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M75506.lean#L30-L36) gives the carry after subtracting two named derivative terms. The [fiber-affine Newton criterion](https://github.com/eliottcassidy2000/math/blob/bffa35cedf6642089dc587391198da4392948a47/research/witt_fiber_affine_returns_exact_mixed_newton_code_criterion_20261215.md) also warns that moving coordinates must carry the marked test. Here the next source step is to extract the particular terminal Q and apply the gap test to it, rather than charge the whole conductor or treat v as if it were the original slope.
