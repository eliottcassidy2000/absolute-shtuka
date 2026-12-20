# Mixed two-block extension orbits at arbitrary long exponents

The [nine-orbit table at equal exponent two](https://github.com/eliottcassidy2000/absolute-shtuka/blob/69c23c1fa3b95134366b7242c8f5049ac2a35ef1/research/hardy-witt-nine-mixed-boundary-extension-orbits.md) extends to H=C_(p^k)⊕C_p, Q=C_(p^l)⊕C_p, with k,l≥2. Put t=min(k,l). There are **5t−1 orbits if k=l**, and **5t orbits otherwise**. Here an orbit allows independent boundary automorphisms, not forgetting the subgroup.

Using named lifts of the two cyclic quotient generators, store (A,C,B,D) as before, with A read modulo p^t and C,B,D modulo p. Put u=p−1 and Φ_v=p^(t−v−1)u for 0≤v<t. The table below gives representatives and the reciprocal joint pass fraction, conditional on independent uniform marginal passes, via the [intersection of the separate orbit images](https://github.com/eliottcassidy2000/absolute-shtuka/blob/804117b33f7376083f8eb158aac0b62f796855d2/research/erdos-witt-heterogeneous-joint-lift-common-quotient.md).
```
representative                      denominator
(1,0,0,D), D=0 or 1                 Φ_0 u^D
(p^v,0,0,D), 1≤v<t                  Φ_v u^D
(0,0,0,D)                           u^D
(p^v,C,B,0), 1≤v<t, B+C>0           Φ_v  if exactly one is nonzero
                                    p Φ_v if both are nonzero
(0,C,B,0), exactly one nonzero      u
(0,1,1,0)                           p²u² if k=l; p u² otherwise
```
In the fourth row B,C are binary representatives. **Skip v=t−1** there if either k=t and C=1, or l=t and B=1. All other displayed representatives are distinct. Every passing pair has p^(t+3) actual ambient lifts by the [joint lift test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d0cc0f244cfc3e110ae7ecc8b47eca24c767943f/research/weil-witt-joint-subgroup-quotient-lift-obstruction.md).

## Reduction and intersection

With boundary parameters a,d units and b,c short coefficients, the left action is
```
(A,C,B,D) ↦ (aA+p^(k−1)bC, cA+dC, aB, cB+dD).
```
With x,w units the right action is
```
(A,C,B,D) ↦ (xA+p^(l−1)zB, xC, yA+wB, yC+wD).
```
In these formulas only the first coordinate uses modulus p^t. If A is a unit, the two shears clear C and B, after which A normalizes to 1 and D to 0 or 1. For nonunit A, the zero pattern of B,C is invariant. If at least one is nonzero the appropriate shear clears D. Only the listed active shears can change the top digit of A, and can clear A of valuation exactly t−1; if the valuation is lower, unit scaling already sweeps its top digit. Scaling B,C to 1 and A to its valuation representative is possible because on the two sides the first and second units give independent controls. If B=C=0, A and D are independently normalized. These cases separate by the stated invariants. There are 2+2t classes with B=C=0 including units, and 3t minus the number of nonzero B,C patterns with an active shear; this number is 3 at equality and 2 otherwise.

For the intersection counts, a unit A forces the common outputs of B,C to remain zero; the units of A and the nonzero D mark scale independently. With nonunit nonzero A and a lone B or C, the side with no shift of A ties that short coordinate's scale to the leading unit of A, leaving Φ_v choices. With both B,C nonzero and A nonzero, its leading unit fixes both short scales, while D is free. If the representative instead has A=0 and both short coordinates nonzero, both short scales and D are free; a common high digit for A is free only when both shears are active. If only one short coordinate is nonzero at A=0, the common output necessarily keeps A=D=0, giving u choices.

For t≥3 two rows with the same ambient group still give distinct fractions for odd p. Compare (p,0,0,1) with (p,0,1,0). In the diagonal case the long relation gives Smith exponents k+l−1 and 1, alongside the order-p² short extension. In the other case eliminate h₁ using p x₂=h₁, and the long relation becomes p^l x₁=p² x₂ between two cyclic generators with the second annihilated by p^(k+1). Its two exponents are k+l−1,2, with the independent h₂ supplying exponent 1. Thus both ambient groups have exponents k+l−1,2,1, while the denominators differ by a factor p−1.

Exact orbit closure and separate-intersection enumeration checked all classes for p=2,3 at (k,l)=(2,2),(3,2),(2,3),(3,3),(4,3),(3,4),(4,4), and for p=5 at (2,2). For example t=3 gives 14 orbits at (3,3) and 15 at (4,3), although the ambient class space has the same cardinality p^6. This is a finite local calculation, not compatibility with returns or a cross-prime construction.
