# One rank-four octavic order carries both height and marked Frobenius

The [signed quartic](https://github.com/eliottcassidy2000/absolute-shtuka/blob/31ba709745232ffb3e3a19d772f615ee369c0564/sources/octavic-signed-marked-quartic-good-reduction.md) and [height quartic](https://github.com/eliottcassidy2000/absolute-shtuka/blob/996c38ca4bbfe1b10a2eb45fb149eaeff370cb9a/sources/riemann-octavic-reciprocal-quotient-companion-and-newton-ledger.md) need not live in unrelated copies of the four slots. They are two multiplication operators on one explicit rank-four order over Z[β]. This gives a common marked frame for this octavic chart, not the global shtuka comparison.

Let R=Z[β], Q(z)=z⁴+(2β−2)z²+9−2β, and work first in R[1/2,z]/Q. Set s=(z²+1)/2. The image corresponding to the height coordinate on the marked slot z is
```
g=(1+z)^3/[2(1−z)]
  =[z³+(2β−5)z+2β−8]/2
  =zs+(β−3)z+β−4.
```
Indeed on the first pair W=(1−z²)/2 and X=(1+z)/(1−z), so WX²=g. Changing the sign of z gives WX⁻². On the other pair replace W by 2/W and X by Y, giving the remaining two sign-normalized height coordinates. The denominator does not discard any marked slot over R[1/2]: (1−z)(1+z)(z²+2β−1)=8 in this algebra. Substitution of the inverse or polynomial division gives the displayed cubic formula.

## A shared integral lattice

Put
```
O=R[s,z]/(s²−(2−β)s−β+3, z²−2s+1).
```
This ring is free with basis (1,z,s,zs): both adjoining relations are monic, and after inverting 2 it is the signed quartic algebra. It contains g, so multiplication by z and g are commuting integral matrices on the same basis. In fact O=R[z,g]. The easy containment follows from the formula for g; conversely 2s=z²+1 is already in R[z], and
`zg=−3s+(β−4)z+β−3`
shows that 3s lies in R[z,g]. Subtract to obtain s, with no division by 2 or 3.

The transition from (1,z,z²,z³) to (1,z,s,zs) has determinant 1/4. Thus adjoining precisely the height function enlarges the signed polynomial order by determinant factor 4 and changes its trace discriminant from 256(9−2β)(β²−8)² to **16(9−2β)(β²−8)²**. This is an integral-order discriminant, not a field discriminant or a maximality claim.

The operator g has the old height polynomial as its characteristic polynomial and the same local spectral radii. At each good odd place the signed z operator is still étale and reads the marked permutations on exactly the same slots. For example, at β=10 mod 7, reduce the formula to g=(z³+z+5)/2. On z²+1=0 its two signed eigenvalues collapse to the same height value 5/2, while the z operator still reads the irreducible quadratic and its swap. No branching or separate comparison basis is needed to align those two observations.
