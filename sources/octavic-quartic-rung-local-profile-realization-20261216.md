# The empty-support quartic rung realizes arbitrary marked splitting at every prime at least 7

This extends the [even-return unit family](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c03c7b58e6c7599944f76f15be59fb1f2caeb32f/sources/gauss-octavic-even-rational-dyadic-splitting-units.md). Set β=(9−r²)/2 for odd integers r. Then β is an even integer, δ=9−2β=r², and the comparison field is biquadratic. For every finite set of primes p≥7, the two marked quadratic splitting signs at each p can be prescribed arbitrarily and simultaneously, with no ramification at the prescribed primes. The fields can be chosen pairwise nonisomorphic, and all retain the original empty coefficient support and dyadic ramification four. In contrast, the fully split sign pair is unavailable at 3 and 5. At 7, obtaining full splitting requires leaving the two-unit chart.

## The two named factors, not just their product

The rational square root r of δ lets us choose uv=r. Since u²+v²=r²−7, the field has the explicit marked presentation
```
F = Q(sqrt(f_+(r)), sqrt(f_-(r))),    f_±(r)=(r±1)^2−8.
```
Indeed u+v and u−v are the two marked roots, and recover u,v as well as W. Their product f_+f_- equals 4(β²−8). The Legendre symbols of the two factors separately specify Frobenius on the two named generators whenever both are units at an odd prime. A product sign would miss the distinction between (+,+) and (−,−), and between the two opposite-sign choices.

## Local surjectivity and the finite exceptions

For p≠2,7 the quartic f_+f_- is squarefree: each individual quadratic has nonzero discriminant and a common zero would have r=0 and −7=0. The curve y²=f_+f_- has genus one and two rational points at infinity, so [Hasse's bound](https://math.mit.edu/classes/18.783/2022/LectureNotes7.pdf) gives
```
|sum_r χ(f_+(r) f_-(r))| ≤ 2 sqrt(p)+1.
```
Each separate character sum equals −1 (count the solutions of y²=x²−8 by factoring (x−y)(x+y)=8). For any signs ε,η, sum (1+εχ(f_+))(1+ηχ(f_-)) over r. Removing all zeros of either quadratic subtracts at most 8. Thus four times the number of available addresses is at least p−2sqrt(p)−11, positive for p≥23.

Check the remaining odd primes directly. Counts for (++,+−,−+,−−) at p=3,5,7,11,13,17,19 are respectively
```
(0,1,1,1), (0,2,2,1), (0,1,1,2),
(3,2,2,4), (2,4,4,3), (4,2,2,5), (2,7,7,3).
```
At 3 and 5 there are no zero factors. At 7 the excluded residue classes with a zero factor are 0,2,−2; these do not secretly yield full splitting. At ±2 the other factor is a square unit (1 mod 7), and the vanishing factor has a simple root. Lift that root modulo 7³ so the vanishing factor is 7² mod 7³. It then has even valuation and square unit part, giving (+,+). The remaining three sign pairs already occur with unit radicands. Thus arbitrary unramified signs are available at 7 too, but the fully split case necessarily uses higher digits. At r≡0 mod 7 the two factors are 7(7t²±2t−1) with r=7t; at least one parenthesis is nonzero mod 7, so that collision always ramifies.

## Simultaneous realization and forced fresh ramification

Select an address r modulo each prescribed prime and impose that r is odd. CRT gives infinitely many r for these finite marked requirements. To force a new ramified prime as well, choose a fresh p≡1 or 7 mod 8, p≠7. The polynomial f_+ has two simple roots there, neither meeting f_-. Choose a lift of such a root modulo p² at which f_+ has valuation exactly one. This forces ramification index two and it is independent of all existing congruences. Iterating with a prime outside the finite ramified sets already used gives pairwise nonisomorphic fields. Conversely an odd ramified prime in this quartic rung must have 8 a square modulo p, so p≡1 or 7 mod 8. This uses the radicands separately, consistent with the [collision at 7](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5b2581f1ae3403b9644815799714af5c382b18ac/sources/octavic-even-return-exact-odd-ramification-discriminant-20261216.md).

The construction varies actual marked arithmetic data even with empty coefficient support. It neither constructs a shtuka nor supplies a bounded discriminant or height in the general octavic descent.
