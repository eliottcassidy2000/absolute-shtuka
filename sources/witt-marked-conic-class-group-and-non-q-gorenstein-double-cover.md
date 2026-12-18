# The conic tag cover is not Q-Gorenstein at its vertex

The [odd/even mark presentations](https://github.com/eliottcassidy2000/math/blob/0c5c774704294bd42500464bb9b1e54e8b104fc4/research/ramanujan-witt-odd-conic-nine-minimal-relations-and-singular-locus.md) distinguish singular line from singular plane over the cone origin. There is a second, different parity question: keep any fixed r≥3 distinct rational conic marks, and compare the full equal-tag algebra R to the even-*tag* subalgebra B. Work over a field of characteristic different from two. Both class groups are free of rank r, and pullback along the degree-two tag cover identifies their marked bases. But B is Gorenstein and R is not even Q-Gorenstein at the homogeneous vertex.

## Class groups

Use S=k[X,Y,Z], conic equation Q, and tag variable T. Over Q≠0 both rings are polynomial rings over S[1/Q], in T and H=T² respectively. Over the nonzero conic away from marks the local rings are polynomial as well (the order conditions come only from the marked cone lines).

Near the generic point of a marked line choose a coordinate u tangent to the conic and vanishing on the mark, q=Q normal to it, and a coordinate ℓ along the mark. These are smooth local coordinates up to an étale change. For example, on X≠0 on the split conic XZ−Y²=0, take ℓ=X and u=Y−aX. The two local algebras are
```
R:  q,u,U=qT,A=uT,V=qT²;
B:  q,u,V=qH,C=u²H, with qC=u²V.
```
This follows directly by factoring a monomial with weighted order i+2j≥tag into uT,qT,qT² and untagged factors. Each ring has one exceptional divisor E_i over a mark and one strict conic divisor D overall. For R with V invertible, q=U²/V and u=UA/V, so the general exceptional divisor is U=0. For B with C,V invertible, q=u²V/C, and the divisor is u=0. The equations on q=0 include no other components near a nonzero base point: in R they give U=0 and uV=uA=0; in B they give u²V=0. The fiber over the cone origin has dimension two in both rings, so supplies no divisor in the fourfold. For B this also follows immediately from its global hypersurface equation below; for R use the cited presentations.

The only relation from removing Q is div(Q)=D+2∑ E_i: the strict multiplicity is one, the marked multiplicities two, and the units after inverting Q are exactly k* times powers of Q. Thus Cl(R)=Cl(B)=Z^r with the marked divisors as basis. Along each marked divisor both normalized valuations give order two to q and one to u, so the degree-two map has ramification index one there and identifies the indicated class groups.

## Canonical and branch classes

In R use the rational top form dℓ∧du∧dq∧dT, which agrees with dX∧dY∧dZ∧dT up to a local unit at each mark. In the V-invertible chart of the marked divisor,
```
u=UA/V, q=U²/V, T=V/U.
```
The logarithmic exponent matrix has determinant ±1, and the ordinary Jacobian has factor U/V² up to sign. Hence the canonical divisor has coefficient one at E_i. It has coefficient zero at D (use the unmarked generic conic chart) and elsewhere (invert Q). Thus [K_R]=∑[E_i], nonzero and nontorsion. The graded divisorial module of a multiple of this divisor would have a single homogeneous generator if it were invertible at the homogeneous vertex: reduce modulo the homogeneous maximal ideal and use graded Nakayama. Such a generator would make its global class zero, a contradiction. This proves the local non-Q-Gorenstein assertion.

By contrast, [the even-tag identification](https://github.com/eliottcassidy2000/math/blob/97cfddfcd27d8eddcbb2bd8bbb78297587a140fd/research/marked-conic-weighted-versus-ordinary-powers-exact-defect.md) gives B as the Rees algebra of (Q,F), where F restricts to the square of the product of mark factors. It is the hypersurface Q C−F V=0 over S, hence Gorenstein. The cover branches in codimension one only at the zero section: away from Q it is T↦T²; at D and at each E_i the ramification index is one. In B, div(H)=zero section−2∑E_i. Accordingly the branch divisor is twice the sum of marked classes, and half its pullback gives exactly the canonical class of R.

This is the generated finite conic model and does not assert any class-group or duality statement for the original full Witt carrier.
