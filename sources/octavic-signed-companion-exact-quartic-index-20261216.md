# Exact quartic field discriminant and index of the signed octavic companion

The [signed companion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/31ba709745232ffb3e3a19d772f615ee369c0564/sources/octavic-signed-marked-quartic-good-reduction.md) removes the height companion's extra collision factors. Here is its remaining **order-versus-field** discriminant, for every even integer return address β. Put Δ=β²−8 and δ=9−2β. Choose W with W+2/W=β and u²=1−4/W, v²=1−2W. Then
```
Q(Z)=Z^4+(2β−2)Z²+δ,
disc Q=256 δ Δ²,
E=Q(u),   F=Q(u,v).
```
The quartic E is a field even when the full splitting field F is octavic. Indeed W=4/(1−u²) lies in E, and the dyadic tower below has degree four. When F is biquadratic, E=F.

## Exact valuations

For an odd prime p≠7:
- If v_p(Δ) is odd, the exponent in disc E is 2.
- If v_p(δ) is odd, the exponent is 1.
- Otherwise the exponent is zero.

The first two alternatives are disjoint, as 4Δ=49−δ(2β+9). At p=7 put m=v_7(δ). When m=0 use the Δ test above. For m=1, the exponent is 3. For m≥2 it is 1 if m is odd and 2 if m is even. At 2 the exponent is 8 when β≡0 mod 4, and 6 when β≡2 mod 4.

Consequently the exact polynomial-order defect is given at every prime by
```
v_p([O_E : Z[u]]) = (v_p(256 δ Δ²) − v_p(disc E))/2.
```
The field discriminant sign, if needed, is the sign of δ: the real quadratic coefficient picture has either zero, two or four real roots, according to whether the two radicands over a real W are negative, opposite sign, or positive; when the W quadratic is not real, all four roots are nonreal and δ>0. The signed polynomial discriminant formula gives the same sign immediately since the index square is positive.

## Inertia proof

Use the [exact inertia computation in F](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5b2581f1ae3403b9644815799714af5c382b18ac/sources/octavic-even-return-exact-odd-ramification-discriminant-20261216.md). At odd primes inertia is tame. Its number of orbits on the four roots of Q is the sum of the residue degrees of the primes of E, so the field discriminant exponent is four minus that orbit count (the tame local different is e−1).

Outside 7, if inertia acts nontrivially on W it exchanges the two pairs ±u and ±v. Its order is two, so it is a double transposition. Otherwise only one radicand can have odd valuation; it gives a single transposition. At 7 and m=1, inertia is cyclic of order four, hence a 4-cycle in its faithful action on the four roots. For m=2 either K=Q(W) is ramified so inertia exchanges the pairs, or K is unramified or split and both radicands have valuation one. In the latter case inertia flips both signs. Either way it is a double transposition. For m≥3, K is split at 7 and the two radicand valuations are 1 and m−1; the relative inertia flips exactly the signs of the odd-valuation roots. This proves all odd-place entries. At 2 the [quartic calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c03c7b58e6c7599944f76f15be59fb1f2caeb32f/sources/gauss-octavic-even-rational-dyadic-splitting-units.md#local-calculation) identifies E itself as the totally ramified quartic with different exponent 8 or 6; the extra unramified degree in the splitting field does not multiply the exponent for E.

Example: β=2 has δ=5 and Δ=−4. The signed companion order has discriminant 2^12·5, whereas E has discriminant 2^6·5 and the index is 8. The full splitting field has the different discriminant 2^12·5^4. Thus the quartic field, its chosen integral order, and the splitting field give three distinct numerical reads of the same marked polynomial. This does not reconstruct a shtuka or change the generic height slope.

## Exact Smith slots at 2 and away from the collision prime

At 2, the defect is always **Z/2 × Z/4**, not a cyclic group of order eight. In the relative Eisenstein model put z=(u−1)/W. The defining equations for W and z give the integral basis (1,W,z,Wz) of E over Z₂. Since u²=1−2β+2W, the power basis (1,u,u²,u³) is equivalent over Z₂ to (1,Wz,2W,2W²z): subtract constants and multiples of 1,u,2W as appropriate, using u=1+Wz. Finally W²=βW−2, so 2W²z differs from −4z by an integral multiple of Wz. Thus the basis inclusion has Smith slots (1,1,2,4) for **every** even integer β.

For odd p the signed order is already Z_p[W,u]. Indeed 1−u² has norm 64 and is a unit in the signed order away from 2; hence W=4/(1−u²) belongs to that order. If p≠7 divides Δ, then δ is a unit, and the integral quadratic algebra obtained after normalizing Z_p[W] is étale on adjoining u (the radicand is a unit everywhere). In the relative rank-two basis 1,u its two coordinate slots repeat the quadratic-index defect. The Smith slots are (1,1,p^a,p^a) with a=floor(v_p(Δ)/2). If p≠7 divides δ, K splits because W=4 and W=1/2 are distinct residues. Only one summand has a nonunit radicand, and in that summand one divides u by p^b with b=floor(v_p(δ)/2) to obtain its integral basis. The four slots are (1,1,1,p^b). At all other odd primes outside 7 the order is already maximal.

This is distinct from the [height-order versus signed-order slots](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bcd4478112eff1be37e613e91df8a3ab4e218eef/sources/riemann-octavic-marked-companion-smith-defect.md), which compare two chosen generators rather than comparing the signed order with the full integer ring. At the prime 7 the index above still applies; a Smith calculation there must keep the colliding branches together.

## The collision prime and the shared two-operator order

At 7 let m=v₇(δ), a=floor(v₇(Δ)/2); when m=0 the usual Δ formula applies. At m=1 the order is maximal. At m=2 its four Smith slots are (1,1,7^a,7^a) if v₇(Δ) is even, and (1,1,7^a,7^(a+1)) if it is odd. At m≥3 they are (1,1,7,7^(1+floor((m−1)/2))).

For m=2 with unramified or split K, both relative radicands have valuation one, hence the order defect simply repeats the W-quadratic defect in the 1,u slots. In the ramified case write π=√Δ/7^a, so K's integer basis is 1,π and its W-order is A=Z₇+7^a Z₇ π. The relative radicand has valuation two, so the two normalized slots are O_K and π^(-1)O_K u, with A embedded in each. Multiplying the second inclusion by π identifies its image with πA, whose basis is π,7^a π². Since π² is 7 times a rational unit, this gives the shifted exponent a+1 in the second slot. For m≥3 the two W roots differ by valuation one, so A sits in the split local ring as {(x,y): x≡y mod 7}. One root gives radicand valuation one, the other m−1. Relative normalization in the second summand then multiplies the second coordinate of the order inclusion by 7^b, b=floor((m−1)/2). Thus the first slot A has index divisor 7 and the second slot, with generators (1,7^b) and (0,7^(b+1)), has index divisor 7^(b+1).

The [shared two-operator order](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0968ef3ce0839dda9548ea847d223c5ca333ce70/sources/octavic-one-marked-quartic-order-two-operators.md) has dyadic basis 1,u,W,Wu, since its element (u²+1)/2 equals 1−β+W. In the maximal dyadic basis above, those slots reduce to 1,W,Wz,−2z. So the shared order removes two powers of 2 from the signed-order index, and misses the maximal order by precisely one remaining Z/2. An odd prime sees no change between the signed and shared orders.
