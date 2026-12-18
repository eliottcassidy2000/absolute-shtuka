# One divided square and the trace classify the rank-one 3D Witt sector

Let K be perfect, R=W₂(K), and A a 3×3 matrix whose reduction N is nonzero of rank one with N²=0. Define C=(A²/p) mod p intrinsically using R/p≅pR, and let τ=(tr A)/p mod p. **The joint K-similarity class of (N,C), together with τ, determines the R-similarity class of A.** In particular over an algebraic closure of F_p, Frobenius-invariance of this data is sufficient for a W₂(F_p) model. This closes the entire rank-one nilpotent reduction sector around the [scalar-Smith blind example](https://github.com/eliottcassidy2000/math/blob/0e4fc340aeeb71a07a11eb96435c5d76c3f0271a/research/weil-witt-scalar-smith-blindness-and-divided-square.md), using a small intrinsic register rather than a full normal form as input. For the general length-two similarity classification see [Prasad–Singla–Spallone](https://arxiv.org/abs/1212.6157).

## Five first-order coordinates and their orbits

Fix N=E12. Conjugation by I+pX modifies the first-order lift by a commutator with N. The commutator directions eliminate entries (1,1), (1,2), (1,3), (3,2) and leave a unique quotient representative
```
A = N + p B,      B = [[0,0,0],[a,b,c],[d,0,e]]
```
where residue coefficients under p need no particular lift. A centralizing frame modulo p is g=[[u,v,w],[0,u,0],[0,z,t]] with ut≠0; its entries lift to a genuinely centralizing frame at length two. The conditions on B'g−gB after projection to the commutator quotient are exactly
```
a'=a;     c't=uc−aw;      d'u=za+td;
(b'−b)u=wd−c'z;          (e'−e)t=zc−d'w.
```
They are also sufficient, because the discarded directions are precisely the commutators and remain so after right multiplication by g⁻¹. They give the following representatives:
- For a≠0, choose w and z to set c'=d'=0. Then b'=b+cd/a and e'=τ−b'.
- For a=0 and cd≠0, normalize (c',d') to (1,cd); use z to make b'=0 and e'=τ.
- For a=0 with exactly one of c,d nonzero, normalize that entry to one and use z or w to make b'=0 and e'=τ. The two orientations are distinct.
- For a=0 and c=d=0, both b and e are fixed.

## Recovering the orbit without choosing a frame

In these coordinates
```
C = a(E11+E22)+bN+cE13+dE32,
C²−aC = (ab+cd) N.
```
Read a from C on im N, and denote the coefficient of N in the second equality by γ. For a≠0 the representative uses b'=γ/a. For a=0 and γ≠0 it uses cd=γ. In the remaining case a=γ=0, read the two flags im C ⊆ im N and ker N ⊆ ker C. The first is equivalent to d=0 and the second to c=0. If both hold, read the coefficient b from C=bN; that gives e=τ−b. All these are invariant under simultaneous conjugation. If Frobenius fixes the joint class and τ, it fixes exactly the scalars required by the representative and the representative has coefficients over W₂(F_p). Conversely descent makes all this data Frobenius invariant. Trace cannot simply be dropped: A=N+p e E33 has the same (N,C) for every e but different τ.

For |K|=q the representatives give q³+q²+q classes. An exhaustive quotient replay over F₄ gives 84 classes on the 1,024 first-order tuples; for each representative the displayed centralizer action fills exactly its invariant bucket. The sum rule behind the determinant variant is det(Ã)/p² mod p = cd−ae = γ−aτ for any W₃ lift Ã, since all first cofactors are divisible by p.

The two flags identify which way a single cross-arrow runs, even when the product of the arrows is zero. This is like keeping named carriers in the directed tournament register, rather than replacing a directed relation by the size of its image. The result is local, unpolarized, and length two; it is not a construction of a cross-prime comparison map.
