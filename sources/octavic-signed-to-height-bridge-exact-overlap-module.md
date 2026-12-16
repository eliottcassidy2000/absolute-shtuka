# Exact integral overlap between the signed and height octavic companions

The [signed quartic companion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/31ba709745232ffb3e3a19d772f615ee369c0564/sources/octavic-signed-marked-quartic-good-reduction.md) keeps the Frobenius slots missed by the [height companion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/996c38ca4bbfe1b10a2eb45fb149eaeff370cb9a/sources/riemann-octavic-reciprocal-quotient-companion-and-newton-ledger.md). They are not independent objects: away from 2 an explicit integral map relates them, and its complete loss is a two-generator torsion module. This constructs a finite comparison, not the global absolute shtuka.

Work over R=Z[1/2,β]. Put
```
Q(Z) = Z^4+(2β−2)Z²+9−2β,
A = R[Z]/(Q),        H = Z³+(2β−5)Z.
```
In the signed slot labeled Z, W=(1−Z²)/2, X=(1+Z)/(1−Z). The sign-normalized height coordinate T=WX² is
```
T=(1+Z)³/[2(1−Z)] = β−4+H/2   in A.
```
The denominator is harmless: Q(1)=8 and (Q(Z)−8)/(Z−1)=Z³+Z²+(2β−1)Z+(2β−1), the numerator of 8/(1−Z) in A. Substitution gives the stated formula. The other signed pair encodes 2/W and gives its own matching height coordinate by the same map. Thus the monogenic height order is B=R[T]=R[H] inside A. Its degree-four relation is the height companion relation on the generic fiber, hence over R by polynomial identity.

## Diagonalize the overlap without factoring either companion
Reduction by Q gives the exact two relations
```
H²=(2β−8)(2β−9)+2β Z²,
Z²H=−3H+8(β−3)Z.
```
To check the first, set a=Z², so a²=(2−2β)a+(2β−9), and expand a(a+2β−5)². The second is reduction of Z⁵ by the same equation. The vectors (1,H,Z²,Z) are an R-basis of A because the coefficient of Z³ in H is one. Replace H² by H² minus its constant, and replace H³ by H³−[(2β−8)(2β−9)−6β]H. These are invertible triangular column operations on the power basis of B and give, in the displayed A basis,
```
1,       H,       2β Z²,       16β(β−3) Z.
```
Since 2 is inverted, the exact overlap is
```
A/B = R/(β) ⊕ R/(β(β−3)).
```
This is an actual module isomorphism, not just its determinant. Over an odd local DVR with β and β−3 nonzero, the two finite elementary divisors have lengths v(β) and v(β)+v(β−3). This includes residue characteristic 3, where the two collision equations may coincide. A nonzero length says which coefficient needs more precision: the even mark Z² and the odd mark Z have distinct losses. If β=0 in the residue field the height read has rank two, and if β=3≠0 it has rank three. These are dimensions of the image of the specialized overlap map; the signed ring remains rank four as a module even at bad primes.

At β=10 modulo 7 the loss is one odd direction, matching the reported lost reciprocal swap. Away from β(β−3) the two orders are identical after localizing, so the height companion can be inverted on its own four slots there. At a collision the signed companion supplies the marked extension. This explicitly describes what glues and what is forgotten, without treating the discriminant of the scalar height companion as a ramification detector.
