# At 2 the shared octavic order is one bit short of maximal

For every **nonzero even integer beta**, put b=v_2(beta). The [signed generator](https://github.com/eliottcassidy2000/absolute-shtuka/blob/31ba709745232ffb3e3a19d772f615ee369c0564/sources/octavic-signed-marked-quartic-good-reduction.md) z generates a totally ramified quartic (K/\mathbb Q_2). The [joint integral order](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0968ef3ce0839dda9548ea847d223c5ca333ce70/sources/octavic-one-marked-quartic-order-two-operators.md) keeping both z and R(z) has index **2** in the maximal order. The height order by itself has cokernel
```
   O_K / Z_2[R(z)]  ≅  (Z/2^(b+1))².
```
Thus its two missing lengths are equal at 2, unlike the [odd-prime Smith slots beta and beta(beta−3)](riemann-octavic-marked-companion-smith-defect.md). These are lattices of the specific finite chart, not a universal Frobenius comparison across primes.

## An integral basis read directly from one Newton slope

Put t=z+1. Then Q_beta(t−1)=t⁴−4t³+(2 beta+4)t²−4 beta t+8. Because beta is even, the coefficients at degrees 1,2,3 have valuations at least 3,2,2, strictly above the segment from (0,3) to (4,0). Thus all roots t have v_2(t)=3/4. The ramification degree of Q_2(t) is divisible by four, so the degree-four polynomial is irreducible and K is totally ramified.

Use the basis
```
   1, e_1=t, e_2=t²/2, e_3=t³/4.
```
Its valuations are 0,3/4,1/2,1/4, distinct modulo integers. In any Q_2-linear combination the minimum valuation is unique, so the combination is integral exactly when each coefficient lies in Z_2. This is a direct proof of maximality. In particular e_3 is a uniformizer. The signed order A=Z_2[z] spans 1,e_1,2e_2,4e_3, so O_K/A ≅ Z/2 + Z/4. Dividing the signed discriminant by 2^6 recovers field discriminant exponents 8 when beta≡0 mod 4 and 6 when beta≡2 mod 4, in agreement with [the marked quartic index calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d215778873e6611765403240edc2607291e67df3/sources/octavic-signed-companion-exact-quartic-index-20261216.md).

## Compare both monogenic orders and their common envelope

Let s=(z²+1)/2, and x=R(z)−beta+4=(z³+(2 beta−5)z)/2. Then
```
   s=1−e_1+e_2,
   zs=−1+2e_1−3e_2+2e_3,
   x=2e_3−3e_2+(beta−1)e_1−(beta−2).
```
The joint order M=Z_2[z,R(z)] therefore spans 1,e_1,e_2,2e_3, and O_K/M≅Z/2. For a direct check, x=zs+(beta−3)z, so zs is in the generated order; multiplying by z gives s because z²s is congruent to s modulo the signed order (z⁴ relation). Conversely s² and z²s lie in the claimed module, making it a ring.

Now write D=2 beta−9 and S=2 beta−8. As in the generator-change identities,
```
   x²=(beta/2) z² + D S/4,
   x³=(D S/4−3 beta/2) x + 2 beta(beta−3) z .
```
All displayed scalar coefficients are integral. Consequently the height order B=Z_2[x] is spanned by
```
   1, x, (beta/2)z², 2 beta(beta−3)z.
```
After clearing scalar coordinates its matrix in (e_1,e_2,e_3) is
```
    [ beta−1    −beta    2 beta(beta−3) ]
    [    −3      beta           0     ]
    [     2       0            0     ] .
```
There is a unit entry. Every two-by-two minor has valuation at least b+1: the only potentially delicate one is beta(beta−4), divisible by 2 beta; the minor ±2 beta attains b+1. The determinant has valuation 2b+2. This gives exponents 0,b+1,b+1 relative to O_K. Using the joint-order coordinate 2e_3 in place of e_3 divides the last row by two; the same calculation gives exponents 0,b,b+1 relative to M.

Equivalently, neither monogenic order contains the other. In the basis (1,z,z²,2x) of A, the order B is represented diagonally with relative exponents 0,b+1,b−1,−1 (up to reordering), by the displayed B generators. Thus B/(A∩B)≅Z/2, while A/(A∩B)≅Z/2^(b−1) + Z/2^(b+1). Their sum as an additive lattice is not a ring: zx=(−3z²+D)/2 requires an additional even-coordinate half-unit, provided by M. At beta=0 the height span has rank two; the maximal signed basis and the index-two joint order still apply, but the finite cokernel formulas for B are not asserted.
